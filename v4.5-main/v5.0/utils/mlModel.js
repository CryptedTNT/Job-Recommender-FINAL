/**
 * mlModel.js - Safe integration stub
 */

async function predictJobMatches(userData) {
  try {
    if (!userData) return null;

    // Build a textual representation the server-side vectorizer expects.
    // We'll join qualification, career interests, and skills into one string.
    const parts = [];
    if (userData.qualification) parts.push(userData.qualification);
    if (Array.isArray(userData.careerInterest) && userData.careerInterest.length) parts.push(userData.careerInterest.join(' '));
    if (Array.isArray(userData.skills) && userData.skills.length) parts.push(userData.skills.join(' '));
    const text = parts.join(' ').trim() || (userData.fullName || '');

    // Try relative path first (works when frontend is served from same origin),
    // otherwise try localhost:5000 explicitly.
    const endpoints = ['/predict', 'http://127.0.0.1:5000/predict'];

    // small helper to fetch with timeout
    const fetchWithTimeout = (url, opts = {}, timeout = 5000) => {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), timeout);
      return fetch(url, { ...opts, signal: controller.signal }).finally(() => clearTimeout(id));
    };

    let resp = null;
    let lastError = null;
    // Request more than 3 jobs so frontend can filter and still show 3
    const topN = (userData && userData.topN) ? userData.topN : 6;
    for (const url of endpoints) {
      try {
        resp = await fetchWithTimeout(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, topN })
        }, 6000);
        if (resp && resp.ok) break;
        // non-ok response
        lastError = new Error(`Predict API returned status ${resp.status} for ${url}`);
      } catch (err) {
        lastError = err;
        resp = null;
      }
    }

    if (!resp) {
      throw new Error('Failed to reach ML predict endpoint: ' + (lastError && lastError.message ? lastError.message : 'unknown'));
    }

    const json = await resp.json();
    // json expected: { prediction, probability, class_probabilities }
    const probs = json.class_probabilities || null;
    if (!probs || typeof probs !== 'object') {
      throw new Error('Predict endpoint returned no class_probabilities.');
    }

    // Convert probs map to array and sort descending
    const entries = Object.entries(probs).map(([label, p]) => ({ label, probability: Number(p) }));
    entries.sort((a, b) => b.probability - a.probability);

    // Map to the format used by ResultsPage — return raw ML labels.
    const results = entries.map((item, idx) => {
      const userSkills = Array.isArray(userData.skills) ? userData.skills.slice(0, 6) : [];
      return {
        title: item.label,
        icon: 'briefcase',
        matchPercentage: Math.round(item.probability * 100),
        description: `Predicted by ML model (rank ${idx + 1})`,
        matchedSkills: userSkills
      };
    });

    return results;
  } catch (error) {
    console.error('ML Model prediction error:', error);
    // Throw so caller (app.js) can display the error message to the user
    throw error;
  }
}

function formatUserDataForML(userData) {
  return {
    fullName: userData.fullName,
    qualification: userData.qualification,
    //experienceLevel: userData.experienceLevel,
    skills: userData.skills,
    careerInterest: userData.careerInterest
  };
}
