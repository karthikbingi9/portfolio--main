export type SkillProficiency = 'practical' | 'foundational' | 'learning';

export interface SkillEntry {
  name: string;
  proficiency: SkillProficiency;
  proficiencyLabel: string;
  context: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillEntry[];
}

export type ProjectCategory =
  | 'DevOps & CI/CD'
  | 'Containers & Cloud'
  | 'Full-Stack Web'
  | 'Academic Engineering';

export type ArchitectureDiagramType =
  | 'docker-ecr'
  | 'jenkins-cicd'
  | 'printflow-stack'
  | 'nginx-pipeline'
  | 'container-app'
  | 'smart-bms';

export interface FeaturedProject {
  id: string;
  repoName: string;
  name: string;
  category: ProjectCategory;
  status: string;
  summary: string;
  problemAddressed: string;
  technologies: string[];
  keyFeatures: string[];
  contribution: string;
  technicalImplementation: string[];
  githubUrl: string;
  liveUrl?: string;
  diagramType?: ArchitectureDiagramType;
  updatedAt: string;
  language: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  specialization: string;
  institution: string;
  location: string;
  period: string;
  verifiedStanding: string;
  coursework: string[];
  academicProjects: {
    title: string;
    role: string;
    guidance: string;
    summary: string;
    repoUrl: string;
  }[];
}

export interface ExperienceEntry {
  id: string;
  kind: 'Industrial Training & Internship' | 'Independent Hands-On DevOps Practice';
  title: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  activities: string[];
  honestyNote?: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  size: number;
  fork: boolean;
  default_branch: string;
}

export interface GitHubProfileSnapshot {
  login: string;
  name: string;
  location: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  created_at: string;
  repos: GitHubRepoSummary[];
  fetchedAt: string;
  source: 'live' | 'cache' | 'verified-snapshot';
}

export const PERSONAL_INFO = {
  fullName: 'Bingi Karthik',
  monogram: 'BK',
  headline: 'Aspiring DevOps & Cloud Engineer',
  heroStatement:
    'Building skills in cloud infrastructure, automation and reliable software delivery.',
  heroIntro:
    'Electrical and Electronics Engineering undergraduate at MLR Institute of Technology & Management (2023–2027) in Hyderabad. Focused on Linux administration, AWS infrastructure, Docker containerization, and reproducible Jenkins and GitHub Actions CI/CD pipelines.',
  location: 'Hyderabad, Telangana, India',
  domain: 'karthikbingi.com',
  email: 'karthikbingi9@gmail.com',
  githubUsername: 'karthikbingi9',
  githubUrl: 'https://github.com/karthikbingi9',
  linkedinUrl: 'https://www.linkedin.com/in/karthikbingi/',
  careerInterests: [
    'DevOps Engineering',
    'Cloud Computing (AWS)',
    'Linux Administration',
    'Infrastructure Automation',
    'Cloud Support',
  ],
  ogImagePath: '/src/assets/images/liquid_glass_og_card_1797336178872.jpg',
} as const;

