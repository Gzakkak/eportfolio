/* George Zakkak — site content.
   Every figure here comes from George's own materials. Keep the "s" (status) field honest:
   res = measured professional result · tgt = target / proposal, not measured · cw = academic coursework result
*/
window.SITE = {
  email: 'gyzakkak@gmail.com',
  linkedin: 'https://www.linkedin.com/in/george-zakkak/',
  resume: 'resume.html' // placeholder résumé page; swap this path when the finished résumé is ready
};

window.LOGOS = {
  'Axos Bank': ['img/logo-axos.svg', 'img/logo-axos-dk.svg'],
  'Amazon': ['img/logo-amazon.png', 'img/logo-amazon-dk.png'],
  'Wells Fargo': ['img/logo-wellsfargo.svg', null],
  'Indiana University': ['img/logo-iu.svg', null],
  'San Diego State University': ['img/logo-sdsu.png', 'img/logo-sdsu-dk.png'],
  'M.O.E.': ['img/logo-moe.png', 'img/logo-moe-dk.png']
};

/* ---------- Experience (newest first) ---------- */
window.EXPERIENCE = [
  { id: 'axos', co: 'Axos Bank', role: 'Senior Product Management Analyst', team: 'Commercial Operations & Technology',
    when: 'Oct 2026 – present', where: 'San Diego', current: true, color: '#1e3860', logoVariant: 'dk',
    thread: 'Product',
    summary: 'Automation and systems analysis for commercial lending technology.',
    pts: ['Opportunity assessment and workflow orchestration across the commercial lending lifecycle.',
          'Requirements engineering, process modeling and UAT for lending platform changes.'],
    skills: ['Requirements engineering', 'Process modeling', 'Workflow orchestration', 'UAT'],
    projects: [], link: '#now',
    photo: ['img/axos.jpg', 'George in front of the Axos Bank logo wall'] },
  { id: 'amzn-bom', co: 'Amazon', role: 'Business Operations Manager', team: 'Inventory Control & Quality Assurance',
    when: '2025 – 2026', where: 'LGB8 Rialto · SCA7 San Diego', color: '#232f3e', logoVariant: 'dk',
    thread: 'Operations',
    summary: 'Returned full time after the internship to lead inventory control and quality operations.',
    pts: ['Built an AI-enabled workflow tracking and reporting app that drove a 22% improvement in operational efficiency.',
          'Helped lower quality defect rates: one metric from 85.6 to 27.9 basis points over two rounds of corrective action.'],
    skills: ['Operational leadership', 'KPI reporting', 'Root-cause analysis', 'AI-assisted automation'],
    projects: ['app', 'opsx'],
    photo: ['img/amazon-spheres.jpg', 'George at The Spheres, Amazon\'s Seattle headquarters'] },
  { id: 'amzn-int', co: 'Amazon', role: 'Operations Management Intern', team: '',
    when: 'Summer 2024', where: '', color: '#ffe7c7', logoVariant: 'lt',
    thread: 'Operations',
    summary: 'Process improvement on the fulfillment floor.',
    pts: ['Analyzed workflow bottlenecks and presented a redesign that cut average cycle time 31%, from 1.48 to 1.02 hours.',
          'Led cross-functional work that raised productivity 25%, improved outflow efficiency 20% and reduced operational inefficiencies 15%.',
          'Standardized workstations, the dispatch hub layout and safety labeling.'],
    skills: ['Process mapping', 'Workflow redesign', 'Standard work (5S)', 'Cross-functional collaboration'],
    projects: ['opsx'],
    photo: ['img/amazon-lobby.jpg', 'George in an Amazon office lobby with his badge and a coffee'] },
  { id: 'moe', co: 'M.O.E.', role: 'Systems Analyst Intern', team: '',
    when: 'Jan – May 2024', where: 'San Diego', color: '#efe9dc', logoVariant: 'lt',
    thread: 'Technology',
    summary: 'Business systems, data reconciliation and ERP integration.',
    pts: ['Analyzed three business processes, reconciled data with SQL and supported ERP data integration and testing.',
          'Contributed to a 20% improvement in process performance and a 12% improvement in client success.',
          'Provided technical support and configured secure VPN access, with a 95% first-time resolution rate.'],
    skills: ['SQL', 'ERP integration', 'Data reconciliation', 'User acceptance testing'],
    projects: ['pbi'],
    photo: ['img/moe-team.jpg', 'George with his SDSU project team at the M.O.E. Power BI poster presentation'] },
  { id: 'wf', co: 'Wells Fargo', role: 'Lead Teller', team: '',
    when: 'Oct 2022 – 2024', where: 'El Cajon', color: '#ffcd41', logoVariant: 'lt',
    thread: 'Banking',
    summary: 'Customer-facing banking operations in a regulated environment.',
    pts: ['Processed high-volume transactions with an error rate under 0.01%.',
          'Grew mobile banking adoption 35% by promoting digital banking tools.',
          'Used CRM data to lift cross-sell opportunities 15% while keeping a 95% customer satisfaction rate.'],
    skills: ['Banking operations', 'CRM', 'Operational accuracy'],
    projects: [] }
];

