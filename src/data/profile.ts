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

/** Headline numbers shown in the hero. */
export const metrics = [
  { value: '99.9%', label: 'cluster uptime' },
  { value: '30%', label: 'faster releases' },
  { value: '25%', label: 'lower MTTR' },
  { value: '0', label: 'data loss on failover' },
];

export const about = [
  'DevOps Engineer with 3 years of experience delivering cloud-native platforms for clients across AWS, GCP, Azure and self-hosted Kubernetes.',
  'I designed a next-generation Kubernetes platform with Cilium CNI, Gateway API, CloudNativePG and IPv6-ready networking.',
  'I automate infrastructure with Terraform, Helm, FluxCD GitOps and CI/CD, backed by end-to-end observability and cloud cost optimization.',
];

/**
 * Nodes of the hero infrastructure map.
 * id must match a node id in src/components/Topology.astro.
 */
export const mapNodes: Record<string, { title: string; fact: string }> = {
  git: {
    title: 'Git and GitLab',
    fact: 'Led the shift from manual setup to Infrastructure as Code in GitLab.',
  },
  ci: {
    title: 'CI/CD: GitHub Actions, CircleCI, Jenkins, Azure DevOps',
    fact: 'Developed CI/CD workflows in GitHub Actions and CircleCI, accelerating delivery by 30% for development teams.',
  },
  flux: {
    title: 'FluxCD GitOps',
    fact: 'Implemented end-to-end GitOps with GitHub Actions and FluxCD, enabling zero-touch deployments and 60% faster releases.',
  },
  terraform: {
    title: 'Terraform and Ansible',
    fact: 'Created reusable Terraform modules for S3, SQS, IAM and GCS, reducing manual setup time by 70%+.',
  },
  users: {
    title: 'Live traffic',
    fact: 'Achieved zero-downtime releases, so users keep flowing while deployments roll out.',
  },
  gateway: {
    title: 'Cilium CNI and Gateway API',
    fact: 'Replaced Flannel and Ingress with Cilium CNI and Gateway API, strengthening network security and observability.',
  },
  eks: {
    title: 'Amazon EKS',
    fact: 'Operated highly available EKS clusters on AWS at 99.9% uptime.',
  },
  gke: {
    title: 'Google GKE',
    fact: 'Operated highly available GKE clusters and optimized GCP costs by analyzing cloud spend and resource usage.',
  },
  aks: {
    title: 'Azure AKS',
    fact: 'Operated highly available AKS clusters on Azure at 99.9% uptime.',
  },
  selfhosted: {
    title: 'K3s and Talos, self-hosted',
    fact: 'Architected a modern cloud-native stack replacing a legacy K3s setup, delivering an IPv6-ready platform.',
  },
  cnpg: {
    title: 'CloudNativePG',
    fact: 'Migrated stateful PostgreSQL workloads from Bitnami to CloudNativePG, with 99.9% uptime for data services.',
  },
  mariadb: {
    title: 'MariaDB Operator',
    fact: 'Migrated stateful MariaDB workloads from Bitnami to the MariaDB Operator.',
  },
  valkey: {
    title: 'Valkey',
    fact: 'Migrated in-memory workloads from Bitnami to Valkey as part of the next-generation platform.',
  },
  dr: {
    title: 'Backup and Disaster Recovery',
    fact: 'Engineered Disaster Recovery and Backup & Restore strategies with routine drills, ensuring zero data loss on failover.',
  },
  prometheus: {
    title: 'Prometheus',
    fact: 'Reduced Mean Time to Resolution by 25% through observability on Prometheus, Grafana, Loki and VictoriaMetrics.',
  },
  grafana: {
    title: 'Grafana',
    fact: 'Deployed Prometheus, Grafana and Loki for real-time monitoring across 20+ microservices.',
  },
  loki: {
    title: 'Loki',
    fact: 'Deployed Loki for log aggregation across 20+ microservices.',
  },
  victoria: {
    title: 'VictoriaMetrics',
    fact: 'Part of the observability stack that reduced Mean Time to Resolution by 25%.',
  },
};

/** tags link a skill group to nodes on the hero map. */
export const skills = [
  { area: 'Cloud Platforms', tags: ['eks', 'gke', 'aks', 'selfhosted'], items: ['AWS', 'GCP', 'Azure', 'Self-Hosted / Bare-Metal Infrastructure'] },
  { area: 'Containers & Orchestration', tags: ['eks', 'gke', 'aks', 'selfhosted'], items: ['Kubernetes (EKS, AKS, GKE, K3s, Talos)', 'Docker', 'Helm'] },
  { area: 'Infrastructure as Code', tags: ['terraform'], items: ['Terraform', 'Ansible'] },
  { area: 'CI/CD & GitOps', tags: ['ci', 'flux'], items: ['GitHub Actions', 'CircleCI', 'Jenkins', 'Azure DevOps', 'FluxCD'] },
  { area: 'Networking', tags: ['gateway'], items: ['Cilium CNI', 'Gateway API', 'Flannel', 'IPv6-only Environments', 'Core Networking'] },
  { area: 'Observability & Logging', tags: ['prometheus', 'grafana', 'loki', 'victoria'], items: ['Prometheus', 'Grafana', 'Loki', 'VictoriaMetrics'] },
  { area: 'Databases', tags: ['cnpg', 'mariadb', 'valkey'], items: ['PostgreSQL', 'CloudNativePG', 'MySQL', 'MariaDB Operator', 'Valkey'] },
  { area: 'Reliability & FinOps', tags: ['dr', 'users'], items: ['High Availability', 'Disaster Recovery', 'Backup & Restore', 'Zero-Downtime Releases', 'Cost Optimization'] },
  { area: 'Version Control & OS', tags: ['git'], items: ['Git', 'GitLab', 'Linux Administration', 'Bash and Python Scripting'] },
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
      { metric: '0', text: 'data loss on failover, through Disaster Recovery and Backup & Restore strategies with routine drills.' },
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
      { metric: '↓', text: 'lower SaaS costs' },
    ],
    diagram: 'platform',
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
      { metric: '0', text: 'downtime during releases' },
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
      { metric: '0', text: 'touch deployments' },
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

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];
