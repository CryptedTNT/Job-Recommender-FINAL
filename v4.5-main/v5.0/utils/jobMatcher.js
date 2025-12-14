// /**
//  * jobMatcher.js - Improved rule-based matcher
//  * - Adds input normalization and optional skill weights
//  * - Returns top 3 matches, sorted by matchPercentage
//  */

// // Shared job database so other scripts can look up job templates
// const jobDatabase = [
//   {
//     title: 'Data Scientist',
//     relatedInterests: ['data science'],
//     requiredSkills: [{ skill: 'python', weight: 0.45 }, { skill: 'sql', weight: 0.25 }, { skill: 'tensorflow', weight: 0.3 }],
//     icon: 'brain',
//     description: 'Analyze complex data and build ML models',
//     baseMatch: 70
//   },
//   {
//     title: 'Machine Learning Engineer',
//     relatedInterests: ['data science', 'software engineering'],
//     requiredSkills: [{ skill: 'python', weight: 0.55 }, { skill: 'tensorflow', weight: 0.45 }],
//     icon: 'cpu',
//     description: 'Design and implement machine learning systems',
//     baseMatch: 72
//   },
//   {
//     title: 'Full Stack Developer',
//     relatedInterests: ['web development', 'software engineering'],
//     requiredSkills: [{ skill: 'react', weight: 0.35 }, { skill: 'node.js', weight: 0.3 }, { skill: 'html/css', weight: 0.2 }, { skill: 'sql', weight: 0.15 }],
//     icon: 'code',
//     description: 'Build end-to-end web applications',
//     baseMatch: 75
//   },
//   {
//     title: 'Frontend Developer',
//     relatedInterests: ['web development'],
//     requiredSkills: [{ skill: 'react', weight: 0.6 }, { skill: 'html/css', weight: 0.4 }],
//     icon: 'layout',
//     description: 'Create responsive user interfaces',
//     baseMatch: 73
//   },
//   {
//     title: 'Backend Developer',
//     relatedInterests: ['web development', 'software engineering'],
//     requiredSkills: [{ skill: 'node.js', weight: 0.4 }, { skill: 'sql', weight: 0.3 }, { skill: 'java', weight: 0.2 }, { skill: 'python', weight: 0.1 }],
//     icon: 'server',
//     description: 'Develop server-side applications and APIs',
//     baseMatch: 74
//   },
//   {
//     title: 'Cybersecurity Analyst',
//     relatedInterests: ['cybersecurity'],
//     requiredSkills: [{ skill: 'python', weight: 0.6 }, { skill: 'sql', weight: 0.4 }],
//     icon: 'shield',
//     description: 'Protect systems from security threats',
//     baseMatch: 68
//   },
//   {
//     title: 'Software Engineer',
//     relatedInterests: ['software engineering'],
//     requiredSkills: [{ skill: 'java', weight: 0.5 }, { skill: 'python', weight: 0.5 }],
//     icon: 'terminal',
//     description: 'Design and develop software solutions',
//     baseMatch: 76
//   },
//   {
//     title: 'IT Support Specialist',
//     relatedInterests: ['it support'],
//     requiredSkills: [{ skill: 'sql', weight: 0.6 }],
//     icon: 'headphones',
//     description: 'Provide technical assistance and support',
//     baseMatch: 65
//   },
//   {
//     title: 'Data Analyst',
//     relatedInterests: ['data science'],
//     requiredSkills: [{ skill: 'sql', weight: 0.6 }, { skill: 'python', weight: 0.4 }],
//     icon: 'chart-bar',
//     description: 'Interpret data and generate insights',
//     baseMatch: 69
//   }
// ];

// /**
//  * generateJobRecommendations(userData)
//  * - userData: { skills: [...], careerInterest: [...], experienceLevel?: string }
//  * - returns top 3 matches: [{ title, description, icon, matchPercentage, matchedSkills }]
//  */
// function generateJobRecommendations(userData) {
//   if (!userData || typeof userData !== 'object') return [];

