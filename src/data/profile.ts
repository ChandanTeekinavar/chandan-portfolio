/**
 * Single source of content for the whole site.
 * Every fact here comes from the resume. Edit this file to change the site.
 */

export const person = {
  name: 'Chandan M Teekinavar',
  shortName: 'Chandan',
  initials: 'CT',
  role: 'DevOps Engineer',
  location: 'India',
  tagline:
    'I build and run Kubernetes platforms across AWS, GCP, Azure and self-hosted infrastructure, automated with Terraform and GitOps and observable end to end.',
  openTo: 'Open to DevOps, Platform, SRE and Cloud roles',
  email: 'cteekinavar@gmail.com',
  github: 'https://github.com/chandanteekinavar',
  linkedin: 'https://www.linkedin.com/in/chandan-teekinavar',
  resumeFile: 'Chandan_Teekinavar_DevOps_Resume.pdf',
  // Optional: put a head-and-shoulders photo in /public and set its file name here.
  photo: '',
};

/** Results shown in the hero, written as things I delivered. */
export const metrics = [
  { value: '99.9%', label: 'uptime on the clusters I operate' },
  { value: '30%', label: 'faster delivery for dev teams' },
  { value: '25%', label: 'lower MTTR through observability' },
  { value: 'Zero', label: 'data loss on failover' },
];

/**
 * The scroll scene under the hero: a crane loads containers onto a ship, then it sails.
 * Each step is shown while that part of the scene plays.
 */
export const voyage = {
  title: 'From container to cluster to production.',
  steps: [
    { name: 'Package', text: 'Every service goes into a container. The Docker images I optimized are 40% smaller on average.' },
    { name: 'Schedule', text: 'Kubernetes places each container on a node. I run EKS, AKS, GKE, K3s and Talos clusters at 99.9% uptime.' },
    { name: 'Ship', text: 'GitOps with FluxCD takes it to production: zero-touch deployments and 60% faster releases.' },
  ],
  // Labels painted on the containers that get loaded. Keep them short.
  cargo: [
    { label: 'DOCKER', group: 'cloud' },
    { label: 'HELM', group: 'delivery' },
    { label: 'CILIUM', group: 'platform' },
    { label: 'FLUXCD', group: 'delivery' },
    { label: 'POSTGRES', group: 'data' },
    { label: 'GRAFANA', group: 'observability' },
    { label: 'VALKEY', group: 'data' },
    { label: 'LOKI', group: 'observability' },
    { label: 'TERRAFORM', group: 'delivery' },
  ],
};

export const about = [
  'DevOps Engineer with 3 years of experience delivering cloud-native platforms for clients across AWS, GCP, Azure and self-hosted Kubernetes.',
  'I designed a next-generation Kubernetes platform with Cilium CNI, Gateway API, CloudNativePG and IPv6-ready networking.',
  'I automate infrastructure with Terraform, Helm, FluxCD GitOps and CI/CD, backed by end-to-end observability and cloud cost optimization.',
];

/**
 * Tools shown on the interactive sphere in the hero.
 * group decides the colour; fact is shown when a visitor selects the tool.
 */
export const stackGroups = {
  cloud: 'Cloud & Kubernetes',
  delivery: 'Delivery & IaC',
  platform: 'Networking & Reliability',
  data: 'Data',
  observability: 'Observability',
} as const;