export const ABOUT_CONTENT = {
  lead: 'An engineering student transitioning from electrical systems fundamentals into dependable cloud infrastructure and automated software delivery.',
  paragraphs: [
    'I am pursuing a B.Tech in Electrical and Electronics Engineering at MLR Institute of Technology & Management in Hyderabad (2023–2027, CGPA 7.8). Studying electrical engineering taught me how to reason about fault tolerance, safety margins, and systematic diagnostics—principles that carry directly into operating servers and delivery pipelines.',
    'Outside the classroom, I spend my time building and breaking small Linux environments, containerizing Node.js and full-stack applications with Docker, writing declarative Jenkinsfiles, and practicing Amazon ECR image workflows alongside AWS EC2 instance administration.',
    'My approach to learning is verification-first: every pipeline stage, health check endpoint, shell deployment script, and database migration I write is tested locally and documented openly on GitHub. Rather than claiming production experience I have not yet earned, I share working lab repositories and keep building steadily toward entry-level DevOps, Cloud Engineering, and Cloud Support roles.',
  ],
  focusPillars: [
    {
      title: 'Infrastructure & Linux Practice',
      detail:
        'Hands-on Ubuntu and Linux CLI administration, SSH access, file permissions, process inspection, and automated server provisioning scripts.',
    },
    {
      title: 'Reproducible CI/CD Delivery',
      detail:
        'Declarative Jenkins pipelines and GitHub Actions workflows enforcing clean dependency installs, automated tests, builds, and post-deploy HTTP health checks.',
    },
    {
      title: 'Containerized Deployment Habits',
      detail:
        'Non-root Alpine and multi-stage Docker images, container healthchecks, Docker Compose orchestration, and versioned Amazon ECR rollouts.',
    },
    {
      title: 'Disciplined Problem Solving',
      detail:
        'Root-cause troubleshooting across web servers, application logs, network ports, and database migrations with transparent documentation.',
    },
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cloud',
    title: 'Cloud Computing',
    description:
      'Hands-on cloud lab environments and container registry workflows on Amazon Web Services.',
    skills: [
      {
        name: 'Amazon Web Services (AWS)',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'Core compute, storage, registry, and access concepts practiced across personal cloud labs.',
      },
      {
        name: 'Amazon EC2',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Provisioning Ubuntu instances, configuring SSH access, security groups, and hosting Jenkins and Node.js labs.',
      },
      {
        name: 'Amazon ECR',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Building, authenticating via AWS CLI, pushing/pulling tagged Docker images, and practicing version rollback in docker-ecr.',
      },
      {
        name: 'Amazon S3',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'Object storage integration patterns implemented via @aws-sdk/client-s3 in PrintFlow.',
      },
      {
        name: 'AWS IAM',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'Configuring scoped credentials and push/pull policies for AWS CLI and ECR operations.',
      },
      {
        name: 'Amazon CloudWatch',
        proficiency: 'learning',
        proficiencyLabel: 'Currently Learning',
        context: 'Studying centralized log groups, instance metrics, and basic operational alerting.',
      },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Automation',
    description:
      'Automating builds, test gates, container packaging, and server deployments.',
    skills: [
      {
        name: 'Jenkins',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Authoring declarative Jenkinsfiles with GitHub push triggers, test stages, artifact archiving, and health checks.',
      },
      {
        name: 'Docker',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Writing multi-stage and non-root Alpine Dockerfiles, Docker Compose stacks, and native HEALTHCHECK directives.',
      },
      {
        name: 'CI/CD Pipelines',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'End-to-end automated checkout, install, test, build, deploy, and HTTP verification stages across multiple repositories.',
      },
      {
        name: 'Git & GitHub',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Daily branching, commit hygiene, pull-based workflows, webhooks, and public repository documentation.',
      },
      {
        name: 'Shell Scripting (Bash)',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Writing Bash build, deployment, HTTP health-check, and Ubuntu environment setup scripts.',
      },
      {
        name: 'GitHub Actions',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'Configuring automated repository CI workflows for validation, linting, and builds.',
      },
    ],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    description:
      'Command-line administration and day-to-day server configuration across Linux and Windows.',
    skills: [
      {
        name: 'Linux',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'File-system hierarchy, permissions, ownership, process inspection, grep/regex, and package management.',
      },
      {
        name: 'Ubuntu Server',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Primary target environment for EC2 labs, Jenkins agents, Nginx hosting, and scripted server setup.',
      },
      {
        name: 'Windows',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'Daily workstation administration, local development tooling, and cross-platform CLI environments.',
      },
    ],
  },
  {
    id: 'networking',
    title: 'Web Servers & Networking',
    description:
      'Serving web applications cleanly behind reverse proxies with foundational networking hygiene.',
    skills: [
      {
        name: 'Nginx',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'Static site hosting (/var/www deployment targets) and HTTPS reverse-proxy setup for Node.js apps.',
      },
      {
        name: 'SSH',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Key-based remote server access, secure file transfers, and remote Linux troubleshooting.',
      },
      {
        name: 'Web Application Hosting',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Deploying Express APIs and Vite frontends with /health endpoints, environment config, and graceful shutdowns.',
      },
      {
        name: 'Networking Fundamentals',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'TCP/IP basics, HTTP/HTTPS, ports, DNS records, and AWS security group ingress rules.',
      },
      {
        name: 'Apache HTTP Server',
        proficiency: 'learning',
        proficiencyLabel: 'Currently Learning',
        context: 'Studying virtual hosts, module configuration, and comparative web server administration.',
      },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & Databases',
    description:
      'Application development, backend scripting, and relational database integration.',
    skills: [
      {
        name: 'Node.js',
        proficiency: 'practical',
        proficiencyLabel: 'Practical Experience',
        context: 'Building HTTP servers, Express REST APIs, automated node:test suites, and containerized services.',
      },
      {
        name: 'Python',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'Scripting utility tasks such as deterministic file hashing and archive auditing.',
      },
      {
        name: 'C & Java',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'Core structured programming in C and object-oriented fundamentals in Java from engineering coursework.',
      },
      {
        name: 'PostgreSQL',
        proficiency: 'foundational',
        proficiencyLabel: 'Foundational Knowledge',
        context: 'Database role setup, SQL migrations, and relational persistence in PrintFlow using pg.',
      },
      {
        name: 'MySQL',
        proficiency: 'learning',
        proficiencyLabel: 'Currently Learning',
        context: 'Practicing relational schema queries, indexing fundamentals, and backup/restore workflows.',
      },
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'docker-ecr',
    repoName: 'docker-ecr',
    name: 'Docker & Amazon ECR Rollout Lab',
    category: 'Containers & Cloud',
    status: 'Active Learning Lab',
    summary:
      'Dependency-free Node.js HTTP service engineered specifically to practice hardened Docker builds, Amazon ECR image publishing, HTTP health probes, and versioned container rollbacks.',
    problemAddressed:
      'Practicing repeatable cloud container delivery and safe rollback mechanics requires a minimal, observable service with deterministic version reporting and zero external dependency noise.',
    technologies: ['Docker', 'Amazon ECR', 'AWS CLI', 'Node.js', 'Shell Scripting', 'node:test'],
    keyFeatures: [
      'Zero-dependency Node.js HTTP server exposing versioned root and /health JSON endpoints',
      'Non-root node:22-alpine Dockerfile with minimal build context via .dockerignore',
      'Automated endpoint verification suite written with Node built-in test runner',
      'Documented Amazon ECR push, pull, smoke test, and versioned rollback workflow',
    ],
    contribution:
      'Sole author — built the HTTP service, unit tests, Alpine Dockerfile, and Amazon ECR deployment documentation.',
    technicalImplementation: [
      'Binds strictly to 0.0.0.0:3000 inside the container and handles SIGTERM for clean container stops.',
      'Uses COPY --chown=node:node and USER node to prevent running the application process as root.',
      'Verifies 200 OK version output, JSON health payload, and 404 fallback in server.test.js before image builds.',
    ],
    githubUrl: 'https://github.com/karthikbingi9/docker-ecr',
    diagramType: 'docker-ecr',
    updatedAt: '2026-12-15',
    language: 'JavaScript',
  },
  {
    id: 'jenkins-nodejs-cicd',
    repoName: 'jenkins-nodejs-cicd',
    name: 'Jenkins CI/CD Pipeline for Node.js',
    category: 'DevOps & CI/CD',
    status: 'Completed Learning Lab',
    summary:
      'End-to-end declarative Jenkins pipeline automating source checkout, Jest and Supertest API testing, artifact archiving, local Linux deployment, and live HTTP health verification.',
    problemAddressed:
      'Manual SSH deployments are slow and error-prone. This lab establishes an automated six-stage CI/CD workflow triggered on GitHub pushes that blocks unhealthy releases.',
    technologies: ['Jenkins', 'Node.js', 'Express', 'Jest', 'Supertest', 'Bash', 'Linux'],
    keyFeatures: [
      'Declarative Jenkinsfile with concurrent build lock, 15-minute timeout, and log rotation',
      'GitHub push webhook trigger running npm ci, automated Jest/Supertest suite, and build script',
      'Fingerprinted dist/** artifact archiving for traceable release builds',
      'Automated Bash deployment and post-deploy /health endpoint verification stage',
    ],
    contribution:
      'Sole author — configured the Express service, Jest test suite, declarative Jenkinsfile, and deployment/health-check shell scripts.',
    technicalImplementation: [
      'Express 5 service disables x-powered-by, enforces 10kb JSON limits, and exposes /health, /api/info, /api/time, and /api/calculate.',
      'Pipeline executes scripts/build.sh, scripts/deploy.sh, and scripts/health-check.sh sequentially with explicit failure diagnostics.',
    ],
    githubUrl: 'https://github.com/karthikbingi9/jenkins-nodejs-cicd',
    diagramType: 'jenkins-cicd',
    updatedAt: '2026-12-08',
    language: 'JavaScript',
  },
  {
    id: 'print',
    repoName: 'print',
    name: 'PrintFlow — QR Counter Printing Platform',
    category: 'Full-Stack Web',
    status: 'Development Implementation',
    summary:
      'Full-stack QR-based printing workflow for staffed print counters featuring multi-stage Docker builds, Jenkins CI/CD, PostgreSQL migrations, S3/local file storage, and Ubuntu server setup scripts.',
    problemAddressed:
      'Walk-in print shops often rely on insecure personal messaging apps to receive customer documents. PrintFlow streamlines counter submissions through shop-specific QR links and authorized order queues.',
    technologies: [
      'React',
      'Express',
      'PostgreSQL',
      'Docker',
      'Jenkins',
      'AWS S3',
      'Nginx',
      'Ubuntu Bash',
    ],
    keyFeatures: [
      'Multi-stage Docker image building frontend assets and packaging a hardened runtime with ClamAV',
      'Declarative Jenkinsfile with optional parameterized Docker Compose deployment stage',
      'PostgreSQL database schema migration script and S3-compatible private document storage',
      'Ubuntu setup scripts (setup-printflow.sh) and Nginx HTTPS termination architecture',
    ],
    contribution:
      'Repository owner — developed and integrated the full-stack architecture, Dockerfile, Docker Compose stack, Jenkinsfile, and server scripts.',
    technicalImplementation: [
      'Uses Helmet security headers, express-rate-limit, Zod validation, and Multer file handling on the Express 5 API.',
      'Separates build and runtime Docker stages and runs the container under the non-root node user.',
    ],
    githubUrl: 'https://github.com/karthikbingi9/print',
    diagramType: 'printflow-stack',
    updatedAt: '2026-12-15',
    language: 'JavaScript',
  },
  {
    id: '75attendancecalc',
    repoName: '75attendancecalc',
    name: '75AttendanceCalc & Nginx Jenkins Pipeline',
    category: 'DevOps & CI/CD',
    status: 'Completed Personal Project',
    summary:
      'Local-first student attendance calculator built with React and TypeScript, paired with exact integer threshold arithmetic tests, GitHub Actions CI, and a parameterized Jenkinsfile targeting Nginx.',
    problemAddressed:
      'Students need fast, private calculations for mandatory 75% attendance thresholds without floating-point rounding bugs—and static frontends benefit from repeatable CI/CD delivery to Nginx.',
    technologies: ['TypeScript', 'React', 'Vite', 'Jenkins', 'GitHub Actions', 'Nginx'],
    keyFeatures: [
      'Exact integer threshold math engine (src/math.ts) backed by automated unit tests',
      'Separate quick calculator, weighted subject tracker, and future-class simulator modes',
      'Parameterized Jenkinsfile supporting build verification and optional Nginx deployment to /var/www',
      'GitHub Actions workflow validating builds and code quality automatically',
    ],
    contribution:
      'Sole author — built the TypeScript math engine, UI, automated tests, GitHub Actions workflow, and Nginx Jenkinsfile.',
    technicalImplementation: [
      'Uses scaled integer arithmetic prior to display rounding to guarantee accurate eligibility boundaries.',
      'Jenkins pipeline enforces clean checkout, Node/npm environment logging, build checks, and gated DEPLOY parameter.',
    ],
    githubUrl: 'https://github.com/karthikbingi9/75attendancecalc',
    diagramType: 'nginx-pipeline',
    updatedAt: '2026-12-04',
    language: 'TypeScript',
  },
  {
    id: 'CleanUI',
    repoName: 'CleanUI',
    name: 'CleanUI — Containerized Attendance Service',
    category: 'Containers & Cloud',
    status: 'Completed Personal Project',
    summary:
      'Lightweight Express-backed attendance planner containerized on Node 24 Alpine with a native Docker HEALTHCHECK probe, non-root execution, and automated Node test coverage.',
    problemAddressed:
      'Demonstrates how a small student utility can be packaged cleanly as a self-verifying, portable Docker container ready for any Linux host.',
    technologies: ['Node.js', 'Express', 'Docker', 'JavaScript', 'node:test'],
    keyFeatures: [
      'Hardened node:24-alpine container running under non-root USER node',
      'Built-in Docker HEALTHCHECK polling /health every 30 seconds',
      'Weighted subject attendance calculator and non-destructive future simulator',
      'Automated test suite runnable via npm test prior to container packaging',
    ],
    contribution:
      'Sole author — implemented the Express server, calculation module, unit tests, and production Dockerfile.',
    technicalImplementation: [
      'Installs only production dependencies (npm ci --omit=dev) to minimize container image footprint.',
      'Respects configurable PORT environment variable for flexible reverse-proxy or container port mapping.',
    ],
    githubUrl: 'https://github.com/karthikbingi9/CleanUI',
    diagramType: 'container-app',
    updatedAt: '2026-12-09',
    language: 'JavaScript',
  },
  {
    id: 'AI_Enabled_SmartBMS',
    repoName: 'AI_Enabled_SmartBMS',
    name: 'ZEROTH — AI-Enabled Smart Battery Management System',
    category: 'Academic Engineering',
    status: 'Academic Team Project · MLRITM EEE',
    summary:
      'Academic EV battery management system developed with teammates in the EEE Department at MLRITM, combining cell telemetry modeling, Random Forest State-of-Health estimation, fault detection, and PDF diagnostics.',
    problemAddressed:
      'Electric vehicle battery packs require continuous per-cell voltage, current, and thermal monitoring to predict degradation early and enforce safe adaptive charging.',
    technologies: ['TypeScript', 'React', 'Express', 'SQLite', 'WebSockets', 'Recharts'],
    keyFeatures: [
      'Configurable 3S–8S EV battery pack cell telemetry monitoring and fault simulation',
      '18-tree Random Forest Regressor estimating battery State-of-Health (SoH)',
      'Real-time WebSocket telemetry stream backed by Express and SQLite storage',
      'Exportable engineering diagnostic reports generated with jsPDF',
    ],
    contribution:
      'Co-author (EEE B.Tech team project with Lokesh Kumar & Devis Sri Prasad, guided by B. LaxmiNarayana & Dr. R. Chander).',
    technicalImplementation: [
      'Bridges electrical engineering battery safety logic with full-stack TypeScript web visualization and SQLite persistence.',
    ],
    githubUrl: 'https://github.com/karthikbingi9/AI_Enabled_SmartBMS',
    diagramType: 'smart-bms',
    updatedAt: '2026-10-30',
    language: 'TypeScript',
  },
  {
    id: 'AttendancecleanUI',
    repoName: 'AttendancecleanUI',
    name: 'Lumina Glass Attendance & Jenkins Pipeline',
    category: 'Full-Stack Web',
    status: 'Personal Project',
    summary:
      'Responsive Liquid Glass attendance planner with timetable scheduling, live bunk/catch-up simulation, and a declarative Jenkinsfile configured for Linux server deployment.',
    problemAddressed:
      'Combines an approachable student planning interface with automated CI/CD packaging for repeatable server updates.',
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Jenkins'],
    keyFeatures: [
      'Interactive what-if attendance simulation with instant eligibility projections',
      'Declarative Jenkinsfile targeting /opt/attendancecleanui on port 3000',
      'Responsive dark-mode glass aesthetic with accessible controls',
    ],
    contribution:
      'Sole repository owner — implemented the application workflow and declarative Jenkinsfile.',
    technicalImplementation: [
      'Vite + React SPA paired with a reproducible CI pipeline verifying Node/npm/Git toolchains before deployment.',
    ],
    githubUrl: 'https://github.com/karthikbingi9/AttendancecleanUI',
    updatedAt: '2026-11-30',
    language: 'TypeScript',
  },
  {
    id: 'music',
    repoName: 'music',
    name: 'DeepCut — Music Discovery Prototype',
    category: 'Full-Stack Web',
    status: 'Personal Prototype',
    summary:
      'Next.js and TypeScript music discovery prototype featuring a Liquid Glass control surface, deterministic track scoring engine, scatter matrix inspector, and automated test/typecheck scripts.',
    problemAddressed:
      'Explores how high-contrast opaque data visualizations can coexist cleanly with translucent Liquid Glass controls without sacrificing readability.',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Recharts', 'GitHub Actions'],
    keyFeatures: [
      'Deterministic scoring engine verified by automated tsx --test unit tests',
      'Interactive scatter matrix and track inspector for catalog exploration',
      'Automated lint, typecheck, test, and build scripts for clean CI execution',
    ],
    contribution:
      'Repository owner — built and tested the Next.js App Router prototype and Liquid Glass UI primitives.',
    technicalImplementation: [
      'Separates deterministic catalog scoring logic from UI rendering to maintain predictable unit test coverage.',
    ],
    githubUrl: 'https://github.com/karthikbingi9/music',
    updatedAt: '2026-12-15',
    language: 'TypeScript',
  },
];

export const EDUCATION_DATA: EducationEntry[] = [
  {
    id: 'mlritm-btech',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Electrical and Electronics Engineering',
    institution: 'MLR Institute of Technology & Management (MLRITM)',
    location: 'Hyderabad, Telangana, India',
    period: '2023 – 2027 (Expected)',
    verifiedStanding: 'CGPA: 7.8 (verified from academic portfolio record)',
    coursework: [
      'Electrical Systems & Power Electronics',
      'Structured Programming in C',
      'Object-Oriented Programming in Java',
      'Digital Electronics & Microprocessors',
      'Control Systems & Engineering Diagnostics',
    ],
    academicProjects: [
      {
        title: 'ZEROTH — AI-Enabled Smart Battery Management System',
        role: 'Co-Author (Team Project)',
        guidance: 'Guided by B. LaxmiNarayana & Dr. R. Chander, EEE Dept, MLRITM',
        summary:
          'Designed an EV battery telemetry and State-of-Health estimation web platform covering 3S–8S cell sensing, fault detection, and safe adaptive charging.',
        repoUrl: 'https://github.com/karthikbingi9/AI_Enabled_SmartBMS',
      },
    ],
  },
];

/**
 * Only verified certifications should be added here.
 * Because no official cloud/DevOps certification credential has been issued yet,
 * this array remains empty and the UI hides the certifications block automatically.
 */
export const CERTIFICATIONS_DATA: CertificationEntry[] = [];

export const EXPERIENCE_DATA: ExperienceEntry[] = [
  {
    id: 'substation-industrial-training',
    kind: 'Industrial Training & Internship',
    title: 'Electrical Power Substation Industrial Training',
    organization: 'Electrical Power Substation',
    location: 'Suraram, Hyderabad, Telangana, India',
    period: 'On-Site Industrial Training (Undergraduate)',
    summary:
      'Completed on-site industrial exposure at an operational electrical power substation in Suraram, Hyderabad, observing power-system operations and safety-critical field discipline.',
    activities: [
      'Observed real-world electrical power substation infrastructure and field operating environment.',
      'Gained practical context connecting undergraduate Electrical and Electronics Engineering theory to operational reliability.',
    ],
    honestyNote:
      'Exact training dates and specific equipment logs are omitted here until formally documented.',
  },
  {
    id: 'devops-cloud-hands-on-labs',
    kind: 'Independent Hands-On DevOps Practice',
    title: 'Self-Directed Cloud, Linux & CI/CD Engineering Labs',
    organization: 'Independent Learning · Open-Source GitHub Repositories',
    location: 'Hyderabad, Telangana, India',
    period: '2025 – Present (Ongoing)',
    summary:
      'Structured, hands-on independent engineering practice documented publicly across GitHub repositories—clearly distinguished from formal employment.',
    activities: [
      'Linux Server Administration: Configured Ubuntu environments, SSH access, permissions, shell scripts, and process inspection.',
      'AWS EC2 & Amazon ECR: Managed EC2 lab instances, built non-root Alpine Docker images, pushed/pulled versioned tags in ECR, and practiced container rollback.',
      'Jenkins & GitHub Actions CI/CD: Authored declarative Jenkinsfiles with automated dependency installation, Jest/Node test gates, artifact archiving, and HTTP /health checks.',
      'Web Servers & Databases: Configured Nginx static and reverse-proxy deployment layouts, Express APIs, Docker Compose stacks, and PostgreSQL schema migrations.',
    ],
    honestyNote:
      'Independent personal and learning projects—not commercial production employment.',
  },
];

/**
 * Verified snapshot fetched from public GitHub API (github.com/karthikbingi9)
 * used as an instant, accurate fallback whenever the live GitHub API is rate-limited or unreachable.
 */
export const VERIFIED_GITHUB_FALLBACK: GitHubProfileSnapshot = {
  login: 'karthikbingi9',
  name: 'Bingi Karthik',
  location: 'Hyderabad',
  public_repos: 25,
  followers: 0,
  following: 4,
  html_url: 'https://github.com/karthikbingi9',
  created_at: '2023-09-30T08:43:49Z',
  fetchedAt: '2026-12-15T12:00:00Z',
  source: 'verified-snapshot',
  repos: [
    {
      name: 'docker-ecr',
      description: 'Dependency-free Node.js HTTP service for Docker builds, Amazon ECR push/pull, and container rollback labs.',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/docker-ecr',
      homepage: null,
      pushed_at: '2026-12-15T10:41:46Z',
      size: 3,
      fork: false,
      default_branch: 'main',
    },
    {
      name: 'print',
      description: 'PrintFlow — QR-based counter printing platform with React, Express, PostgreSQL, Docker, and Jenkins.',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/print',
      homepage: null,
      pushed_at: '2026-12-15T10:06:29Z',
      size: 115,
      fork: false,
      default_branch: 'main',
    },
    {
      name: 'music',
      description: 'DeepCut — Independent music discovery prototype with Liquid Glass controls and deterministic scoring.',
      language: 'TypeScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/music',
      homepage: null,
      pushed_at: '2026-12-15T09:03:30Z',
      size: 47,
      fork: false,
      default_branch: 'main',
    },
    {
      name: 'CleanUI',
      description: 'Containerized Node.js and Express attendance calculator with Alpine Dockerfile and health checks.',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/CleanUI',
      homepage: null,
      pushed_at: '2026-12-09T18:55:49Z',
      size: 27,
      fork: false,
      default_branch: 'main',
    },
    {
      name: 'jenkins-nodejs-cicd',
      description: 'Beginner-friendly Jenkins CI/CD lab with Jest tests, build artifacts, Bash deployment, and health checks.',
      language: 'JavaScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/jenkins-nodejs-cicd',
      homepage: null,
      pushed_at: '2026-12-08T04:58:20Z',
      size: 67,
      fork: false,
      default_branch: 'main',
    },
    {
      name: '75attendancecalc',
      description: 'Local-first React & TypeScript attendance planner with exact integer math tests and Nginx Jenkinsfile.',
      language: 'TypeScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/75attendancecalc',
      homepage: null,
      pushed_at: '2026-12-04T12:47:53Z',
      size: 12,
      fork: false,
      default_branch: 'main',
    },
    {
      name: 'AttendancecleanUI',
      description: 'Makes attendance calculator with liquid glass UI and Jenkins deployment pipeline.',
      language: 'TypeScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/AttendancecleanUI',
      homepage: null,
      pushed_at: '2026-11-30T15:08:30Z',
      size: 94,
      fork: false,
      default_branch: 'main',
    },
    {
      name: 'AI_Enabled_SmartBMS',
      description: 'ZEROTH — AI-Enabled Smart Battery Management System academic project at MLRITM EEE.',
      language: 'TypeScript',
      stargazers_count: 0,
      forks_count: 0,
      html_url: 'https://github.com/karthikbingi9/AI_Enabled_SmartBMS',
      homepage: null,
      pushed_at: '2026-10-30T10:13:27Z',
      size: 1468,
      fork: false,
      default_branch: 'main',
    },
  ],
};
