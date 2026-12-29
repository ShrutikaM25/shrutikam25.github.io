// Case studies restate facts already in projects-data.js. Add challenges/learnings
// arrays (optional) only with details you can stand behind.
export const caseStudies = {
  deeptrace: {
    title: 'DeepTraceAI',
    subtitle: 'Automated Compliance & Anomaly Detection',
    problem:
      'CIS compliance audits mean working through 1,200+ guidelines, and the anomalies found afterwards are hard for non-specialists to interpret.',
    solution:
      'Parses the 1,200+ CIS guidelines and stores their embeddings in Redis. An LLM generates the Bash audit scripts, which run against an OS in Docker on GCP. A real-time file logger in ZODB feeds ensemble anomaly detection with DBSCAN clustering, and Ollama (Llama 3) explains every anomaly on an analytics dashboard.',
    results: [{ metric: '1,200+', label: 'CIS guidelines parsed into audits' }],
    techStack: ['Python', 'Flask', 'React.js', 'Ollama · Llama 3', 'Redis', 'ZODB', 'Docker', 'GCP', 'DBSCAN', 'Bash'],
  },
  dreambridge: {
    title: 'DreamBridge',
    subtitle: 'AI-Powered Career Guidance Platform',
    problem: 'Students find it hard to see which skills stand between them and the roles they want, and how to close the gap.',
    solution:
      'Generates personalised career roadmaps. Google Generative AI and NLP parse resumes for ATS optimisation, pdf2image and PIL handle documents, and external APIs add market insights. Scenario-based evaluations and real-time mentorship suggestions keep students engaged.',
    results: [{ metric: '85%', label: 'Accuracy in skill-gap & job-role matching' }],
    techStack: ['Python', 'Streamlit', 'NLP', 'Google Generative AI', 'Transformers', 'pdf2image', 'PIL'],
  },
};
