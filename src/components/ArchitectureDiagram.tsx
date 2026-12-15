import type { ArchitectureDiagramType } from '../data/portfolio';

interface ArchitectureDiagramProps {
  type: ArchitectureDiagramType;
}

interface DiagramNode {
  label: string;
  sublabel: string;
}

const DIAGRAMS: Record<ArchitectureDiagramType, { title: string; steps: DiagramNode[] }> = {
  'docker-ecr': {
    title: 'Container Build, Amazon ECR Registry & Rollback Flow',
    steps: [
      { label: 'Node.js App', sublabel: 'node:test · /health' },
      { label: 'Docker Build', sublabel: 'node:22-alpine (non-root)' },
      { label: 'Amazon ECR', sublabel: 'Versioned Tags · us-east-1' },
      { label: 'EC2 Runtime', sublabel: 'HTTP Probe & Rollback' },
    ],
  },
  'jenkins-cicd': {
    title: 'Declarative Jenkins CI/CD Pipeline Stages',
    steps: [
      { label: 'GitHub Push', sublabel: 'Webhook Trigger' },
      { label: 'Install & Test', sublabel: 'npm ci · Jest + Supertest' },
      { label: 'Build & Archive', sublabel: 'dist/** Fingerprints' },
      { label: 'Deploy & Probe', sublabel: 'Bash Script · /health' },
    ],
  },
  'printflow-stack': {
    title: 'PrintFlow Full-Stack & Container Architecture',
    steps: [
      { label: 'Nginx HTTPS', sublabel: 'Reverse Proxy & TLS' },
      { label: 'React + Express', sublabel: 'Multi-Stage Docker · ClamAV' },
      { label: 'PostgreSQL', sublabel: 'SQL Migrations & Orders' },
      { label: 'S3 / Storage', sublabel: 'Authorized Print Files' },
    ],
  },
  'nginx-pipeline': {
    title: 'Static Frontend CI & Parameterized Nginx Delivery',
    steps: [
      { label: 'React + TS', sublabel: 'Integer Math Unit Tests' },
      { label: 'GitHub Actions', sublabel: 'Lint & Typecheck Gate' },
      { label: 'Jenkinsfile', sublabel: 'Gated DEPLOY Param' },
      { label: 'Nginx Host', sublabel: '/var/www/75attendancecalc' },
    ],
  },
  'container-app': {
    title: 'Self-Verifying Alpine Container Runtime',
    steps: [
      { label: 'Express App', sublabel: 'Weighted Math Engine' },
      { label: 'node --test', sublabel: 'Pre-Build Verification' },
      { label: 'Alpine Image', sublabel: 'node:24-alpine · USER node' },
      { label: 'HEALTHCHECK', sublabel: '30s /health Container Probe' },
    ],
  },
  'smart-bms': {
    title: 'ZEROTH EV Battery Telemetry & Estimation Flow',
    steps: [
      { label: '3S–8S Pack', sublabel: 'Voltage · Current · Temp' },
      { label: 'ML Estimator', sublabel: '18-Tree Random Forest' },
      { label: 'Express + WS', sublabel: 'SQLite Telemetry Stream' },
      { label: 'Web & PDF', sublabel: 'Diagnostics & Adaptive Charge' },
    ],
  },
};

export function ArchitectureDiagram({ type }: ArchitectureDiagramProps) {
  const diagram = DIAGRAMS[type];

  return (
    <div className="rounded-2xl border border-zinc-950/10 dark:border-white/10 bg-zinc-950/[0.02] dark:bg-white/[0.02] p-4 sm:p-5">
      <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-3">
        Architecture Flow · {diagram.title}
      </p>

      <svg
        viewBox="0 0 760 112"
        className="w-full h-auto"
        role="img"
        aria-label={diagram.title}
      >
        {diagram.steps.map((step, index) => {
          const boxWidth = 162;
          const gap = 36;
          const x = 4 + index * (boxWidth + gap);
          const y = 14;
          const height = 84;

          return (
            <g key={step.label}>
              <rect
                x={x}
                y={y}
                width={boxWidth}
                height={height}
                rx="14"
                className="fill-white dark:fill-zinc-900 stroke-zinc-950/15 dark:stroke-white/15"
                strokeWidth="1.25"
              />
              <text
                x={x + boxWidth / 2}
                y={y + 36}
                textAnchor="middle"
                className="fill-zinc-950 dark:fill-zinc-100 text-[13px] font-semibold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {step.label}
              </text>
              <text
                x={x + boxWidth / 2}
                y={y + 58}
                textAnchor="middle"
                className="fill-zinc-500 dark:fill-zinc-400 text-[10.5px]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {step.sublabel}
              </text>

              {index < diagram.steps.length - 1 && (
                <g className="stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="1.5" fill="none">
                  <line
                    x1={x + boxWidth + 4}
                    y1={y + height / 2}
                    x2={x + boxWidth + gap - 6}
                    y2={y + height / 2}
                  />
                  <polyline
                    points={`${x + boxWidth + gap - 12},${y + height / 2 - 5} ${x + boxWidth + gap - 5},${y + height / 2} ${x + boxWidth + gap - 12},${y + height / 2 + 5}`}
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
