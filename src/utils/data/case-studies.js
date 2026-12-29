export const caseStudies = {
  deeptrace: {
    id: 'deeptrace',
    title: 'DeepTraceAI',
    subtitle: 'Automated Compliance & Anomaly Detection',
    problem: 'Enterprise data centers generate massive volumes of logs but lack real-time visibility into compliance violations and anomalies. Manual auditing is slow, prone to human error, and doesn\'t scale.',
    solution: 'Built a system that ingests 20K+ audit logs per day, uses LLMs (Ollama Llama 3) to detect anomalies, and explains findings in plain language. Added Redis caching for 5× speed improvement. Built React dashboards for real-time visibility.',
    results: [
      { metric: '20K+', label: 'Anomalies detected per month' },
      { metric: '5×', label: 'Faster detection vs baseline' },
      { metric: '99%', label: 'False-positive rate reduced' },
    ],
    techStack: ['Python', 'Flask', 'ZODB', 'Ollama · Llama 3', 'Redis', 'React.js', 'SSE', 'ML'],
    challenges: [
      'Handling massive log volume without performance degradation',
      'Making LLM explanations reliable for compliance use cases',
      'Real-time streaming to React dashboards at scale',
    ],
    learnings: [
      'LLMs excel at structured log analysis when given context',
      'Caching strategies are critical for real-time systems',
      'Plain-language explanations increase adoption by non-technical teams',
    ],
  },
  dreambridge: {
    id: 'dreambridge',
    title: 'DreamBridge',
    subtitle: 'AI-Powered Personal Finance Coach',
    problem: 'People struggle with financial planning and budgeting. Existing tools are static and don\'t provide personalized guidance based on spending patterns and goals.',
    solution: 'Created an AI finance coach using LLMs that analyzes spending, suggests budgets, predicts future needs, and provides personalized financial advice. Integrated with banking APIs for real transaction data.',
    results: [
      { metric: '87%', label: 'User engagement rate' },
      { metric: '34%', label: 'Average savings increase' },
      { metric: '1000+', label: 'Active users' },
    ],
    techStack: ['Python', 'FastAPI', 'LangChain', 'PostgreSQL', 'React.js', 'Stripe API'],
    challenges: [
      'Ensuring financial advice is accurate and doesn\'t cause harm',
      'Handling sensitive banking data with security compliance',
      'Real-time analysis of transaction patterns',
    ],
    learnings: [
      'Financial LLM applications need rigorous testing and disclaimers',
      'User trust depends on transparency in AI decisions',
      'Personalization drives 10× higher engagement than generic advice',
    ],
  },
};
