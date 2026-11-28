/* Projects: flagships (full case studies), featured, and the academic archive.
   s: res = measured result · tgt = target/proposal · cw = academic coursework result */

/* extra graphics used by flagship case studies */
Object.assign(G, {
  // quality trend: three documented observations, no dates implied
  trend: () => {
    const pts = [85.6, 36.7, 27.9], W = 520, H = 220, pad = 44, max = 100;
    const x = i => pad + i * (W - pad * 2) / (pts.length - 1), y = v => H - 34 - (v / max) * (H - 70);
    const d = pts.map((v, i) => `${i ? 'L' : 'M'}${x(i)} ${y(v)}`).join(' ');
    const area = d + ` L${x(2)} ${H - 34} L${x(0)} ${H - 34} Z`;
    return `<figure class="gtrend"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Defect rate: 85.6, then 36.7, then 27.9 basis points">
      <defs><linearGradient id="tga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b4a" stop-opacity=".28"/><stop offset="1" stop-color="#ff6b4a" stop-opacity="0"/></linearGradient></defs>
      ${[0, 25, 50, 75, 100].map(v => `<line x1="${pad}" x2="${W - pad}" y1="${y(v)}" y2="${y(v)}" class="tg-grid"/>`).join('')}
      <path d="${area}" fill="url(#tga)"/><path d="${d}" class="tg-line"/>
      ${pts.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="6" class="tg-dot"/><text x="${x(i)}" y="${y(v) - 14}" text-anchor="middle" class="tg-val">${v}</text><text x="${x(i)}" y="${H - 12}" text-anchor="middle" class="tg-lab">${['Starting rate', 'After round 1', 'After round 2'][i]}</text>`).join('')}
    </svg><figcaption>Defect rate in basis points (lower is better). Three documented observations; −67.4% overall.</figcaption></figure>`;
  },
  // conceptual diagram for the confidential AI workflow app
  concept: () => `<figure class="gconcept"><div class="cc-row">
      <div class="cc-col"><span class="cc-h">Before</span><span class="cc-b dashed">Manual logs</span><span class="cc-b dashed">Separate spreadsheets</span><span class="cc-b dashed">One-off reports</span></div>
      <div class="cc-arrow" aria-hidden="true"></div>
      <div class="cc-col"><span class="cc-h">One app</span><span class="cc-b solid">Automated workflow tracking</span><span class="cc-b solid">Consolidated reporting</span><span class="cc-b solid">Performance monitoring</span><span class="cc-b solid ai">AI-assisted workflows</span></div>
      <div class="cc-arrow" aria-hidden="true"></div>
      <div class="cc-col"><span class="cc-h">Outcome</span><span class="cc-big">22%</span><span class="cc-s">improvement in operational efficiency</span></div>
    </div><figcaption>Conceptual diagram. No internal screens, systems or data are shown.</figcaption></figure>`
});

window.FLAGSHIPS = [
  { id: 'app', ps: 'Tracking lived in manual logs, separate spreadsheets and one-off reports.', act: 'Built an AI-enabled app that consolidated the tracking and automated the reporting.', kicker: 'Applied AI · Amazon', t: 'AI-enabled workflow tracking app', o: 'Amazon · Business Operations Manager', s: 'res',
    hook: 'Manual logs, scattered spreadsheets and one-off reports, replaced by one app.',
    metric: ['22%', 'operational efficiency improvement'],
    summary: 'Operational tracking at the sites I supported lived in manual logs, separate spreadsheets and one-off reports. I developed an AI-enabled application that consolidated that tracking, automated the reporting and surfaced where processes were slowing down.',
    problem: 'Manual operational tracking, fragmented reporting and repetitive administrative work slowed down visibility into problems on the floor.',
    objective: 'Give the operation one place to track workflows and see performance, with less manual administration.',
    role: 'I developed the application, including the business requirements analysis behind it.',
    approach: ['Gathered business requirements from the operation', 'Automated workflow tracking that had been done by hand', 'Consolidated data into one reporting view', 'Added performance monitoring to spot where processes slowed down', 'Used AI-assisted workflows to cut repetitive administrative steps'],
    results: [['22%', 'improvement in operational efficiency']],
    limits: 'This was an internal tool, so no screenshots, internal systems or data are shown. The method behind the 22% figure is not published here.',
    k: ['Python', 'SQL', 'Excel', 'AI-assisted automation', 'Requirements analysis', 'Business intelligence'],
    g: () => G.concept() },
  { id: 'opsx', ps: 'A slow dispatch workflow, inconsistent work setups between shifts and quality metrics that had slipped.', act: 'Mapped and redesigned the workflow, standardized the floor (5S) and drove corrective actions.', kicker: 'Operations · Amazon', t: 'Operational transformation in inventory and quality', o: 'Amazon · Internship and Business Operations Manager', s: 'res',
    hook: 'Root-cause analysis, workflow redesign and standard work across two roles.',
    metric: ['−67.4%', 'defect rate, 85.6 → 27.9 bps'],
    summary: 'Three connected workstreams from my time at Amazon: redesigning a slow workflow during my internship, standardizing how the floor works, and, as a full-time manager, bringing quality defect rates down.',
    problem: 'A dispatch workflow with wasted movement and bottlenecks, inconsistent work setups between shifts, and quality metrics that had deteriorated.',
    objective: 'Cut cycle time, make the work consistent shift to shift, and get defect rates back down and keep them there.',
    role: 'As an intern, I analyzed the workflow, presented the redesign and worked with frontline teams on standard work. As a Business Operations Manager in ICQA, I monitored quality KPIs, ran root-cause analysis and helped drive corrective actions.',
    approach: ['Mapped the dispatch process end to end with frontline teams', 'Found bottlenecks and redundant movement, then reassigned resources', 'Standardized workstations, the dispatch hub layout, safety labels and visual instructions (5S)', 'Monitored quality KPIs and traced defects to process inconsistencies', 'Developed corrective actions and standardized the workflow behind them'],
    results: [['31%', 'shorter average cycle time (1.48 → 1.02 hrs)', 'Measured · internship'], ['−57.1%', 'defect rate, 85.6 → 36.7 bps', 'Measured · first round'], ['−24.0%', 'defect rate, 36.7 → 27.9 bps', 'Measured · second round'], ['−18.6%', 'DEA metric, 55.8 → 45.4 bps, week over week', 'Measured']],
    limits: 'The percentages are reported results. Internal definitions of the quality metrics and site data are not shown.',
    k: ['Process mapping', 'Root-cause analysis', '5S / standard work', 'KPI reporting', 'Cross-functional leadership'],
    g: () => G.trend() + G.bars([['Average cycle time', 88.8, 61.2]], 100, 'min') +
      G.tiles([['Sort', 'Remove what isn\'t needed'], ['Set in order', 'A place for everything'], ['Shine', 'Keep it clean and ready'], ['Standardize', 'Same way, every shift'], ['Sustain', 'Make it stick']]) +
      G.img('img/amazon2.jpg', 'Presenting the cycle-time analysis at Amazon') },
  { id: 'llm', ps: 'Consumer complaints are messy free text, and routing them by hand is slow.', act: 'Designed a triage tool that suggests the product, quotes its evidence and sends uncertain cases to a person.', kicker: 'AI · Financial services', t: 'Explainable LLM triage of consumer financial complaints', o: 'Indiana University · 2026', s: 'tgt',
    hook: 'Every label tied to an exact quote, and uncertain cases sent to a person.',
    metric: ['≥ 0.80', 'macro-F1 goal vs. a TF-IDF baseline'],
    summary: 'A complaint analyst has to read each complaint and decide which product team should handle it. I designed a tool that suggests the product, writes a one- or two-sentence summary, copies the exact sentence that supports it, and flags itself whenever it isn\'t sure. The analyst always makes the final call.',
    problem: 'Consumer complaints about financial products are messy free text, and routing them by hand is slow. An AI tool is only useful here if every suggestion can be checked before it affects routing.',
    objective: 'Beat a simple, explainable baseline on product classification while keeping every output verifiable and escalating uncertain cases.',
    role: 'Problem framing, data scoping, model selection, evaluation design and the ethical risk review.',
    approach: ['Scoped five product classes using 2024 public CFPB narratives', 'Built a balanced 12,500-record extract (2,500 per product) with quality checks for blanks, duplicates and leakage', 'Designed a controlled experiment: majority-class and TF-IDF + logistic regression baselines vs. GPT-4.1 mini zero-shot and few-shot, plus an ablation that removes the evidence rule', 'Wrote a strict JSON output contract: quoted evidence must appear word for word in the complaint, or the case goes to review', 'Planned a 50-case human review with two independent raters on 20 cases'],
    results: [['≥ 0.80', 'macro-F1'], ['≥ 90%', 'summaries supported by the quote'], ['≥ 95%', 'schema-valid outputs'], ['< 5%', 'cases flagged for review']],
    limits: 'Completed through model and evaluation design. In September 2026 the CFPB API stopped returning complaint narratives, so training depends on securing a historical snapshot. All numbers above are acceptance targets, not results.',
    k: ['GPT-4.1 mini', 'TF-IDF + logistic regression', 'Python', 'JSON schema', 'Explainable AI', 'Responsible AI'],
    g: () => G.img('img/cfpb-flow.jpg', 'How a complaint moves through the tool (from my project deck)') +
      G.targets([['Macro-F1 (each class weighted equally)', 80, 'up', '≥ 0.80'], ['Summaries fully supported by the quote', 90, 'up', '≥ 90%'], ['Schema-valid outputs', 95, 'up', '≥ 95%'], ['Cases flagged for review', 5, 'down', '< 5%']]) +
      G.img('img/cfpb-design.jpg', 'Experimental design: baselines vs. GPT-4.1 mini, with a locked test set') }
];

window.FEATURED = [
  { id: 'staff', t: 'Predicting staffing needs in a fulfillment operation', o: 'Indiana University · 2026 capstone', s: 'tgt',
    d: 'A shift-level forecast of how many associates to schedule, delivered as a simple pre-shift dashboard. Model and dashboard design.',
    n: [], k: ['Regression', 'Decision trees', 'Random forest', 'MAE / RMSE', 'Dashboard design'],
    long: 'Fulfillment sites plan labor before the day\'s workload is known, so shifts end up overstaffed (wasted cost) or understaffed (bottlenecks and overtime). My capstone answers one recurring question earlier: how many associates should this shift have?',
    did: ['Framed the question and success criteria: lower headcount error and fewer same-day changes than current planning', 'Specified a shift-level dataset combining volume, backlog, scheduled labor, absences, productivity and peak-day flags', 'Compared a baseline, linear regression, a decision tree and a random forest, choosing the simplest model that meaningfully cuts error', 'Evaluated with average headcount miss, a large-miss check and understaffing rate on a time-based split', 'Designed a pre-shift dashboard showing forecast vs. scheduled headcount and an understaffing warning'],
    g: () => G.flow(['Refresh data', 'Forecast need', 'Compare to schedule', 'Manager adjusts']) + G.img('img/staffing-dashboard.jpg', 'Pre-shift dashboard design from my capstone deck (illustrative data)'),
    st: 'Capstone proposal. Dashboard numbers shown are an example view, not results.' },
  { id: 'pbi', t: 'Systems analysis and Power BI reporting design', o: 'M.O.E. · 2024', s: 'tgt',
    d: 'Designed Power BI reporting and KPIs for an engineering firm\'s project and budget tracking.', n: [['40%', 'data-error reduction goal']], k: ['Power BI', 'KPIs', 'Data flow diagrams', 'Systems analysis'],
    long: 'A systems analysis for M.O.E., a San Diego engineering company. We studied how they tracked projects and budgets, found where errors crept in and designed a reporting system to fix it.',
    did: ['Analyzed the existing project management systems', 'Drew data flow diagrams of how information moved', 'Designed Power BI dashboards for real-time reporting', 'Defined KPIs for budget accuracy and project delivery'],
    g: () => G.flow(['Current reporting', 'Error sources', 'Power BI dashboards', 'KPIs']) + G.stat('40%', 'data entry error reduction goal'),
    st: 'Proposal. The 40% figure is a target, not a measured result.' },
  { id: 'clf', t: 'Breast cancer diagnosis classifier', o: 'Indiana University', s: 'cw',
    d: 'Logistic regression vs. random forest on the Wisconsin Diagnostic dataset. Logistic regression won: 141 of 143 test cases correct.',
    n: [['98.6%', 'test accuracy'], ['0.998', 'ROC-AUC']], k: ['Python', 'pandas', 'scikit-learn', 'matplotlib'],
    long: 'A decision-support model that flags whether a tumor sample is likely benign or malignant from 30 measurements of cell nuclei. The simpler model won: logistic regression beat the random forest on this test split and is easier to explain, which matters when the users are clinicians. It\'s meant to prioritize review, never to replace a diagnosis.',
    did: ['Loaded the UCI Breast Cancer Wisconsin (Diagnostic) data: 569 samples, 30 features', 'Split 75% train / 25% test, stratified by class, with a fixed random seed', 'Trained a scaled logistic regression and a class-balanced random forest', 'Compared accuracy, precision, recall, F1, AUC and confusion matrices', 'Found the strongest signals in the "worst" texture, concave points, area and radius measurements'],
    g: () => G.rings([['98.6%', 98.6, 'test accuracy'], ['0.998', 99.8, 'ROC-AUC']]) + G.img('img/ml-results.jpg', 'Results slide: model comparison and the logistic regression confusion matrix (1 miss each way)') },
  { id: 'wh', t: 'Warehouse location optimization', o: 'Indiana University', s: 'cw',
    d: 'Placed two warehouses to minimize total shipment-weighted distance, with each customer served by its nearest warehouse.',
    n: [['≈ 1,803.68', 'optimized objective']], k: ['Python', 'SciPy', 'Nonlinear optimization', 'Excel'],
    long: 'Where should two warehouses go so the whole network ships as little distance as possible? Each demand point is served by whichever warehouse is closer, which makes the problem bumpy and nonlinear. I built it in Excel, matched it in Python, and let the optimizer search for the best pair of coordinates.',
    did: ['Weighted every demand location by its shipment volume', 'Assigned each location to its closest warehouse inside the objective', 'Matched the Python model to the Excel calculation structure', 'Solved for both warehouses\' latitude and longitude with SciPy'],
    g: () => G.map() },
  { id: 'mcprofit', t: 'Monte Carlo product profit model', o: 'Indiana University · 2026', s: 'cw',
    d: 'A product sells for $22 but its five component costs are uncertain. 100,000 simulations put expected profit at $1.28 and the chance of a loss at 23%. Run it live.',
    n: [['$1.28', 'expected profit'], ['23.29%', 'chance of a loss']], k: ['Python', 'NumPy', 'Simulation'],
    long: 'A single "average cost" hides the risk. Each of the five components has its own uncertainty (normal, exponential, uniform, triangular and a 70/30 either-or), so I simulated the full cost 100,000 times. You can run the same model live below.',
    did: ['Modeled each component with the right distribution', 'Simulated 100,000 products with a fixed seed so results are reproducible', 'Measured expected profit, the median ($1.60) and the probability of losing money', 'Plotted the profit distribution against the break-even line'],
    g: () => G.mcrun(), init: () => window.initMC() },
  { id: 'mc', t: 'Playoff bracket simulation', o: 'Indiana University', s: 'cw',
    d: 'Rated 8 teams from season results, then ran each bracket format 500 times. The #1 seed was never the favorite.',
    n: [['500', 'runs per format'], ['3', 'bracket formats']], k: ['Simulation', 'Excel', 'Probability'],
    long: 'I built team ratings from season scores (average and spread), simulated every game, and replayed the playoff 500 times under three bracket formats. Las Vegas had the best record and the #1 seed, but Orlando, with the highest rating, was the most likely champion in two of the three formats. Seeding by record and strength by rating aren\'t the same thing.',
    did: ['Turned season results into a rating and standard deviation for each team', 'Simulated each game with random outcomes based on those ratings', 'Ran 500 full playoffs for each of three bracket formats, one of which re-seeds after round 1', 'Compared championship odds across formats'],
    g: () => G.probs(), init: () => window.initProbs() },
  { id: 'port', t: 'Portfolio optimization', o: 'Indiana University · 2026', s: 'cw',
    d: 'Maximized expected return across six assets, including Bitcoin, with risk capped at 10% standard deviation. Result: 7.76% expected return.',
    n: [['7.76%', 'expected return'], ['10%', 'risk cap']], k: ['Excel Solver', 'Covariance', 'Nonlinear optimization'],
    long: 'Using yearly returns for Bitcoin, gold, corporate bonds, REITs, U.S. stocks and Treasury bonds, I built the covariance matrix and let Solver pick the weights that earn the most without breaking a 10% risk limit. Bitcoin had the highest average return but so much volatility that the optimizer gave it less than 1%.',
    did: ['Calculated expected returns, standard deviations and the covariance matrix', 'Set portfolio variance as a constraint', 'Maximized expected return with weights summing to 100%', 'Interpreted why high-return assets can get almost no weight'],
    g: () => G.donut([['Gold', 46.7], ['REITs', 38.2], ['Treasury bonds', 14.5], ['Bitcoin', 0.6]]) }
];

window.ARCHIVE = [
  { id: 'dl', c: 'AI & ML', t: 'Deep learning', o: 'Indiana University · 2026', s: 'cw',
    d: 'Built and tuned neural networks; compared them with KNN, trees, random forests, SVMs and ensembles.', k: ['Neural networks', 'Python', 'Hyperparameter tuning'],
    long: 'Graduate deep learning, where I built and trained neural networks and learned what makes them train well, and when a simpler model is the better call.',
    did: ['Built and trained neural networks', 'Tuned parameters and activation functions', 'Compared against KNN, trees, random forests, SVMs and ensembles', 'Studied overfitting, thresholds and ROC-AUC evaluation'],
    g: () => G.nn() },
  { id: 'ci', c: 'Statistics', t: 'Causal inference: coffee demand and engagement', o: 'Indiana University · 2026', s: 'cw',
    d: 'Plain regression said higher coffee prices raise sales; an instrument (fuel cost) fixed it. Quantile regression showed heavy viewers respond most to new content.',
    n: [['F ≈ 158', 'first-stage strength'], ['+46', '80th-percentile view time']], k: ['2SLS / IV', 'Quantile regression', 'Stata', 'Fixed effects'],
    long: 'Two examples of separating correlation from cause. In a coffee demand problem, plain regression gave a positive price effect (+17.7), which can\'t be a real demand curve; prices and sales move together because of demand shocks. Using fuel cost as an instrument for price fixed that, and I argued land cost should not be used because it also tracks busy locations. In a streaming dataset, quantile regression showed new content added 46 units of viewing time at the 80th percentile but only 30 at the median.',
    did: ['Explained why OLS was biased (simultaneity) and picked a valid instrument', 'Tested instrument strength: robust first-stage F ≈ 158 on 488 observations', 'Ran quantile regression on 19,593 users and compared effects across the distribution', 'Also worked with fixed effects, regression discontinuity, matching and gravity trade models'],
    g: () => G.tiles([['OLS said', 'Higher price → more coffee sold (+17.7). Wrong sign.'], ['Instrument', 'Fuel cost shifts supply, not demand'], ['Rejected', 'Land cost also tracks busy, high-demand areas'], ['Quantile result', '+46 view time at the 80th percentile vs. +30 at the median']]) },
  { id: 'cases', c: 'Optimization', t: 'Optimization case collection', o: 'Indiana University · 2026', s: 'cw',
    d: 'Excel Solver and Python models for blood supply, clinic location, cash planning, delivery routes, pricing, home building and a hot-hand test.', n: [], k: ['Excel Solver', 'Python', 'LP / NLP', 'Simulation'],
    long: 'A set of business problems, each turned into decision variables, an objective and constraints, then solved and stress-tested.',
    did: ['Formulated decision variables, objectives and constraints', 'Solved in Excel Solver and Python', 'Ran sensitivity and scenario analysis', 'Translated solutions into business recommendations'],
    g: () => G.tiles([['Blood supply', 'Allocate units before they expire (objective 13,650)'], ['Clinic & distribution center', 'Regional location model'], ['Cash requirements', 'When to withdraw cash to meet needs'], ['Delivery route', 'Sequence five stops to cut travel time'], ['City network', 'Boston, Brooklyn, New York, Philadelphia'], ['Pricing', 'Two-part tariffs and quantity discounts'], ['Building homes', 'Plan builds against time and price'], ['Hot-hand test', 'Simulating shooting streaks']]) }
];