/* ---------- Commercial lending lifecycle ---------- */
window.LIFECYCLE = [
  { t: 'Origination', what: 'A business applies for a loan. Financial statements, documents and the requested terms are gathered.',
    goal: 'Capture complete, accurate information once, so nothing has to be re-requested later.',
    tech: 'Intake forms, document collection and the hand-off of application data into credit review.',
    auto: 'Checking application packages for missing documents before they reach credit review.' },
  { t: 'Credit & underwriting', what: 'Credit teams analyze the borrower\'s financials and risk, then approve, restructure or decline.',
    goal: 'Make a sound, well-documented credit decision without unnecessary delay.',
    tech: 'Spreading financials, risk rating, approval routing and an auditable decision trail.',
    auto: 'Pre-filling financial spreads and routing approvals to the right reviewer.' },
  { t: 'Booking', what: 'The approved loan is set up in the bank\'s systems: terms, rates, payment schedule and collateral.',
    goal: 'Book exactly what was approved, correctly the first time.',
    tech: 'Moving approved terms into the core loan system and checking that the booked data matches.',
    auto: 'Comparing booked terms with the approval and flagging any mismatch.' },
  { t: 'Servicing', what: 'Payments, statements, draws and changes are handled for the life of the loan.',
    goal: 'Keep the loan accurate and the borrower well served as things change.',
    tech: 'Payment processing, maintenance changes and servicing workflows that are often manual.',
    auto: 'Routing recurring maintenance requests to the right team automatically.' },
  { t: 'Covenants & exceptions', what: 'The bank tracks conditions the borrower agreed to and flags anything that falls out of line.',
    goal: 'Catch issues early and resolve them on time.',
    tech: 'Tracking due dates, collecting borrower reporting and routing exceptions to the right owner.',
    auto: 'Tracking due dates, reminding borrowers and flagging exceptions early.' }
];

/* ---------- Amazon impact ---------- */
window.IMPACT = [
  { v: 31, suf: '%', label: 'shorter cycle time', kind: 'Reduction', src: 'Internship · 2024',
    ba: [1.48, 1.02, ' hrs'],
    note: 'Average cycle time fell from 1.48 to 1.02 hours (88.8 → 61.2 minutes) after the workflow bottleneck analysis and redesign I presented.' },
  { v: 25, suf: '%', label: 'higher productivity', kind: 'Improvement', src: 'Internship · 2024',
    note: 'Productivity improvement from cross-functional process work during the internship.' },
  { v: 22, suf: '%', label: 'operational efficiency, AI workflow app', kind: 'Improvement', src: 'Business Operations Manager',
    note: 'Efficiency gain from the AI-enabled workflow tracking and reporting app I built.' },
  { v: 20, suf: '%', label: 'better outflow efficiency', kind: 'Improvement', src: 'Internship · 2024',
    note: 'Outflow efficiency improvement from the internship.' }
];
