/* SEPA Policy Dashboard: release history (newest first). Shown on the Release notes page and in the sidebar.
   Add a new entry at the top for every release and bump `version` in registry.js to match. */
window.SEPA_RELEASES = [
  {
    version: '1.4.0', date: '2026-12-17', title: 'Law lifecycle (V-model)',
    groups: [
      { kind: 'new', items: [
        'Law lifecycle page: the systems engineering V-model (ISO/IEC 15288, INCOSE SE Handbook) adapted to lawmaking, from problem definition and purpose through requirements, policy architecture and legal design, to verification, validation, operation and scheduled review.',
        'Artifact map of 36 lawmaking artifacts, each with its SE analog, ISO/IEC 15288 process, the SELAW law design manual topic it serves, the evidence in this dashboard and its status.',
        'Decision gates for laws modelled on acquisition milestones: problem accepted, design commitment, drafting review, enactment decision and scheduled review.',
        'Coverage of the SELAW manual topics, showing where the renters pilot is strong (problem definition, review of existing laws) and where it is not yet started (sanctions, drafter credentials, follow-up validation plan).',
      ] },
    ],
    links: [ { label: 'Policy engineering reference architecture', ref: 'PA' } ],
  },
  {
    version: '1.3.0', date: '2026-12-14', title: 'Documents open inside the dashboard',
    groups: [
      { kind: 'new', items: [
        'Document viewer: the policy engineering reference architecture (with the rental market pilot), the SEPA integrated engineering framework, the SEPA proposal v1.0 and hazard library HL-001 open as PDFs inside the dashboard, with page navigation and zoom.',
      ] },
      { kind: 'changed', items: [
        'Sidebar section 04 lists the four documents as dashboard pages instead of outside links; the Build status page and release notes open them the same way.',
        'The offline build shows the same PDFs in the browser\u2019s own viewer, with search, from the dashboard\u2019s pdf folder.',
      ] },
    ],
    links: [
      { label: 'Policy engineering reference architecture', ref: 'PA' },
      { label: 'SEPA proposal v1.0', ref: 'SP' },
    ],
  },
  {
    version: '1.2.0', date: '2026-12-14', title: 'Overview, trust measure and page layout',
    groups: [
      { kind: 'new', items: [
        'Overview page: the engineering approach to policy (model, hazard analysis, coverage, measurement, decision, monitoring) and the SEPA core, with the problem it replaces.',
        'Trust measure page: a trust index for individuals and institutions built from five SEPA-aligned components, with the transparency expected of each actor rising with the power it holds. Weights, type and sector are adjustable; a chart of power against trust, a ranked list and a profile with eight quarters of history. Entities are illustrative archetypes, not real people or companies.',
        'Sidebar with numbered page groups, release history and links to the policy architecture and SEPA documents.',
        'Release notes page and a version registry, following the KE Workbench release pattern.',
      ] },
      { kind: 'changed', items: [
        'Content moved from one long page into separate pages: Scorecard, End-to-end trace, Policy stack, Impact explorer, Dimensions of society and Build status.',
        'The current state / SEPA core switch sits in the top bar and applies on every page.',
      ] },
    ],
    links: [
      { label: 'Policy engineering reference architecture', ref: 'PA' },
      { label: 'SEPA integrated engineering framework', ref: 'SF' },
    ],
  },
  {
    version: '1.1.0', date: '2026-12-14', title: 'Impact explorer',
    groups: [
      { kind: 'new', items: [
        'Impact explorer: controls for the strength of each SEPA rule, the reach of knock-on effects and the start year, with presets.',
        'Impact pathway network from rules to direct impacts and first to third knock-on effects; click an outcome to trace it.',
        'Outcome breakdown by rule, a domain radar against the full SEPA core and ten-year trajectories.',
        'Sample pathway model: 25 outcomes and 46 links, each with its basis and confidence.',
      ] },
    ],
  },
  {
    version: '1.0.1', date: '2026-12-14', title: 'Offline build',
    groups: [
      { kind: 'new', items: [
        'Self-contained index.html that opens from disk with no network: data, chart library and code are embedded by build_dashboard.py.',
      ] },
      { kind: 'fixed', items: [
        'Year-10 labels on the cost chart now mark only the number, so they match their source cell.',
      ] },
    ],
  },
  {
    version: '1.0.0', date: '2026-12-14', title: 'Renters policy dashboard',
    groups: [
      { kind: 'new', items: [
        'Headline figures for today’s laws against the SEPA core: rules in force, ten-year renter cost, repair returned and uncovered unsafe actions.',
        'End-to-end trace of the 13 unsafe control actions in hazard library entry HL-001.',
        'Policy stack of 29 federal, state and local instruments and their SEPA treatment.',
        'Ten-year cost bands from 20,000 model runs, the dimensions-of-society scorecard, baseline indicators and architecture build status.',
      ] },
    ],
    links: [ { label: 'Hazard library HL-001', ref: 'HL' } ],
  },
];
