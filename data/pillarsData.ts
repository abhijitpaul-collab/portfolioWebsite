export interface Pillar {
  title: string
  tag: string
  description: string
}

// `tag` must match the slugified tag used in blog post frontmatter (see github-slugger),
// so that each card links to the matching /tags/[tag] listing of articles.
const pillarsData: Pillar[] = [
  {
    title: 'Agentic AI for Software Engineering',
    tag: 'agentic-ai-for-software-engineering',
    description:
      'Multi-agent SDLC pipelines that ground design, code authoring, code review, and test generation in existing codebases, with human-in-the-loop governance before promotion to production.',
  },
  {
    title: 'Enterprise AI Governance',
    tag: 'enterprise-ai-governance',
    description:
      'Operating models that let AI accelerate delivery without compromising traceability, security, or compliance — promotion gates, audit trails, and human review checkpoints at enterprise scale.',
  },
  {
    title: 'AI-Augmented SDLC',
    tag: 'ai-augmented-sdlc',
    description:
      'How generative and agentic AI reshape requirements, design, coding, review, and testing phases, and the process and tooling changes needed to adopt it responsibly.',
  },
  {
    title: 'Digital Commerce Transformation',
    tag: 'digital-commerce-transformation',
    description:
      'Turning web into a primary acquisition and self-service channel — checkout, billing, activation, and account management journeys across multi-brand commerce portfolios.',
  },
  {
    title: 'Engineering Productivity',
    tag: 'engineering-productivity',
    description:
      'AI agents, internal tools, and developer enablement practices that reduce manual review effort, shorten delivery cycles, and improve mean time to resolution.',
  },
  {
    title: 'Enterprise Architecture',
    tag: 'enterprise-architecture',
    description:
      'Modernizing legacy platforms into cloud-native, service-oriented architectures with disciplined governance across large multi-brand engineering organizations.',
  },
  {
    title: 'Cloud-Native Systems',
    tag: 'cloud-native-systems',
    description:
      'AWS-based microservices, REST contracts, and modern front-end architecture (React, Angular, NGRX) that scale reliably under production traffic.',
  },
  {
    title: 'Developer Experience',
    tag: 'developer-experience',
    description:
      'CI/CD pipelines, release governance, design documentation, and tooling decisions that determine how fast and how safely engineering teams can ship.',
  },
  {
    title: 'AI-Assisted Testing',
    tag: 'ai-assisted-testing',
    description:
      'Test authoring and test-result validation agents embedded in the delivery pipeline — changing how QA works while preserving coverage and traceability.',
  },
  {
    title: 'Software Delivery Intelligence',
    tag: 'software-delivery-intelligence',
    description:
      'Observability, incident management, and delivery metrics — using production signal (Splunk, Grafana, RCA data) to drive continuous engineering improvement.',
  },
]

export default pillarsData
