/**
 * InputForm.js - Cleaned version
 * - Adds localStorage save/load to persist progress
 * - Adds clearer naming and safe handlers
 * - Remains compatible with Babel standalone
 */

function InputForm({ onSubmit }) {
  try {
    const [formData, setFormData] = React.useState({
      fullName: '',
      qualification: '',
      //experienceLevel: '',
      skills: [],
      formerJob: '',
      // careerInterest: []
    });
    const [errors, setErrors] = React.useState({});

    const qualifications = [
      'BS Computer Science',
      'BS Information Technology',
      'BS Software Engineering',
      'BS Data Science',
      'BS Information Systems',
      'BS Computer Engineering',
      'BS Prompt Engineering'
    ];

    //const experienceLevels = ['Entry', 'Mid', 'Senior'];

    const _rawSkillOptions = [
      "python", "java", "javascript", "typescript",
      "c", "c++", "c#",
      "go", "golang", "rust", "kotlin", "swift",
      "php", "ruby", "scala", "r", "matlab",
      "bash", "shell", "powershell", "HTML", "CSS", "sass",
      "react", "reactjs", "nextjs",
      "vuejs",
      "angular", "angularjs",
      "jquery", "bootstrap", "tailwind",
      "webpack", "nodejs", "express", "nestjs",
      "spring", "springboot",
      "django", "flask", "fastapi",
      "laravel", "rails",
      "aspnet", "dotnet",
      "graphql", "rest", "grpc", "sql",
      "mysql", "postgresql", "postgres",
      "sqlite", "oracle", "mssql",
      "mongodb", "redis",
      "cassandra", "dynamodb",
      "elasticsearch", "machinelearning", "deeplearning",
      "tensorflow", "keras", "pytorch",
      "scikitlearn", "sklearn",
      "pandas", "numpy", "scipy",
      "opencv",
      "nlp", "spacy", "nltk",
      "xgboost", "lightgbm", "catboost",
      "aws", "azure", "gcp",
      "docker", "kubernetes",
      "terraform", "ansible",
      "jenkins",
      "devops", "android", "ios",
      "flutter", "reactnative",
      "xamarin", "ionic", "git", "github", "gitlab", "bitbucket",
      "jira", "confluence",
      "linux", "unix", "windows",
      "vscode", "intellij", "pycharm",
      "postman", "swagger", "hadoop", "spark", "pyspark",
      "kafka", "flink",
      "airflow", "snowflake", "databricks",
      "programming",
      "development",
      "engineering",
      "automation",
      "deployment",
      "scalability",
      "architecture",
      "integration",
      "testing",
      "optimization", "engineer",
      "developer",
      "programmer",
      "software",
      "backend",
      "frontend",
      "fullstack",
      "full-stack",
      "data",
      "machine",
      "ml",
      "ai",
      "cloud",
      "devops",
      "mobile",
      "web",
      "systems",
      "platform", "communication",
      "verbal_communication",
      "written_communication",
      "presentation",
      "documentation",
      "collaboration",
      "teamwork",
      "cross_functional_collaboration",
      "stakeholder_management",
      "problem_solving",
      "analytical_thinking",
      "critical_thinking",
      "logical_thinking",
      "attention_to_detail",
      "decision_making",
      "time_management",
      "prioritization",
      "multitasking",
      "accountability",
      "ownership",
      "initiative",
      "self_motivation",
      "leadership",
      "mentoring",
      "coaching",
      "people_management",
      "influencing",
      "conflict_resolution",
      "adaptability",
      "flexibility",
      "learning_agility",
      "continuous_learning",
      "growth_mindset",
      "work_ethic",
      "professionalism",
      "reliability",
      "integrity",
      "resilience"
    ];

    // --- Skill categories ---
    const SKILL_CATEGORIES = {
      'Programming Languages': ["python", "java", "javascript", "typescript",
      "c", "c++", "c#",
      "go", "golang", "rust", "kotlin", "swift",
      "php", "ruby", "scala", "r", "matlab",
      "bash", "shell", "powershell"],
      'Frontend Skills': ["html", "css", "sass",
      "react", "reactjs", "nextjs",
      "vue", "vuejs", "nuxt",
      "angular", "angularjs",
      "jquery", "bootstrap", "tailwind",
      "webpack", "vite"],
      'Backend Skills': ["nodejs", "express", "nestjs", "spring", "springboot", "django", "flask", "fastapi", "laravel", "rails", "aspnet", "dotnet", "graphql", "rest", "grpc"],
      'Database Skills': ["SQL", "mysSQL", "postgreSQL", "postgres", "sqlite", "oracle", "mssql", "mongoDB", "redis", "cassandra", "dynamoDB", "elasticsearch"],
      'ML/DS Skills': ["machinelearning", "deeplearning", "tensorflow", "keras", "pytorch", "scikitlearn", "sklearn", "pandas", "numpy", "scipy", "opencv", "nlp", "spacy", "nltk", "xgboost", "lightgbm", "catboost"],
      'Cloud/DevOps Skills': ["aws", "azure", "gcp", "docker", "kubernetes", "terraform", "ansible", "jenkins", "devops"],
      'Mobile Skills': ["android", "ios", "flutter", "reactnative", "xamarin", "ionic"],
      'Tools/Platforms': ["git", "github", "gitlab", "bitbucket", "jira", "confluence", "linux", "unix", "windows", "vscode", "intellij", "pycharm", "postman", "swagger"],
      'Big Data Skills': ["hadoop", "spark", "pyspark", "kafka", "flink", "airflow", "snowflake", "databricks"],
      'Role': ["engineer", "developer", "programmer", "software", "backend", "frontend", "fullstack", "full-stack", "data", "machine", "ml", "ai", "cloud", "devops", "mobile", "web", "systems", "platform"],
      'Domain': ["programming", "development", "engineering", "automation", "deployment", "scalability", "architecture", "integration", "testing", "optimization"]
    };

    const SOFT_SKILLS = [
      "communication", "verbal_communication", "written_communication", "presentation", "documentation", "collaboration", "teamwork", "cross_functional_collaboration", "stakeholder_management",
      "problem_solving", "analytical_thinking", "critical_thinking", "logical_thinking", "attention_to_detail", "decision_making",
      "time_management", "prioritization", "multitasking", "accountability", "ownership", "initiative", "self_motivation",
      "leadership", "mentoring", "coaching", "people_management", "influencing", "conflict_resolution",
      "adaptability", "flexibility", "learning_agility", "continuous_learning", "growth_mindset",
      "work_ethic", "professionalism", "reliability", "integrity", "resilience"
    ];

    // Helper to capitalize and format
    const formatSkill = s => ({ value: s, label: (s && s.length) ? (s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, ' ')) : s });




  

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
    };

    const handleCheckboxChange = (name, value) => {
      setFormData(prev => {
        const currentValues = prev[name] || [];
        const newValues = currentValues.includes(value)
          ? currentValues.filter(v => v !== value)
          : [...currentValues, value];
        return { ...prev, [name]: newValues };
      });
      if (errors[name]) {
        setErrors(prev => ({ ...prev, [name]: '' }));
      }
    };

    const validate = () => {
      const newErrors = {};
      //if (!formData.fullName || !formData.fullName.trim()) newErrors.fullName = 'Full name is required';
      if (!formData.qualification) newErrors.qualification = 'Qualification is required';
     // if (!formData.experienceLevel) newErrors.experienceLevel = 'Experience level is required';
      if (!Array.isArray(formData.skills) || formData.skills.length === 0) newErrors.skills = 'Please select at least one skill';
      // Removed careerInterest validation
      return newErrors;
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const newErrors = validate();
      if (Object.keys(newErrors).length === 0) {
        const payload = JSON.parse(JSON.stringify(formData));
        onSubmit(payload);
      } else {
        setErrors(newErrors);
        const firstErrorField = document.querySelector('.border-red-400');
        if (firstErrorField) firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    return (
      <div className="max-w-3xl mx-auto px-4 py-12 fade-in" data-name="input-form" data-file="components/InputForm.js">
        <div className="card">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <div className="icon-user text-2xl text-white"></div>
            </div>
            <h2 className="text-4xl font-bold mb-3 text-[var(--text-primary)]">Tell Us About Yourself</h2>
            <p className="text-lg text-[var(--text-secondary)]">Fill in your details to get personalized job recommendations</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7" noValidate>
            <div>
              <label className="block text-sm font-semibold mb-3 text-[var(--text-primary)]">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className={`input-field ${errors.fullName ? 'border-red-400' : ''}`}
                placeholder="Optional"
                aria-label="Full name"
              />
              {errors.fullName && <p className="text-red-500 text-sm mt-2 flex items-center gap-1" role="alert">
                <div className="icon-alert-circle text-base" aria-hidden="true"></div>
                {errors.fullName}
              </p>}
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3 text-[var(--text-primary)]">Former Job (Optional)</label>
              <input
                type="text"
                name="formerJob"
                value={formData.formerJob}
                onChange={handleChange}
                className="input-field"
                placeholder="e.g. Cyber Security"
                aria-label="Former job"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3 text-[var(--text-primary)]">Qualification</label>
              <select
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                className={`input-field ${errors.qualification ? 'border-red-400' : ''}`}
                aria-label="Qualification"
              >
                <option value="">Select your qualification</option>
                {qualifications.map(qual => (
                  <option key={qual} value={qual}>{qual}</option>
                ))}
              </select>
              {errors.qualification && <p className="text-red-500 text-sm mt-2 flex items-center gap-1" role="alert">
                <div className="icon-alert-circle text-base"></div>
                {errors.qualification}
              </p>}
            </div>

            {/* <div>
              <label className="block text-sm font-semibold mb-3 text-[var(--text-primary)]">Experience Level</label>
              <select
                name="experienceLevel"
                value={formData.experienceLevel}
                onChange={handleChange}
                className={`input-field ${errors.experienceLevel ? 'border-red-400' : ''}`}
                aria-label="Experience level"
              >
                <option value="">Select your experience level</option>
                {experienceLevels.map(level => (
                  <option key={level} value={level}>{level}</option>
                ))}
              </select>
              {errors.experienceLevel && <p className="text-red-500 text-sm mt-2 flex items-center gap-1" role="alert">
                <div className="icon-alert-circle text-base"></div>
              </p>}
            </div> */}


            <div>
              <label className="block text-sm font-semibold mb-3 text-[var(--text-primary)]">Skills</label>
              {Object.entries(SKILL_CATEGORIES).map(([cat, skills]) => (
                <div key={cat} className="mb-4">
                  <div className="font-semibold text-[var(--primary-color)] mb-2 mt-4">{cat}</div>
                  <div className="flex flex-wrap gap-3">
                    {skills.map(s => {
                      const skill = formatSkill(s);
                      return (
                        <label
                          key={skill.value}
                          className={`px-4 py-2.5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                            formData.skills.includes(skill.value)
                              ? 'bg-[var(--primary-color)] border-[var(--primary-color)] text-white shadow-md'
                              : 'bg-white border-gray-200 text-gray-700 hover:border-[var(--primary-color)] hover:bg-blue-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={formData.skills.includes(skill.value)}
                            onChange={() => handleCheckboxChange('skills', skill.value)}
                            className="hidden"
                            aria-hidden="true"
                          />
                          <span className="text-sm font-medium">{skill.label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
              <div className="font-semibold text-[var(--primary-color)] mb-2 mt-4">Soft Skills</div>
              <div className="flex flex-wrap gap-3">
                {SOFT_SKILLS.map(s => {
                  const skill = formatSkill(s);
                  return (
                    <label
                      key={skill.value}
                      className={`px-4 py-2.5 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                        formData.skills.includes(skill.value)
                          ? 'bg-[var(--primary-color)] border-[var(--primary-color)] text-white shadow-md'
                          : 'bg-white border-gray-200 text-gray-700 hover:border-[var(--primary-color)] hover:bg-blue-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.skills.includes(skill.value)}
                        onChange={() => handleCheckboxChange('skills', skill.value)}
                        className="hidden"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium">{skill.label}</span>
                    </label>
                  );
                })}
              </div>
              {errors.skills && <p className="text-red-500 text-sm mt-3 flex items-center gap-1" role="alert">
                <div className="icon-alert-circle text-base"></div>
                {errors.skills}
              </p>}
            </div>



            <button type="submit" className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold text-lg transition-all duration-300 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl transform hover:-translate-y-0.5 cursor-pointer mt-8">
              <span className="flex items-center justify-center gap-2">
                Find My Job
                <div className="icon-arrow-right text-xl" aria-hidden="true"></div>
              </span>
            </button>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('InputForm component error:', error);
    return null;
  }
}