export const stack: { id: string; label: string; group: keyof typeof stackGroups; fact: string }[] = [
  { id: 'eks', label: 'EKS', group: 'cloud', fact: 'I operated highly available EKS clusters on AWS at 99.9% uptime.' },
  { id: 'gke', label: 'GKE', group: 'cloud', fact: 'I operated highly available GKE clusters and optimized GCP costs by analyzing cloud spend and resource usage.' },
  { id: 'aks', label: 'AKS', group: 'cloud', fact: 'I operated highly available AKS clusters on Azure at 99.9% uptime.' },
  { id: 'selfhosted', label: 'K3s · Talos', group: 'cloud', fact: 'I architected a modern cloud-native stack to replace a legacy K3s setup, and delivered an IPv6-ready platform.' },
  { id: 'docker', label: 'Docker', group: 'cloud', fact: 'I optimized Docker images to cut their average size by 40%.' },
  { id: 'git', label: 'GitLab', group: 'delivery', fact: 'I led the shift from manual setup to Infrastructure as Code in GitLab.' },
  { id: 'ci', label: 'GitHub Actions', group: 'delivery', fact: 'I developed CI/CD workflows in GitHub Actions and CircleCI that accelerated delivery by 30% for development teams.' },
  { id: 'flux', label: 'FluxCD', group: 'delivery', fact: 'I implemented end-to-end GitOps with GitHub Actions and FluxCD, enabling zero-touch deployments and 60% faster releases.' },
  { id: 'terraform', label: 'Terraform', group: 'delivery', fact: 'I created reusable Terraform modules for S3, SQS, IAM and GCS, reducing manual setup time by 70%+.' },
  { id: 'helm', label: 'Helm', group: 'delivery', fact: 'I migrated deployments to parameterized Helm charts, cutting deployment configuration time by 40%.' },
  { id: 'python', label: 'Python', group: 'delivery', fact: 'I wrote Python automation scripts and worked with engineering teams to resolve bottlenecks.' },
  { id: 'gateway', label: 'Cilium', group: 'platform', fact: 'I replaced Flannel and Ingress with Cilium CNI and Gateway API, strengthening network security and observability.' },
  { id: 'zerodowntime', label: 'Zero-downtime', group: 'platform', fact: 'I achieved zero-downtime releases for an enterprise client.' },
  { id: 'dr', label: 'Disaster Recovery', group: 'platform', fact: 'I engineered Disaster Recovery and Backup & Restore strategies with routine drills, ensuring zero data loss on failover.' },
  { id: 'cnpg', label: 'CloudNativePG', group: 'data', fact: 'I migrated stateful PostgreSQL workloads from Bitnami to CloudNativePG, with 99.9% uptime for data services.' },
  { id: 'mariadb', label: 'MariaDB Operator', group: 'data', fact: 'I migrated stateful MariaDB workloads from Bitnami to the MariaDB Operator.' },
  { id: 'valkey', label: 'Valkey', group: 'data', fact: 'I migrated workloads from Bitnami to Valkey as part of the next-generation platform.' },
  { id: 'prometheus', label: 'Prometheus', group: 'observability', fact: 'I reduced Mean Time to Resolution by 25% through observability on Prometheus, Grafana, Loki and VictoriaMetrics.' },
  { id: 'grafana', label: 'Grafana', group: 'observability', fact: 'I deployed Prometheus, Grafana and Loki for real-time monitoring across 20+ microservices.' },
  { id: 'loki', label: 'Loki', group: 'observability', fact: 'I deployed Loki for log aggregation across 20+ microservices.' },
  { id: 'victoria', label: 'VictoriaMetrics', group: 'observability', fact: 'I run VictoriaMetrics as part of the observability stack that reduced Mean Time to Resolution by 25%.' },
];

/** tags link a skill group to tools on the hero sphere. */
export const skills = [
  { area: 'Cloud Platforms', tags: ['eks', 'gke', 'aks', 'selfhosted'], items: ['AWS', 'GCP', 'Azure', 'Self-Hosted / Bare-Metal Infrastructure'] },
  { area: 'Containers & Orchestration', tags: ['eks', 'gke', 'aks', 'selfhosted', 'docker', 'helm'], items: ['Kubernetes (EKS, AKS, GKE, K3s, Talos)', 'Docker', 'Helm'] },
  { area: 'Infrastructure as Code', tags: ['terraform'], items: ['Terraform', 'Ansible'] },
  { area: 'CI/CD & GitOps', tags: ['ci', 'flux'], items: ['GitHub Actions', 'CircleCI', 'Jenkins', 'Azure DevOps', 'FluxCD'] },
  { area: 'Networking', tags: ['gateway'], items: ['Cilium CNI', 'Gateway API', 'Flannel', 'IPv6-only Environments', 'Core Networking'] },
  { area: 'Observability & Logging', tags: ['prometheus', 'grafana', 'loki', 'victoria'], items: ['Prometheus', 'Grafana', 'Loki', 'VictoriaMetrics'] },
  { area: 'Databases', tags: ['cnpg', 'mariadb', 'valkey'], items: ['PostgreSQL', 'CloudNativePG', 'MySQL', 'MariaDB Operator', 'Valkey'] },
  { area: 'Reliability & FinOps', tags: ['dr', 'zerodowntime'], items: ['High Availability', 'Disaster Recovery', 'Backup & Restore', 'Zero-Downtime Releases', 'Cost Optimization'] },
  { area: 'Version Control & OS', tags: ['git', 'python'], items: ['Git', 'GitLab', 'Linux Administration', 'Bash and Python Scripting'] },
];

export const experience = [
  {
    role: 'Associate DevOps Engineer',
    company: 'Improwised Technologies',
    place: 'Rajkot, India (Remote)',
    period: 'April 2024 – Present',
    current: true,
    summary: 'Multi-cloud infrastructure, CI/CD pipelines and observability stacks for external clients and internal platforms.',
    impact: [
      { metric: '99.9%', text: 'uptime operating highly available EKS, AKS, GKE, K3s and Talos clusters on AWS, GCP, Azure and self-hosted setups.' },
      { metric: 'Zero', text: 'data loss on failover, through Disaster Recovery and Backup & Restore strategies with routine drills.' },
      { metric: '30%', text: 'faster delivery for development teams with CI/CD workflows in GitHub Actions and CircleCI.' },
      { metric: '25%', text: 'lower Mean Time to Resolution through observability on Prometheus, Grafana, Loki and VictoriaMetrics.' },
      { metric: '40%', text: 'smaller Docker images on average, plus GCS and S3 storage provisioned for better resource utilization.' },
    ],
    more: [
      'Spearheaded cloud cost efficiency on GCP, reviewing billing and resource utilization to uncover savings.',
      'Wrote Python automation scripts and worked with engineering teams to resolve bottlenecks and enforce best practices.',
    ],
  },
  {
    role: 'DevOps Intern',
    company: 'MentorBaba Academy',
    place: 'USA (Remote)',
    period: 'November 2023 – March 2024',
    current: false,
    summary: 'Containerization, release automation and monitoring for a microservices platform.',
    impact: [
      { metric: '50%', text: 'less manual deployment effort by automating releases with GitHub Actions, Jenkins and FluxCD GitOps.' },
      { metric: '20+', text: 'microservices covered by Prometheus, Grafana and Loki for real-time monitoring and log aggregation.' },
    ],
    more: [
      'Containerized monolithic applications with Docker on Kubernetes, eliminating staging inconsistencies.',
      'Standardized cloud resource setup through Terraform and Ansible scripts, shortening environment setup time.',
    ],
  },
];