//   const userSkills = (userData.skills || []).map(s => String(s).toLowerCase().trim());
//   const userInterests = (userData.careerInterest || []).map(i => String(i).toLowerCase().trim());

//   const matches = jobDatabase.map(job => {
//     let matchScore = Number(job.baseMatch) || 50;
//     const matchedSkills = [];

//     userInterests.forEach(interest => {
//       if (job.relatedInterests && job.relatedInterests.map(i => i.toLowerCase()).includes(interest)) {
//         matchScore += 8;
//       }
//     });

//     const skillScore = (job.requiredSkills || []).reduce((acc, req) => {
//       const reqSkill = String(req.skill || '').toLowerCase();
//       const weight = Number(req.weight) || 0.2;
//       if (userSkills.includes(reqSkill)) {
//         matchedSkills.push(reqSkill);
//         return acc + weight * 100 * 0.06;
//       }
//       return acc;
//     }, 0);
//     matchScore += skillScore;

//     let finalScore = Math.min(Math.round(matchScore), 99);
//     if (finalScore < 0) finalScore = 0;

//     return {
//       title: job.title,
//       description: job.description,
//       icon: job.icon || 'briefcase',
//       matchPercentage: finalScore,
//       matchedSkills: Array.from(new Set(matchedSkills)).slice(0, 3)
//     };
//   });

//   return matches
//     .sort((a, b) => b.matchPercentage - a.matchPercentage)
//     .slice(0, 3);
// }

// // Helper to get a job template by title (case-insensitive)
// function getJobByTitle(title) {
//   if (!title) return null;
//   const t = String(title).toLowerCase().trim();
//   for (const job of jobDatabase) {
//     if (job.title && String(job.title).toLowerCase().trim() === t) return job;
//   }
//   return null;
// }

// // Expose for browser globals
// if (typeof window !== 'undefined') {
//   window.jobDatabase = jobDatabase;
//   window.generateJobRecommendations = generateJobRecommendations;
//   window.getJobByTitle = getJobByTitle;
// }

// // Support CommonJS (Node) environments as well
// if (typeof module !== 'undefined' && module.exports) {
//   module.exports = {
//     jobDatabase,
//     generateJobRecommendations,
//     getJobByTitle
//   };
// }
// /**
//  * jobMatcher.js - Improved rule-based matcher
//  * - Adds input normalization and optional skill weights
//  * - Returns top 5 matches, sorted by matchPercentage
//  */

// // Shared job database so other scripts can look up job templates
// const jobDatabase = [
//   if (!userData || typeof userData !== 'object') return [];

//   const userSkills = (userData.skills || []).map(s => String(s).toLowerCase().trim());
//   const userInterests = (userData.careerInterest || []).map(i => String(i).toLowerCase().trim());
//   //const experienceLevel = userData.experienceLevel || 'Entry';

