/* SEPA Policy Dashboard: page registry (shared by the sidebar and the overview page).
   Bump `version` here to match the newest entry in releases.js for every release. */
window.SEPA_REGISTRY = {
  version: '1.4.0',
  name: 'SEPA Policy Dashboard',
  scope: 'Renters pilot · Policy Ecosystem',
  groups: [
    { label: 'Start here', pages: [
      { id: 'overview', code: 'OV', title: 'Overview', desc: 'The engineering approach to policy and the SEPA core.' },
    ] },
    { label: 'Renters pilot', pages: [
      { id: 'scorecard', code: 'SC', title: 'Scorecard', desc: 'Headline figures and ten-year renter costs, today against the SEPA core.' },
      { id: 'trace', code: 'TR', title: 'End-to-end trace', desc: 'Each unsafe action in the rental market traced to the laws and SEPA constraints that cover it.' },
      { id: 'stack', code: 'PS', title: 'Policy stack', desc: 'The 29 laws, rules and decrees in force today and what SEPA does with each.' },
      { id: 'impacts', code: 'IM', title: 'Impact explorer', desc: 'Direct and indirect effects of each SEPA rule across people, planet, power, economy and governance.' },
      { id: 'society', code: 'DS', title: 'Dimensions of society', desc: 'Scorecard of societal dimensions and baseline renter indicators.' },
      { id: 'trust', code: 'TM', title: 'Trust measure', desc: 'Trust in individuals and institutions, weighted by the power they hold.' },
    ] },
    { label: 'Architecture', pages: [
      { id: 'architecture', code: 'AR', title: 'Build status', desc: 'Status of the eight architecture viewpoints for the renters pilot.' },
      { id: 'vmodel', code: 'VM', title: 'Law lifecycle (V-model)', desc: 'The ISO/IEC 15288 V-model applied to designing, enacting and validating a law, with every artifact traced to evidence.', isNew: true },
    ] },
    { label: 'Reference', pages: [
      { id: 'releases', code: 'RN', title: 'Release notes', desc: 'What changed in each release of this dashboard.' },
    ] },
    { label: 'Policy architecture and SEPA', pages: [
      { id: 'doc-PA', code: 'PA', title: 'Policy engineering reference architecture', desc: 'The reference architecture with SEPA at the core, as a PDF.', doc: 'PA' },
      { id: 'doc-SF', code: 'SF', title: 'SEPA integrated engineering framework', desc: 'The integrated engineering framework and minimal legal core, as a PDF.', doc: 'SF' },
      { id: 'doc-SP', code: 'SP', title: 'SEPA proposal v1.0', desc: 'The Systemic Exploitation Prevention Act as first proposed, as a PDF.', doc: 'SP' },
      { id: 'doc-HL', code: 'HL', title: 'Hazard library HL-001', desc: 'The rental housing hazard library entry, as a PDF.', doc: 'HL' },
    ] },
  ],
};