export const projects = [
  {
    id: 'platform',
    title: 'Next-Generation Kubernetes Platform',
    context: 'Internal initiative',
    problem: 'A legacy K3s setup built on deprecated third-party services.',
    approach: [
      'Architected a modern cloud-native stack to replace it.',
      'Replaced Flannel and Ingress with Cilium CNI and Gateway API, strengthening network security and observability.',
      'Migrated stateful workloads from Bitnami to CloudNativePG, MariaDB Operator and Valkey, and launched self-hosted email.',
    ],
    tools: ['Kubernetes', 'Cilium CNI', 'Gateway API', 'CloudNativePG', 'MariaDB Operator', 'Valkey', 'IPv6'],
    results: [
      { metric: '99.9%', text: 'uptime for data services' },
      { metric: 'IPv6', text: 'ready platform with higher throughput' },
      { metric: 'Lower', text: 'SaaS costs' },
    ],
    // Before and after, layer by layer. Shown as a diagram on the project.
    migration: [
      { layer: 'Pod networking', from: 'Flannel', to: 'Cilium CNI' },
      { layer: 'Traffic entry', from: 'Ingress', to: 'Gateway API' },
      { layer: 'Stateful workloads', from: 'Bitnami', to: 'CloudNativePG · MariaDB Operator · Valkey' },
      { layer: 'Email', from: '', to: 'Self-hosted email' },
      { layer: 'IPv6', from: '', to: 'IPv6-ready networking' },
    ],
  },
  {
    id: 'migration',
    title: 'Enterprise Cloud Migration & IaC Standardization',
    context: 'Enterprise client',
    problem: 'Cluster deployments and cloud resources were set up manually.',
    approach: [
      'Managed EKS and GKE cluster deployments and led the shift from manual setup to Infrastructure as Code in GitLab.',
      'Created reusable Terraform modules for S3, SQS, IAM and GCS, and migrated deployments to parameterized Helm charts.',
      'Optimized GCP costs by analyzing cloud spend and resource usage, eliminating waste without hurting performance.',
    ],
    tools: ['EKS', 'GKE', 'Terraform', 'Helm', 'GitLab', 'S3', 'SQS', 'IAM', 'GCS'],
    results: [
      { metric: '70%+', text: 'less manual setup time' },
      { metric: '40%', text: 'less deployment configuration time' },
      { metric: 'Zero', text: 'downtime during releases' },
    ],
    flow: ['Manual setup', 'Terraform modules', 'Helm charts', 'EKS + GKE'],
  },
  {
    id: 'gitops',
    title: 'E-Commerce Automation & GitOps Architecture',
    context: 'E-commerce client',
    problem: 'A full-stack e-commerce platform on AWS needed its complete DevOps lifecycle owned end to end.',
    approach: [
      'Owned the complete DevOps lifecycle on AWS using Docker and Kubernetes.',
      'Implemented end-to-end GitOps with GitHub Actions and FluxCD, enabling zero-touch deployments.',
      'Automated AWS environment creation with Terraform and Ansible for fast, reproducible infrastructure.',
    ],
    tools: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'FluxCD', 'Terraform', 'Ansible'],
    results: [
      { metric: '60%', text: 'faster releases' },
      { metric: 'Zero', text: 'touch deployments' },
    ],
    flow: ['git push', 'GitHub Actions', 'FluxCD', 'Kubernetes on AWS'],
  },
];

export const education = [
  { title: 'Bachelor of Engineering', place: 'Jain Institute of Technology, Davangere', year: '2023' },
];

export const certifications = [
  { title: 'DevOps Certification', place: 'StarAgile, Bengaluru', year: '2023' },
];

export const contact = {
  heading: 'Have a role in mind?',
  text: 'I am open to DevOps, Platform, SRE, Kubernetes and Cloud Engineer roles, remote or on-site, in India or abroad. The fastest way to reach me is email.',
  // Lines printed on the boarding pass in the enquiry office.
  pass: [
    { label: 'Crew', value: 'Chandan M Teekinavar' },
    { label: 'Rank', value: 'DevOps Engineer' },
    { label: 'Open to', value: 'DevOps · Platform · SRE · Kubernetes · Cloud' },
    { label: 'Boarding', value: 'Remote or on-site, India or abroad' },
  ],
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];