//     {
//       title: 'Data Scientist',
//       relatedInterests: ['data science'],
//       requiredSkills: [{ skill: 'python', weight: 0.45 }, { skill: 'sql', weight: 0.25 }, { skill: 'tensorflow', weight: 0.3 }],
//       icon: 'brain',
//       description: 'Analyze complex data and build ML models',
//       baseMatch: 70
//     },
//     {
//       title: 'Machine Learning Engineer',
//       relatedInterests: ['data science', 'software engineering'],
//       requiredSkills: [{ skill: 'python', weight: 0.55 }, { skill: 'tensorflow', weight: 0.45 }],
//       icon: 'cpu',
//       description: 'Design and implement machine learning systems',
//       baseMatch: 72
//     },
//     {
//       title: 'Full Stack Developer',
//       relatedInterests: ['web development', 'software engineering'],
//       requiredSkills: [{ skill: 'react', weight: 0.35 }, { skill: 'node.js', weight: 0.3 }, { skill: 'html/css', weight: 0.2 }, { skill: 'sql', weight: 0.15 }],
//       icon: 'code',
//       description: 'Build end-to-end web applications',
//       baseMatch: 75
//     },
//     {
//       title: 'Frontend Developer',
//       relatedInterests: ['web development'],
//       requiredSkills: [{ skill: 'react', weight: 0.6 }, { skill: 'html/css', weight: 0.4 }],
//       icon: 'layout',
//       description: 'Create responsive user interfaces',
//       baseMatch: 73
//     },
//     {
//       title: 'Backend Developer',
//       relatedInterests: ['web development', 'software engineering'],
//       requiredSkills: [{ skill: 'node.js', weight: 0.4 }, { skill: 'sql', weight: 0.3 }, { skill: 'java', weight: 0.2 }, { skill: 'python', weight: 0.1 }],
//       icon: 'server',
//       description: 'Develop server-side applications and APIs',
//       baseMatch: 74
//     },
//     {
//       title: 'Cybersecurity Analyst',
//       relatedInterests: ['cybersecurity'],
//       requiredSkills: [{ skill: 'python', weight: 0.6 }, { skill: 'sql', weight: 0.4 }],
//       icon: 'shield',
//       description: 'Protect systems from security threats',
//       baseMatch: 68
//     },
//     {
//       title: 'Software Engineer',
//       relatedInterests: ['software engineering'],
//       requiredSkills: [{ skill: 'java', weight: 0.5 }, { skill: 'python', weight: 0.5 }],
//       icon: 'terminal',
//       description: 'Design and develop software solutions',
//       baseMatch: 76
//     },
//     {
//       title: 'IT Support Specialist',
//       relatedInterests: ['it support'],
//       requiredSkills: [{ skill: 'sql', weight: 0.6 }],
//       icon: 'headphones',
//       description: 'Provide technical assistance and support',
//       baseMatch: 65
//     },
//     {
//       title: 'Data Analyst',
//       relatedInterests: ['data science'],
//       requiredSkills: [{ skill: 'sql', weight: 0.6 }, { skill: 'python', weight: 0.4 }],
//       icon: 'chart-bar',
//       description: 'Interpret data and generate insights',
//       baseMatch: 69
//     }
//   ];

//   const matches = jobDatabase.map(job => {
//     let matchScore = Number(job.baseMatch) || 50;
//     const matchedSkills = [];

//     userInterests.forEach(interest => {
//       if (job.relatedInterests.includes(interest)) {
//         matchScore += 8;
//       }
//     });

//     const skillScore = job.requiredSkills.reduce((acc, req) => {
//       const reqSkill = req.skill.toLowerCase();
//       const weight = Number(req.weight) || 0.2;
//       if (userSkills.includes(reqSkill)) {
//         matchedSkills.push(reqSkill);
//         return acc + weight * 100 * 0.06;
//       }
//       return acc;
//     }, 0);
//     matchScore += skillScore;

//     //if (experienceLevel === 'Senior') matchScore += 5;
//     //else if (experienceLevel === 'Mid') matchScore += 3;
//    // else if (experienceLevel === 'Entry') matchScore += 1;

//     let finalScore = Math.min(Math.round(matchScore), 99);
//     if (finalScore < 0) finalScore = 0;

//     return {
//       title: job.title,
//       description: job.description,
//       icon: job.icon || 'briefcase',
//       matchPercentage: finalScore,
//       matchedSkills: Array.from(new Set(matchedSkills)).slice(0, 3)
//     };
//   });

//   return matches
//     .sort((a, b) => b.matchPercentage - a.matchPercentage)
//     .slice(0, 3);
// }

// // Helper to get a job template by title (case-insensitive)
// function getJobByTitle(title) {
//   if (!title) return null;
//   const t = String(title).toLowerCase().trim();
//   for (const job of jobDatabase) {
//     if (job.title && String(job.title).toLowerCase().trim() === t) return job;
//   }
//   return null;
// }
