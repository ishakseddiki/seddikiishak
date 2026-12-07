const projects = [
  {
    "id": "refinery",
    "number": "01",
    "title": "Integrated Petroleum Refinery Simulation",
    "subtitle": "Aspen HYSYS V11 refinery model linking Basrah Medium crude preparation, CDU/VDU separation, conversion, gasoline upgrading and hydrogen production at 450.7 t/h crude throughput.",
    "category": "process",
    "filters": [
      "process"
    ],
    "tags": [
      "Aspen HYSYS V11",
      "Refinery",
      "Process Integration",
      "Crude Assay"
    ],
    "image": "assets/img/refinery-hero.webp",
    "poster": "assets/img/refinery-poster.jpg?v=20261206",
    "video": "assets/video/integrated-refinery.mp4?v=20261206",
    "featured": true,
    "metrics": [
      [
        "450.7 t/h",
        "Crude feed"
      ],
      [
        "≈108",
        "Reformate RON"
      ],
      [
        "4,095 Sm³/h",
        "Net H₂ production"
      ]
    ],
    "overview": "I developed an integrated Aspen HYSYS V11 refinery flowsheet covering crude characterization, atmospheric and vacuum distillation, hydrocracking, FCC, visbreaking, naphtha hydrotreating, catalytic reforming, light-naphtha isomerization and alkylation. Upstream products feed downstream units, allowing material flows, product quality and hydrogen integration to be examined within one refinery architecture.",
    "challenge": "Connecting refinery units requires consistent petroleum fractions, component-to-lump transitions, reaction sets and operating conditions. The main challenge was to preserve these relationships across separation and conversion sections while identifying settings that still require engineering validation.",
    "build": "I characterized Basrah Medium crude, built crude preheating and water-conditioning operations, and connected the CDU and VDU to catalytic and thermal upgrading sections. I also modelled naphtha treatment and gasoline-component production, including the reformer as an internal hydrogen source.",
    "outcome": "The documented case processes approximately 450.7 t/h of crude. Recorded section results include about 77.6 wt% hydrocracker conversion, reformate RON near 108 and net reformer hydrogen production of approximately 4,095 Sm³/h. These are simulation results for the recorded settings; refinery-wide yields remain subject to component-mapping and balance checks.",
    "methodology": [
      "Generated petroleum pseudo-components from the Basrah Medium crude assay and conditioned the feed before the CDU.",
      "Modelled atmospheric separation with side stripping, then routed atmospheric residue to deep-vacuum fractionation.",
      "Connected hydrocracking, FCC and visbreaking to represent heavy-feed conversion and residue upgrading.",
      "Added NHT, reforming, isomerization and alkylation to study naphtha treatment, gasoline components and hydrogen generation.",
      "Reviewed stream connectivity, operating conditions, product properties and refinery-transition warnings."
    ],
    "engineering": [
      "CDU: approximately 450,700 kg/h crude at 343.3 °C; recorded cuts include 67.0 t/h naphtha, 39.4 t/h kerosene, 42.8 t/h diesel, 12.9 t/h AGO and 287.2 t/h atmospheric bottoms.",
      "VDU: approximately 404.4 °C feed temperature; displayed top/bottom pressures of −0.947/−0.931 bar(g).",
      "Hydrocracker: two reactors with approximately two and three catalyst beds; bed inlets near 371 °C and selected outlets near 410 °C.",
      "FCC: approximately 20.8 t/h feed and a recorded regenerator dense-bed temperature near 745.6 °C.",
      "Reformer: WABT near 495 °C, C5+ liquid yield near 73.15 wt% and hydrogen yield near 2.36 wt%."
    ],
    "results": [
      "Hydrocracker conversion: approximately 77.6 wt%; the configured boiling-cut basis must accompany interpretation.",
      "Reformate RON: approximately 108; net reformer hydrogen: approximately 4,095 Sm³/h.",
      "NHT: simulated sulfur decreased from approximately 98.99 ppmw toward near-zero under the recorded settings.",
      "Alkylation: recorded RON/MON of approximately 87.3/85.8, with cooling required as the reactor temperature rises from about 18.5 to 30 °C.",
      "The connected flowsheet provides a basis for subsequent energy integration, hydrogen-network analysis and optimization."
    ],
    "tools": [
      "Aspen HYSYS V11",
      "Crude-assay characterization",
      "Refinery reactor models",
      "Distillation and recycle",
      "Material and energy balances"
    ],
    "future": "Complete stream and energy-balance reconciliation, petroleum-lump transitions, reaction-set checks and pressure verification before optimization. Further development can add utility and hydrogen networks, sour-stream treatment, final blending, economics and Python-based sensitivity studies.",
    "note": "Several sections converged, but petroleum-lump mapping and a two-phase calculation warning remain validation items. The displayed NHT and isomerization pressures, around 0.41–0.42 bar(g), also require verification. The hydrogen figure is reformer output, not a validated refinery-wide hydrogen surplus.",
    "videoFit": "contain"
  },
  {
    "id": "zeolite",
    "number": "02",
    "title": "AI-Driven Zeolite Synthesis Prediction",
    "subtitle": "Materials-informatics workflow predicting zeolite framework class from precursor-gel composition, hydrothermal conditions and OSDA molecular descriptors, with unsuccessful records retained as a separate class.",
    "category": "ai",
    "filters": [
      "ai",
      "materials"
    ],
    "tags": [
      "Materials Informatics",
      "XGBoost",
      "SMILES",
      "Multiclass Classification"
    ],
    "image": "assets/img/zeolite-hero.webp",
    "caseImage": "assets/img/zeolite-performance.svg",
    "caseImageAlt": "ZeoSyn model-performance comparison and top ten framework-class distribution",
    "caseImageCaption": "Model comparison and dataset context: XGBoost reached 0.76 accuracy and 0.76 weighted F1, while the class distribution shows a large failed-synthesis group and substantial framework imbalance.",
    "featured": true,
    "metrics": [
      [
        "0.76",
        "XGBoost accuracy"
      ],
      [
        "0.76",
        "Weighted F1"
      ],
      [
        "0.63",
        "RF macro recall"
      ]
    ],
    "overview": "I developed a multiclass machine-learning workflow to predict the zeolite framework associated with a hydrothermal synthesis recipe. The input space combines gel chemistry, crystallization conditions and molecular information about the organic structure-directing agent (OSDA), supporting computational prioritization of candidate experiments.",
    "challenge": "Historical synthesis records are incomplete and heterogeneous, and framework classes have unequal representation. The task was to construct a useful common feature space while retaining information from records without an assigned framework.",
    "build": "I selected informative synthesis routes, represented OSDAs using SMILES-derived descriptors, integrated composition and operating variables, applied feature selection and iterative imputation, and compared DNN, Random Forest and XGBoost classifiers.",
    "outcome": "XGBoost achieved the highest reported overall accuracy and weighted F1, both 0.76. Random Forest achieved the highest macro recall, 0.63. The comparison shows why overall classification performance and recovery of less frequent classes should be considered together.",
    "methodology": [
      "Retained experiments with usable OSDA/SMILES information or sufficiently complete synthesis conditions, including routes without an OSDA.",
      "Combined OSDA descriptors with gel ratios such as Si/Al, Na⁺/Si, OSDA/Si and H₂O/Si, plus crystallization temperature and time.",
      "Selected informative variables and used iterative imputation to complete missing predictor values.",
      "Used the reported Code1 framework as the target; records without an assigned framework were labelled Failed in the source workflow.",
      "Compared three classifiers using accuracy and macro/weighted precision, recall and F1."
    ],
    "engineering": [
      "Inputs combine chemical composition, hydrothermal conditions and OSDA molecular characteristics.",
      "Correlation heatmaps and normalized boxplots were used to inspect redundancy, variable ranges and heterogeneous distributions.",
      "Macro metrics give equal importance to each class; weighted metrics reflect the observed class distribution.",
      "The supplied report does not specify the DNN architecture, training hyperparameters or data-split protocol."
    ],
    "results": [
      "DNN: accuracy 0.61; macro precision/recall/F1 of 0.49/0.56/0.50; weighted F1 0.59.",
      "Random Forest: accuracy 0.73; macro precision/recall/F1 of 0.60/0.63/0.59; weighted F1 0.73.",
      "XGBoost: accuracy 0.76; macro precision/recall/F1 of 0.64/0.59/0.60; weighted F1 0.76."
    ],
    "tools": [
      "Python",
      "XGBoost",
      "Random Forest",
      "Deep Neural Network",
      "SMILES / molecular descriptors",
      "Iterative imputation"
    ],
    "future": "Document the split and preprocessing protocol, audit the Failed labels, and evaluate class-wise performance on independent synthesis records before extending the workflow to uncertainty-aware ranking or active learning.",
    "note": "Failed is the source dataset’s label for missing framework assignments; those labels need checking before every unassigned record is interpreted as a confirmed experimental failure. The reported scores describe the documented model comparison.",
    "video": "assets/video/zeolite-ai-synthesis.mp4",
    "poster": "assets/img/zeolite-ai-synthesis-poster.jpg"
  },
  {
    "id": "exchanger",
    "number": "03",
    "title": "3D CFD & Thermal Analysis of a Baffled Heat Exchanger",
    "subtitle": "Steady-state COMSOL study coupling k–ε turbulent flow and heat transfer in a baffled shell-and-tube exchanger, with thin-layer wall resistance and near-wall diagnostics.",
    "category": "multiphysics",
    "filters": [
      "multiphysics"
    ],
    "tags": [
      "COMSOL",
      "CFD",
      "Heat Transfer",
      "k–ε"
    ],
    "image": "assets/img/exchanger-hero.webp",
    "poster": "assets/img/exchanger-poster.jpg",
    "video": "assets/video/heat-exchanger-cfd.mp4",
    "featured": false,
    "metrics": [
      [
        "80 °C",
        "Hot-water inlet"
      ],
      [
        "5 °C",
        "Cold-air inlet"
      ],
      [
        "≈10.5 Pa",
        "Shell-side ΔP"
      ]
    ],
    "overview": "I built a three-dimensional COMSOL model to investigate flow distribution and heat transfer in a baffled shell-and-tube exchanger. The study follows the interaction between hot water, cold shell-side air and steel heat-transfer surfaces, including the influence of baffles on mixing and hydraulic resistance.",
    "challenge": "Redirecting air across the tube bundle improves contact with heat-transfer surfaces but also creates pressure losses, wakes and low-velocity regions. The model examines this thermal–hydraulic trade-off and the near-wall treatment needed to interpret the solution.",
    "build": "I defined the geometry and named domain/boundary selections, assigned water, air and AISI 4340 steel properties, and coupled Turbulent Flow k–ε with Heat Transfer in Fluids through Nonisothermal Flow. Thin Layer features represent wall thermal resistance, while local refinement and boundary-layer meshing support the stationary solution.",
    "outcome": "The displayed case shows shell-side acceleration to roughly 1.2–1.3 m/s and a pressure difference near 10.5 Pa. Temperature-coloured streamlines show air warming from 5 °C into the mid-teen °C range in parts of the flow path. These are local simulation observations, rather than a measured outlet temperature or a validated overall exchanger rating.",
    "methodology": [
      "Created the shell, tube bundle, nozzles and baffles, with explicit fluid, inlet, outlet, wall and symmetry selections.",
      "Assigned fluid properties and steel-wall thermal resistance using the Thin Layer representation.",
      "Coupled velocity and temperature fields through the Nonisothermal Flow multiphysics interface.",
      "Used free tetrahedra, local/corner refinement and boundary-layer elements; symmetry and mirrored results reduced the computational domain.",
      "Solved a stationary study and inspected velocity, pressure, temperature, wall resolution and wall lift-off."
    ],
    "engineering": [
      "Hot-water inlet: 80 °C and approximately 0.1 m/s.",
      "Shell-side air inlet: 5 °C and approximately 1 m/s; inlet temperature difference: 75 K.",
      "Thermal pathway: water convection → steel-wall resistance → air convection.",
      "The stationary model describes steady operation; start-up and shutdown are outside its scope.",
      "Wall lift-off is a turbulence wall-treatment diagnostic, not structural movement."
    ],
    "results": [
      "Local shell-side velocity: approximately 1.2–1.3 m/s in restricted passages.",
      "Displayed shell-side pressure difference: approximately 10.5 Pa.",
      "Combined temperature and streamline plots identify baffle-directed flow and progressive local air heating.",
      "The available report does not provide a completed mesh-independence study or numerical overall U/effectiveness results."
    ],
    "tools": [
      "COMSOL Multiphysics",
      "Turbulent Flow k–ε",
      "Heat Transfer in Fluids",
      "Nonisothermal Flow",
      "Thin Layer and boundary-layer meshing"
    ],
    "future": "Quantify heat duty, energy-balance closure, LMTD, overall U and effectiveness. Establish mesh independence and compare against exchanger correlations before assessing alternative baffle spacing, cuts and pumping-power penalties.",
    "note": "Thin-layer thermal resistance is used for the metallic walls; the model should not be presented as an explicitly meshed solid-wall simulation throughout. Reported temperatures and pressure differences belong to the displayed case."
  },
  {
    "id": "solubility",
    "number": "04",
    "title": "Organic Solubility Prediction with Molecular ML",
    "subtitle": "RDKit descriptor-based regression across 54,273 BigSolDB measurements, comparing four models with an 80/20 train–test split, bootstrap uncertainty and an additional holdout evaluation.",
    "category": "ai",
    "filters": [
      "ai",
      "materials"
    ],
    "tags": [
      "RDKit",
      "BigSolDB",
      "MLP",
      "Uncertainty Quantification"
    ],
    "image": "assets/img/solubility-hero.webp",
    "metrics": [
      [
        "54,273",
        "Measurements"
      ],
      [
        "0.9122",
        "MLP test R²"
      ],
      [
        "0.00458",
        "External MAE"
      ]
    ],
    "overview": "I developed a cheminformatics workflow to predict organic-compound solubility from solute structure, solvent structure and temperature. The objective was to support solvent-selection and separation studies by screening combinations computationally before exhaustive experimental measurement.",
    "challenge": "Solubility reflects interacting molecular and thermal effects. The project needed chemical representations for both molecules, consistent record cleaning and model comparison that considered unseen-data performance and prediction dispersion.",
    "build": "I converted solute and solvent SMILES into seven RDKit descriptors per molecule, added temperature, removed invalid/incomplete records and compared MLP, Random Forest, XGBoost and Gaussian Process Regression. The selected MLP was also assessed using a bootstrap ensemble and an additional experimental holdout.",
    "outcome": "The MLP provided the best test performance among the compared configurations, with R² = 0.9122 and RMSE = 0.0303. Its reported uncertainty changed from 0.0114 in training to 0.0117 in testing, while the additional holdout produced MAE = 0.00458.",
    "methodology": [
      "Used BigSolDB records: 54,273 measurements, 830 compounds and 138 solvents over 243.15–403.15 K at atmospheric pressure.",
      "Calculated molecular weight, LogP, TPSA, H-bond donors/acceptors, aromatic rings and rotatable bonds for both solute and solvent.",
      "Combined the 14 descriptors with temperature to form 15 inputs; screened invalid SMILES and incomplete descriptor rows.",
      "Inspected normalized distributions, correlations and scatter plots, then used a random 80% training / 20% testing split.",
      "Benchmarked four regressors, estimated bootstrap-ensemble dispersion and evaluated the selected model on an additional holdout."
    ],
    "engineering": [
      "The target is the experimental solubility value supplied by the dataset.",
      "The feature representation captures molecular size, polarity, hydrophobicity, hydrogen bonding and flexibility.",
      "The random observation split evaluates held-out measurements; compound- or scaffold-wise transfer is a separate validation task.",
      "Bootstrap dispersion provides an uncertainty indicator; interval calibration was not established in the supplied description."
    ],
    "results": [
      "MLP: train/test R² = 0.9230/0.9122; train/test RMSE = 0.0291/0.0303.",
      "Random Forest: test R² = 0.8925 and RMSE = 0.0335.",
      "XGBoost: test R² = 0.8581 and RMSE = 0.0385; GPR: test R² = 0.2262 and RMSE = 0.0898.",
      "MLP train/test ensemble uncertainty: 0.0114/0.0117; additional holdout MAE: 0.00458."
    ],
    "tools": [
      "Python",
      "RDKit",
      "BigSolDB",
      "MLP",
      "Random Forest",
      "XGBoost",
      "Gaussian Process Regression",
      "Bootstrap UQ"
    ],
    "future": "Specify the target scale, holdout size and chemical overlap, then add compound/scaffold-wise evaluation and calibrated prediction intervals to assess extrapolation to new chemistry.",
    "note": "The source specifies an 80/20 random split but does not establish the solubility target’s units/transformation or the chemical independence of the additional holdout. Error magnitudes should be read on the reported target scale.",
    "video": "assets/video/solubility-ai-uq.mp4",
    "poster": "assets/img/solubility-ai-uq-poster.jpg"
  },
  {
    "id": "vcm",
    "number": "05",
    "title": "VCM Production: Process Modeling & Bayesian Optimization",
    "subtitle": "Integrated Aspen HYSYS V11 flowsheet connecting direct chlorination, oxychlorination, EDC purification and cracking, with three recycle systems and a Bayesian-optimization framework for operating conditions.",
    "category": "process",
    "filters": [
      "process"
    ],
    "tags": [
      "Aspen HYSYS V11",
      "VCM",
      "Recycle",
      "Bayesian Optimization"
    ],
    "image": "assets/img/vcm-hero.webp",
    "poster": "assets/img/vcm-bo-poster.jpg",
    "video": "assets/video/vcm-bo.mp4",
    "metrics": [
      [
        "45.2 t/h",
        "VCM product"
      ],
      [
        "3",
        "Major reaction routes"
      ],
      [
        "HCl + EDC",
        "Internal recycle"
      ]
    ],
    "overview": "I developed an integrated vinyl chloride monomer (VCM) process model in Aspen HYSYS V11. The flowsheet produces ethylene dichloride (EDC) through direct chlorination and oxychlorination, purifies and cracks the EDC, then recovers VCM while returning HCl and unconverted EDC to the process.",
    "challenge": "The reaction and separation sections are coupled through material recycles. HCl generated during cracking supplies oxychlorination, while recovered EDC returns upstream; these loops must converge together with feed conditioning, purification and product recovery.",
    "build": "I modelled feed mixing, compression, heating, the three reaction routes, EDC recovery, quenching, HCl separation and VCM/EDC purification. Three recycle operations connect EDC recovery, downstream EDC return and HCl return within the same flowsheet. On top of the converged flowsheet I designed a Bayesian-optimization framework for reactor conditions, feedstock distribution and recycle strategy.",
    "outcome": "The documented converged case reports a final VCM product rate of approximately 45,170 kg/h (45.2 t/h). The model demonstrates the material links between EDC production, cracking, purification and internal reactant recovery.",
    "methodology": [
      "Direct chlorination: C₂H₄ + Cl₂ → C₂H₄Cl₂.",
      "Oxychlorination: C₂H₄ + 2 HCl + ½ O₂ → C₂H₄Cl₂ + H₂O.",
      "Combined and purified the EDC-containing reaction streams before cracking.",
      "EDC cracking: C₂H₄Cl₂ → C₂H₃Cl + HCl, followed by cooling/quenching.",
      "Separated HCl in COLUMN1 and VCM from heavier EDC-containing material in COLUMN2.",
      "Converged RCY-1 (EDC recovery), RCY-2 (downstream EDC recycle) and RCY-3 (HCl return).",
      "Framed reactor temperature, ethylene split and recycle settings as decision variables for a Bayesian-optimization loop targeting VCM yield and raw-material utilization."
    ],
    "engineering": [
      "A principal ethylene stream is approximately 832 kmol/h (23,340 kg/h), 25 °C and 152 kPa.",
      "Direct-chlorination Reactor 1 is shown near 60 °C.",
      "The documented Reactor 2 volume is approximately 1,053 m³; Reactor 3 volume is approximately 23.43 m³.",
      "The model includes ethylene, chlorine, EDC, HCl, oxygen, water, VCM and nitrogen.",
      "Recovered HCl is reused as an oxychlorination reactant; recovered EDC is returned rather than discarded."
    ],
    "results": [
      "Recorded VCM product rate: approximately 45.2 t/h.",
      "Three major reaction routes and three recycle operations are represented in one integrated simulation.",
      "The flowsheet provides a platform for studying feed utilization, separation loads and utility requirements."
    ],
    "tools": [
      "Aspen HYSYS V11",
      "Reaction sets",
      "Distillation & separation",
      "Recycle convergence",
      "Heat exchange / compression",
      "Bayesian optimization"
    ],
    "future": "Connect the optimization loop to the HYSYS case, then extend with utility integration, by-product treatment, equipment sizing, control studies and economics.",
    "note": "The production rate and equipment values describe the supplied simulation case. The demo video’s optimization dashboards use an illustrative surrogate and are labelled “not project results”; no optimized production gain is claimed."
  },
  {
    "id": "corrosion",
    "number": "06",
    "title": "CO₂ Corrosion Inhibition & Bayesian Optimization",
    "subtitle": "COMSOL 6.3 electrochemical model of CO₂ corrosion in carbon-steel pipelines, extended with TOFA-DETA imidazoline inhibitor adsorption–desorption and a Bayesian-optimization method for inhibitor dosing.",
    "category": "multiphysics",
    "filters": [
      "multiphysics"
    ],
    "tags": [
      "COMSOL 6.3",
      "Electrochemistry",
      "Corrosion Inhibition",
      "Bayesian Optimization"
    ],
    "image": "assets/img/corrosion-hero.webp",
    "poster": "assets/img/co2-corrosion-bo-poster.jpg",
    "video": "assets/video/co2-corrosion-bo.mp4",
    "metrics": [
      [
        "0.01–3 bar",
        "CO₂ sweep"
      ],
      [
        "20–80 °C",
        "Temperature sweep"
      ],
      [
        "≈2.6–2.7 mm/y",
        "CR at 3 bar, 80 °C"
      ]
    ],
    "overview": "I developed a COMSOL Multiphysics framework to study CO₂-induced corrosion of carbon-steel pipelines and its inhibition. The base model couples dissolved-species transport, carbonic-acid chemistry and electrode kinetics; the extension adds dynamic adsorption–desorption of a TOFA-DETA imidazoline inhibitor and a Bayesian-optimization method to search for efficient dosing strategies.",
    "challenge": "Steel-surface conditions differ from the bulk solution, and inhibitor protection depends on concentration, diffusion and surface coverage at the same time. The study needed to resolve those gradients, link corrosion current to material loss, and search inhibitor doses efficiently instead of by trial and error.",
    "build": "I used COMSOL 6.3’s Tertiary Current Distribution (Nernst–Planck) interface with bulk concentrations imposed across a 50 µm diffusion layer and electrode kinetics at the steel boundary. Stationary sweeps covered eight CO₂ pressures and three temperatures. I then added inhibitor adsorption–desorption and surface coverage, ran parametric and sensitivity studies with numerical verification, and designed a Bayesian-optimization loop for dosing.",
    "outcome": "Without inhibitor, at approximately 3 bar CO₂ the simulated corrosion rate rises from about 0.5 mm/year at 20 °C to 1.3 mm/year at 50 °C and 2.6–2.7 mm/year at 80 °C. The inhibition model and the Bayesian-optimization method target lower corrosion rate, lower chemical consumption and higher pipeline reliability; optimized dosing values are not yet reported.",
    "methodology": [
      "Defined a 50 µm electrolyte layer between the steel surface and the bulk solution.",
      "Represented CO₂ dissolution, carbonic-acid chemistry and water dissociation with CO₂(aq), H₂CO₃, HCO₃⁻, H⁺, OH⁻ and Fe²⁺.",
      "Coupled diffusion and ionic migration with electrolyte potential and concentration-dependent electrode kinetics.",
      "Applied Fe → Fe²⁺ + 2 e⁻ and cathodic hydrogen reduction at the steel boundary.",
      "Converted corrosion current to penetration rate using Faraday’s law and compared stationary pressure/temperature cases.",
      "Added dynamic adsorption–desorption of the TOFA-DETA imidazoline inhibitor and its surface coverage on the steel.",
      "Ran parametric studies, sensitivity analyses and numerical verification on inhibitor concentration, molecular diffusion, coverage and kinetics.",
      "Designed a Bayesian-optimization loop (Gaussian-process surrogate) to search inhibitor dosing with few model evaluations."
    ],
    "engineering": [
      "CO₂ pressure sweep: 0.01, 0.1, 0.5, 1.0, 1.5, 2.0, 2.5 and 3.0 bar.",
      "Temperature sweep: 293.15, 323.15 and 353.15 K (20, 50 and 80 °C).",
      "Rate conversion uses two electrons per dissolved Fe atom, steel density near 7,850 kg/m³ and iron molar mass of 55.845 g/mol.",
      "Outputs include corrosion rate, species profiles, surface/bulk pH, electrolyte potential and electrochemical response."
    ],
    "results": [
      "At 3 bar CO₂: approximately 0.5 mm/year at 20 °C, 1.3 mm/year at 50 °C and 2.6–2.7 mm/year at 80 °C.",
      "Predicted rate increases with pressure and temperature across the reported cases.",
      "Local reaction and transport gradients distinguish surface chemistry from the bulk electrolyte."
    ],
    "tools": [
      "COMSOL Multiphysics 6.3",
      "Tertiary Current Distribution, Nernst–Planck",
      "Stationary study",
      "Parametric sweep",
      "Faraday-law rate conversion",
      "Adsorption–desorption modelling",
      "Bayesian optimization"
    ],
    "future": "Calibrate the inhibition parameters against measured coverage and corrosion data, run the optimization campaign on the validated model, and extend to flow-dependent mass transfer, scale precipitation and salinity.",
    "note": "Corrosion-rate values belong to the stationary 1D diffusion-layer model without inhibitor. The Bayesian-optimization framework is under development; the demo video uses a synthetic test objective and labels it as such. No validated inhibitor-dosing optimum is claimed."
  },
  {
    "id": "oil",
    "number": "07",
    "title": "Oil Degradation & Condition Monitoring",
    "subtitle": "Multi-sensor MLP regression estimating an Oil Degradation Index from condition-monitoring measurements, with data-quality analysis, target-leakage screening and an uncertainty indicator.",
    "category": "ai",
    "filters": [
      "ai"
    ],
    "tags": [
      "MLP",
      "Predictive Maintenance",
      "Sensor Data",
      "Uncertainty"
    ],
    "image": "assets/img/oil-hero.webp",
    "metrics": [
      [
        "258,646",
        "Observations"
      ],
      [
        "0.940",
        "Test R²"
      ],
      [
        "0.85",
        "Test RMSE"
      ]
    ],
    "overview": "I developed a supervised regression workflow to estimate lubricant degradation from heterogeneous sensor measurements. The study combines rheological, physicochemical, contamination and operating-condition indicators into an Oil Degradation Index prediction.",
    "challenge": "Oil condition depends on interacting variables, while industrial sensor records contain missing and extreme values. A further concern is target integrity: some recorded oil-health parameters are involved in calculating the degradation index itself.",
    "build": "I structured approximately 258,646 observations with 19 recorded variables, audited missingness and extreme readings, organized predictors by engineering meaning and developed an MLP regression model. The workflow also examined leakage risks associated with oh_parama, oh_paramb and oh_paramc and reported a prediction-uncertainty indicator.",
    "outcome": "The documented model achieved train/test R² of approximately 0.955/0.940 and RMSE of 0.77/0.85, with reported mean uncertainty near 0.658. These values describe performance under the supplied evaluation procedure; time-based or independent-machine testing remains a further validation step.",
    "methodology": [
      "Consolidated humidity, oil flow, temperature, cleanliness, particle counts, viscosity, density, dielectric response and oil-health measurements.",
      "Audited missing data, inconsistent records, extreme readings and numerical scales.",
      "Identified oh_parama, oh_paramb and oh_paramc as potential leakage sources because of their involvement in the target calculation.",
      "Organized predictors into moisture/operating conditions, contamination, rheology, physicochemical properties and thermal context.",
      "Prepared the numerical inputs, fitted an MLP, compared training and held-out test errors and retained the reported uncertainty indicator."
    ],
    "engineering": [
      "Dataset: approximately 258,646 observations and 19 recorded variables, including the oh_od degradation target.",
      "Missingness: approximately 23% for oil flow, 5% for viscosity/density/dielectric measurements and 1% for oil-health temperature.",
      "An independent-sensor formulation is preferred to avoid reconstructing the target from its own calculation parameters.",
      "The report does not specify the final predictor list, exact imputation/scaling procedures, MLP architecture or uncertainty-estimation method."
    ],
    "results": [
      "Training: R² ≈ 0.955 and RMSE ≈ 0.77.",
      "Testing: R² ≈ 0.940 and RMSE ≈ 0.85.",
      "Reported mean prediction uncertainty: approximately 0.658.",
      "The limited train–test gap supports consistency under the documented split, without establishing transfer to future machines or oil batches."
    ],
    "tools": [
      "Python",
      "MLP regression",
      "Industrial condition-monitoring data",
      "Data-quality analysis",
      "Uncertainty assessment"
    ],
    "future": "Confirm the final predictors and preprocessing from the implementation, then add chronological splits, independent machine/oil-batch evaluation, uncertainty calibration and drift monitoring.",
    "note": "The source identifies leakage-prone parameters but does not confirm their exclusion from the scored model. The reported uncertainty is an indicator; its statistical construction and calibration are not documented.",
    "video": "assets/video/oil-degradation-ai.mp4",
    "poster": "assets/img/oil-degradation-ai-poster.jpg"
  },
  {
    "id": "distillation",
    "number": "08",
    "title": "Distillation Vapour-Pressure Prediction Platform",
    "subtitle": "Python/Streamlit application deploying a 17-input ONNX linear regressor, with a column schematic, temperature profiles and interactive vapour-pressure estimates.",
    "category": "ai",
    "filters": [
      "ai",
      "process"
    ],
    "tags": [
      "Python",
      "Streamlit",
      "ONNX",
      "Distillation"
    ],
    "image": "assets/img/distillation-poster.jpg",
    "poster": "assets/img/distillation-poster.jpg",
    "video": "assets/video/distillation-ml.mp4",
    "metrics": [
      [
        "253",
        "Observations"
      ],
      [
        "17",
        "Process inputs"
      ],
      [
        "≈0.95",
        "R² on available dataset"
      ]
    ],
    "overview": "I developed a data-driven application that predicts the VapourPressure target from a distillation-column operating dataset. The interface places the estimate alongside a visual column representation and temperature-profile comparison.",
    "challenge": "Temperature, flow, pressure-related and controller measurements vary together and are often correlated. The task was to learn their combined statistical relationship with the target and package the fitted model into an accessible engineering interface.",
    "build": "I analysed 253 observations with 17 process inputs, fitted a linear regression model and exported it to ONNX. A Streamlit application passes edited operating values to the saved model and displays the prediction, current/reference temperature profiles and a temperature-spread diagnostic.",
    "outcome": "The exported model reports approximately R² = 0.95, MAE = 1.05 and RMSE = 1.53 over the available dataset. Demonstrated input changes produced predictions near 58.10 and 48.33, showing the interactive inference workflow.",
    "methodology": [
      "Inspected variable ranges, descriptive statistics, input correlations and relationships with VapourPressure.",
      "Modelled the target using all 17 numerical process inputs in the required ONNX input order.",
      "Exported the fitted linear regressor with 17 coefficients, one intercept and one output.",
      "Integrated saved-model inference into Streamlit and linked the numerical result to the column schematic.",
      "Displayed current/reference temperature profiles and a separate temperature-spread indicator."
    ],
    "engineering": [
      "Inputs: Temp1, FlowC1, Temp2, TempC1, Temp3, TempC3, Temp4, PressureC1, OC1, Temp7, Temp8, TempC9, FlowC2, Temp10, FlowC4, Temp11 and Temp12.",
      "Dataset: 253 observations; prediction target: VapourPressure.",
      "Strong input correlations limit interpretation of individual coefficients as independent physical effects.",
      "The estimator learns dataset relationships; it does not implement an Antoine, Raoult or equation-of-state calculation."
    ],
    "results": [
      "Available-dataset performance: R² ≈ 0.95, MAE ≈ 1.05 and RMSE ≈ 1.53.",
      "Saved ONNX inference avoids retraining when the application starts.",
      "The demonstration connects operating-input changes to immediate numerical and visual feedback."
    ],
    "tools": [
      "Python",
      "Streamlit",
      "ONNX",
      "Linear Regression",
      "Interactive visualization"
    ],
    "future": "Establish a separate test or chronological dataset, document target units and input limits, and compare predictions against thermodynamic calculations before operational use.",
    "note": "The supplied description does not establish an independent test dataset. The reported scores therefore describe available-dataset fit, and the prediction examples are retained without an assumed pressure unit."
  },
  {
    "id": "hda",
    "number": "09",
    "title": "Toluene Hydrodealkylation in a Membrane Reactor",
    "subtitle": "Non-isothermal COMSOL plug-flow comparison of inlet-only and membrane-assisted hydrogen delivery, coupling SRK thermodynamics, reaction kinetics and species/energy balances.",
    "category": "multiphysics",
    "filters": [
      "multiphysics",
      "process"
    ],
    "tags": [
      "COMSOL",
      "Hydrodealkylation",
      "Reaction Engineering",
      "Membrane Reactor"
    ],
    "image": "assets/img/hda-poster.jpg",
    "poster": "assets/img/hda-poster.jpg",
    "video": "assets/video/hda-membrane-reactor.mp4",
    "metrics": [
      [
        "1200 K",
        "Reference inlet T"
      ],
      [
        "2 atm",
        "Reactor pressure"
      ],
      [
        "50.66 kPa",
        "Membrane Δp"
      ]
    ],
    "overview": "I modelled the hydrodealkylation of toluene to benzene and compared a conventional tubular reactor with a hydrogen-permeable membrane reactor. The study examines how distributed hydrogen addition changes species and temperature profiles while accounting for a competing reversible biphenyl pathway.",
    "challenge": "Toluene conversion alone does not describe reactor performance: benzene can be consumed through biphenyl formation, and extra membrane hydrogen changes both reactant distribution and total hydrogen supply. The comparison must account for conversion, selectivity and hydrogen utilization together.",
    "build": "I used COMSOL’s Reaction Engineering interface for a gas-phase, non-isothermal PFR containing toluene, hydrogen, benzene, methane and biphenyl. SRK mixture properties, Arrhenius kinetics, a pressure-driven hydrogen source and the energy balance are solved along reactor volume.",
    "outcome": "The model generates species, reaction-rate and temperature profiles for the two feeding configurations and defines conversion, benzene yield/selectivity and hydrogen-use indicators. It provides a framework for evaluating distributed feeding; the supplied description does not report a numerical improvement in yield or conversion.",
    "methodology": [
      "Primary reaction: C₇H₈ + H₂ → C₆H₆ + CH₄.",
      "Secondary reaction: 2 C₆H₆ ⇌ C₁₂H₁₀ + H₂.",
      "Used reactor volume as the independent coordinate for species-flow and non-isothermal energy balances.",
      "Coupled SRK thermodynamic properties to temperature-dependent kinetics and reaction enthalpies.",
      "Compared zero wall addition with a distributed hydrogen source dependent on membrane area, pressure difference and shell-side concentration.",
      "Included hydrogen-carried enthalpy and tracked total inlet-plus-membrane hydrogen supply for a fair comparison."
    ],
    "engineering": [
      "Reference inlet temperature: 1,200 K; reactor pressure: 2 atm; shell-side hydrogen pressure: 2.5 atm.",
      "Inlet toluene and hydrogen flows: 10 mol/s each; inlet H₂/toluene ratio: 1.",
      "Membrane driving pressure: 0.5 atm, approximately 50.66 kPa.",
      "Primary kinetics: first order in toluene and half order in normalized hydrogen concentration; activation energy: 228.2 kJ/mol.",
      "Outputs are plotted against reactor volume (m³), with concentration in mol/m³ and temperature in K."
    ],
    "results": [
      "Direct comparison of inlet-only and distributed hydrogen delivery within one reaction/thermodynamic framework.",
      "Profiles track toluene consumption, benzene and methane formation, biphenyl behaviour and thermal evolution.",
      "Total hydrogen accounting separates a distribution effect from the effect of adding more reactant."
    ],
    "tools": [
      "COMSOL Multiphysics",
      "Reaction Engineering",
      "Soave–Redlich–Kwong EOS",
      "Non-isothermal PFR",
      "Membrane source and energy balances"
    ],
    "future": "Quantify performance under equal total hydrogen input, study membrane/operating sensitivities and extend to radial transport or shell-side hydrodynamics where needed.",
    "note": "This is a reaction-engineering PFR model. It does not resolve membrane pores, radial velocity fields or full 2D/3D shell-side transport.",
    "videoFit": "contain"
  },
  {
    "id": "methane-co2-carbon",
    "number": "10",
    "title": "Catalytic Methane–CO₂ Conversion to Syngas & Carbon",
    "subtitle": "COMSOL multiphysics reactor evaluator coupling dry reforming, carbon-forming pathways, transport and catalyst-bed changes for automated catalyst and operating-condition screening.",
    "category": "multiphysics",
    "filters": [
      "multiphysics",
      "process",
      "materials"
    ],
    "tags": [
      "COMSOL",
      "Dry Reforming",
      "Syngas",
      "Carbon Materials",
      "DOE & Bayesian Optimization"
    ],
    "image": "assets/img/methane-co2-reactor.png",
    "metrics": [
      [
        "CH₄ + CO₂",
        "Reaction feed"
      ],
      [
        "Syngas + C",
        "Target products"
      ],
      [
        "COMSOL",
        "Reactor evaluator"
      ]
    ],
    "overview": "I developed a COMSOL reactor model to investigate methane–CO₂ conversion into syngas while tracking solid-carbon formation. The project combines catalytic reaction engineering with a computational evaluation workflow for comparing catalyst formulations and operating conditions.",
    "challenge": "Gas conversion, H₂/CO ratio, carbon formation and catalyst stability create competing objectives. Carbon accumulation can alter bed porosity, permeability and transport, so catalyst screening needs to consider both reaction performance and evolving bed behaviour.",
    "build": "I coupled reaction kinetics, heat and mass transfer, fluid flow and porous-media behaviour. Catalyst-dependent inputs and operating conditions can be supplied to the evaluator, which returns conversion, production, carbon-yield and deactivation indicators for comparison.",
    "outcome": "The work provides an automated simulation-evaluation framework for studying syngas/carbon trade-offs and catalyst behaviour. The supplied description establishes the model architecture and screening capability without reporting numerical conversion gains, an optimum catalyst or experimentally verified carbon structure.",
    "methodology": [
      "Dry reforming: CH₄ + CO₂ ⇌ 2 CO + 2 H₂.",
      "Carbon-forming routes include CH₄ → C(s) + 2 H₂ and 2 CO ⇌ C(s) + CO₂.",
      "Coupled reaction, fluid/porous-media transport and thermal behaviour in the reactor.",
      "Represented carbon-accumulation effects on catalyst-bed porosity, permeability and transport.",
      "Structured automated candidate inputs and output extraction for repeatable catalyst/process evaluation.",
      "Coupled the evaluator with Design of Experiments and Bayesian optimization to search operating windows and catalyst formulations."
    ],
    "engineering": [
      "Candidate inputs include catalyst composition/support, kinetics, temperature, pressure, inlet composition, gas velocity, porosity and permeability.",
      "Outputs include CH₄/CO₂ conversion, H₂/CO production and ratio, carbon yield, reaction rate and deactivation indicators.",
      "The evaluator is intended to support DOE, ML, Bayesian optimization and multi-objective optimization.",
      "Solid-carbon formation is an R&D objective alongside syngas production; graphene-like structure remains a characterization question."
    ],
    "results": [
      "Established a common evaluator for comparing catalyst and operating-condition candidates.",
      "Linked carbon formation to catalyst-bed changes rather than treating deposition as a standalone output.",
      "Defined objectives balancing conversion, syngas ratio, useful carbon production and catalyst stability."
    ],
    "tools": [
      "COMSOL Multiphysics",
      "Catalytic reaction kinetics",
      "Heat and mass transport",
      "Porous-media flow",
      "Automated simulation evaluation",
      "DOE",
      "Bayesian optimization"
    ],
    "future": "Run documented screening/optimization campaigns and validate conversion, H₂/CO ratio, carbon yield and deactivation against experiments, including characterization of the recovered carbon.",
    "note": "The model tracks carbon formation. A graphene/graphitic product claim requires carbon-structure evidence; no quantified experimental yield or completed optimization result is given in the supplied description."
  },
  {
    "id": "co2-battery",
    "number": "11",
    "title": "CO₂ Battery & Packed-Bed Thermal Energy Storage",
    "subtitle": "10 MW / 60 MWh CO₂ storage study integrating Aspen Plus cycle simulation, COMSOL transient packed-bed TES, PIPESIM/OLGA flow analysis and Plant 3D engineering.",
    "category": "process",
    "filters": [
      "process",
      "multiphysics"
    ],
    "tags": [
      "Aspen Plus",
      "COMSOL",
      "PIPESIM / OLGA",
      "Plant 3D",
      "Energy Storage"
    ],
    "image": "assets/img/co2-battery-plant.webp",
    "featured": true,
    "metrics": [
      [
        "10 MW / 60 MWh",
        "Target system"
      ],
      [
        "≈69.3%",
        "Optimized RTE"
      ],
      [
        "~6 h",
        "Storage duration"
      ]
    ],
    "overview": "I developed an engineering model of a CO₂ Battery targeting 10 MW output and 60 MWh storage, or approximately six hours. The workflow follows compression, heat recovery, liquefaction, storage, liquid pumping, reheating and turbine expansion, then extends to thermal storage, piping and plant arrangement.",
    "challenge": "The cycle combines large pressure/density changes, phase transitions and recovered compression heat. Thermodynamic performance therefore needs to be considered alongside TES utilization, hydraulic losses, transient operation and equipment connectivity.",
    "build": "I modelled charge/discharge cycles in Aspen Plus, a transient CO₂/solid packed-bed TES in COMSOL, steady hydraulics in PIPESIM and transient flow scenarios in OLGA. I also developed PFD/P&ID content and a preliminary equipment/piping layout in AutoCAD Plant 3D.",
    "outcome": "The optimized simulation case reports approximately 69.3% round-trip efficiency, within the investigated 65–70% target range. The turbine train was configured for approximately 10 MW combined electrical output. The result is a simulation/design workflow; detailed equipment and operating validation remain subsequent tasks.",
    "methodology": [
      "Charge: gas storage → multi-stage compression → intercooling/heat recovery → TES → condensation → liquid CO₂ storage.",
      "Discharge: liquid storage → high-pressure pumping → heating/evaporation with recovered heat → turbine generation → gas storage.",
      "Calculated compressor/pump power, heat-exchanger duties, turbine output and CO₂ temperature, pressure, enthalpy and vapour fraction.",
      "Resolved packed-bed temperature profiles and thermal-front propagation over charge/discharge cycles.",
      "Extended the process through steady/transient hydraulics, instrumentation concepts and preliminary layout."
    ],
    "engineering": [
      "Charging/discharging flows: approximately 200,000/170,000 kg/h CO₂.",
      "High-pressure conditions: approximately 85–110 bar; discharge liquid pump outlet near 110 bar.",
      "TES hot-side temperature: approximately 180 °C.",
      "Source RTE definition: electrical energy recovered divided by electrical energy consumed during charging.",
      "P&ID concepts include PT/TT/FT/LT measurements and pressure/flow/temperature control valves."
    ],
    "results": [
      "Reported optimized-case RTE: approximately 69.3%.",
      "Design target: 10 MW / 60 MWh, corresponding to approximately six hours.",
      "Compression heat is stored for reuse in reheating the discharge CO₂ stream.",
      "The workflow connects cycle thermodynamics, transient TES, transport analysis and preliminary plant engineering."
    ],
    "tools": [
      "Aspen Plus",
      "COMSOL Multiphysics",
      "PIPESIM",
      "OLGA",
      "AutoCAD Plant 3D",
      "PFD / P&ID"
    ],
    "future": "Develop detailed equipment sizing, renewable integration, control design, HAZOP/HAZID and techno-economics/LCOS. Document cycle durations, storage inventory and electrical/auxiliary boundaries alongside any further RTE comparison.",
    "note": "The 10 MW / 60 MWh rating is a design target and 69.3% is a simulation-case result. The supplied description does not fully specify auxiliary-load accounting or provide an independently verified plant efficiency.",
    "video": "assets/video/co2-battery-tes.mp4",
    "poster": "assets/img/co2-battery-tes-poster.jpg"
  },
  {
    "id": "solarinc",
    "number": "12",
    "title": "Solarinc — AI-Powered Solar Digital Twin",
    "subtitle": "Solar digital-twin and monitoring concept combining IoT measurements, machine learning, visual inspection and smart-tracker analytics for photovoltaic asset management.",
    "category": "ai",
    "filters": [
      "ai",
      "multiphysics"
    ],
    "tags": [
      "Solar Digital Twin",
      "AI / ML",
      "IoT",
      "Computer Vision",
      "Predictive Analytics"
    ],
    "image": "assets/img/solarinc-hero.png",
    "poster": "assets/img/solarinc-hero.png",
    "video": "assets/video/solarinc-demo.mp4",
    "videoFit": "contain",
    "featured": false,
    "metrics": [
      [
        "AI + IoT",
        "Integrated intelligence"
      ],
      [
        "Digital Twin",
        "PV system model"
      ],
      [
        "Predictive",
        "Asset management"
      ]
    ],
    "overview": "I developed Solarinc as a solar-asset monitoring and digital-twin concept that combines environmental, electrical and operational information. Its objective is to compare expected and observed photovoltaic behaviour and turn performance deviations into useful maintenance and operating decisions.",
    "challenge": "Irradiance, module temperature, dust, weather, degradation and tracker position can affect production together. The platform needs to connect a detected deviation with its location, severity, likely energy impact and a practical next action.",
    "build": "I structured the platform around IoT telemetry, a digital representation of the PV system, performance forecasting, anomaly/degradation analysis, visual-inspection inputs and smart-tracker evaluation. The workflow links monitoring with prediction and engineering interpretation.",
    "outcome": "Solarinc defines an integrated route from asset data to fault/loss assessment and maintenance support. The supplied material describes the platform and its intended capabilities; quantified forecasting accuracy, recoverable energy and operating savings are not reported.",
    "methodology": [
      "Collect irradiance, ambient/module temperature, weather, orientation/tracker angles, electrical output and historical records.",
      "Compare measurements with expected digital-twin behaviour to identify deviations.",
      "Use ML workflows for yield forecasting, performance prediction, anomaly detection and degradation analysis.",
      "Complement telemetry with images and visual-inspection information.",
      "Relate detected issues to location, severity, estimated loss and recommended action; evaluate tracker-position inefficiency."
    ],
    "engineering": [
      "Target conditions include soiling, overheating, abnormal production, degradation, tracking errors and equipment anomalies.",
      "Intended users include solar operators, engineers, maintenance teams and energy managers.",
      "The concept addresses hot and arid environments where heat, dust and variable weather affect performance.",
      "Predictive monitoring and tracker analysis depend on representative operational records and validation."
    ],
    "results": [
      "Defined a common workflow for monitoring, forecasting, anomaly analysis and digital-twin interpretation.",
      "Connected asset-level deviations with proposed loss assessment and maintenance decisions.",
      "Established a development path toward predictive solar-asset management and smart tracking."
    ],
    "tools": [
      "Artificial Intelligence / Machine Learning",
      "Digital Twins",
      "IoT telemetry",
      "Computer Vision",
      "Predictive Analytics",
      "Smart Solar Tracking",
      "3D visualization"
    ],
    "future": "Connect longer-term field records, validate forecasts and labelled fault events, and quantify energy recovery, maintenance benefit and tracker performance under representative conditions.",
    "note": "The supplied description presents the platform architecture and intended functions. Production-scale performance and quantified savings require field validation.",
    "links": [
      {
        "label": "Visit the Solarinc YouTube channel",
        "url": "https://www.youtube.com/channel/UCumgfVBYbT2C--e2d4pnZiA"
      }
    ]
  },
  {
    "id": "h2-mobo",
    "number": "13",
    "title": "Methane Decomposition for H₂: Multiphysics & Multi-Objective BO",
    "subtitle": "COMSOL fixed-bed reactor model of catalytic methane decomposition over Ni/Al₂O₃, coupled with Python/BoTorch multi-objective Bayesian optimization of temperature and bed porosity.",
    "category": "multiphysics",
    "filters": [
      "multiphysics",
      "ai",
      "process"
    ],
    "tags": [
      "COMSOL",
      "BoTorch",
      "Multi-Objective BO",
      "Hydrogen",
      "Pareto Front"
    ],
    "image": "assets/img/h2-methane-decomposition-poster.jpg",
    "poster": "assets/img/h2-methane-decomposition-poster.jpg",
    "video": "assets/video/h2-methane-decomposition.mp4",
    "metrics": [
      [
        "Ni/Al₂O₃",
        "Catalyst"
      ],
      [
        "500–1000 K",
        "Temperature space"
      ],
      [
        "8 + 5×3",
        "Sobol + BO runs"
      ]
    ],
    "overview": "I developed an AI-driven framework that couples a COMSOL Multiphysics reactor model with multi-objective Bayesian optimization for catalytic methane decomposition (CH₄ → C + 2 H₂) over Ni/Al₂O₃. The aim is turquoise hydrogen production with better reactor performance and longer catalyst life.",
    "challenge": "Methane decomposition produces hydrogen and solid carbon at the same time. Carbon deposits block pores, change flow and deactivate the catalyst, so higher H₂ productivity and lower carbon accumulation pull in opposite directions. Each high-fidelity simulation is also expensive.",
    "build": "I built a fixed-bed reactor model coupling reaction kinetics, heat and mass transfer, porous-media flow, carbon deposition and dynamic catalyst deactivation. Python (MPh/LiveLink) drives COMSOL, and BoTorch fits Gaussian-process surrogates to optimize operating temperature and initial bed porosity with Pareto-front analysis.",
    "outcome": "The workflow defines a two-objective search, maximum H₂ productivity against minimum carbon accumulation, over a 500–1000 K × 0.30–0.60 porosity design space, starting from 8 Sobol simulations followed by batches of three. It targets better reactor performance and catalyst lifetime; optimized operating points are not reported here.",
    "methodology": [
      "Reaction: CH₄ → C(s) + 2 H₂ on Ni/Al₂O₃, with carbon growing on the catalyst and deactivating it over time on stream.",
      "Coupled kinetics, heat transfer, species transport, Brinkman porous-media flow and carbon deposition in a 2D axisymmetric reactor domain.",
      "Linked COMSOL to Python through MPh/LiveLink so each design point runs automatically.",
      "Started with an 8-point Sobol design, then ran batch (q = 3) multi-objective Bayesian optimization in BoTorch.",
      "Tracked Gaussian-process posterior maps, the Pareto front and hypervolume convergence."
    ],
    "engineering": [
      "Decision variables: operating temperature (500–1000 K) and initial catalyst-bed porosity ε₀ (0.30–0.60).",
      "Objectives: maximize H₂ productivity; minimize carbon accumulation.",
      "Fields resolved: temperature, H₂ mole fraction, carbon deposit, porous-media velocity and catalyst activity.",
      "Constraint context: pore blockage and activity loss link catalyst lifetime to both objectives."
    ],
    "results": [
      "Established an automated COMSOL ↔ Python ↔ BoTorch loop for multi-objective reactor optimization.",
      "Defined the design space, objectives and evaluation budget for Pareto-front search.",
      "Provides a route to H₂/carbon trade-off maps with far fewer simulations than a full grid."
    ],
    "tools": [
      "COMSOL Multiphysics",
      "Python",
      "BoTorch",
      "Gaussian-process surrogates",
      "Multi-objective Bayesian optimization",
      "Pareto-front analysis"
    ],
    "future": "Run the full optimization campaign, report Pareto-optimal operating points, and validate kinetics and deactivation against experimental time-on-stream data.",
    "note": "The objectives in the demo video are labelled as objectives, not results. No optimized hydrogen yield or carbon value is claimed until the campaign is completed and checked."
  },
  {
    "id": "hydrocracking",
    "number": "14",
    "title": "Hydrocracking Process Modeling & AI Optimization",
    "subtitle": "Aspen HYSYS hydrocracking workflow covering feed preparation, reaction, separation, hydrogen circulation and product recovery, linked to active learning and multi-objective Bayesian optimization.",
    "category": "process",
    "filters": [
      "process",
      "ai"
    ],
    "tags": [
      "Aspen HYSYS",
      "Hydrocracking",
      "Active Learning",
      "Multi-Objective BO"
    ],
    "image": "assets/img/hydrocracking-flow.svg",
    "caseImageAlt": "Hydrocracking flow scheme",
    "metrics": [
      [
        "5",
        "Operating variables"
      ],
      [
        "H₂/oil, LHSV",
        "Key levers"
      ],
      [
        "Fewer runs",
        "AI-guided search"
      ]
    ],
    "overview": "I developed an integrated Aspen HYSYS simulation of a hydrocracking unit, from feed preparation and reaction through separation, hydrogen circulation and product recovery, and connected it to AI-guided optimization to find high-performance operating regions with fewer simulation runs.",
    "challenge": "Hydrocracking performance depends on several coupled levers. Higher severity raises conversion but also hydrogen consumption and can shift products away from valuable middle distillates, so the best operating region is a trade-off, and each rigorous simulation takes time.",
    "build": "I built the HYSYS flowsheet with feed preparation, reactors, high-pressure separation, recycle hydrogen compression and fractionation. I studied reactor temperature, pressure, hydrogen-to-oil ratio, LHSV and recycle ratio, then integrated the model with active learning, Bayesian optimization and multi-objective optimization.",
    "outcome": "The workflow generates consistent process data for comparative operating studies and lets an optimizer target higher conversion and valuable product yield at lower computational cost. Optimized operating points are not reported here.",
    "methodology": [
      "Modelled feed preparation, reaction, high-pressure separation, hydrogen recycle and product fractionation.",
      "Varied reactor temperature, pressure, H₂/oil ratio, LHSV and recycle ratio.",
      "Evaluated conversion, middle-distillate yield, hydrogen consumption and product specifications.",
      "Used active learning and Bayesian optimization to choose the next simulations instead of a full grid.",
      "Applied multi-objective optimization to map conversion–yield–hydrogen trade-offs."
    ],
    "engineering": [
      "Decision variables: reactor temperature, pressure, H₂/oil ratio, LHSV and recycle ratio.",
      "Objectives: higher conversion and valuable-product yield; lower hydrogen consumption.",
      "Product slate: naphtha, kerosene, diesel and unconverted oil.",
      "Links to the integrated refinery model (Pl. 01), where hydrocracker conversion was about 77.6 wt% in the recorded case."
    ],
    "results": [
      "A HYSYS hydrocracking model ready for systematic operating studies.",
      "An AI-guided search loop that reduces the number of rigorous simulations needed.",
      "A basis for conversion versus middle-distillate versus hydrogen trade-off analysis."
    ],
    "tools": [
      "Aspen HYSYS",
      "Python",
      "Active learning",
      "Bayesian optimization",
      "Multi-objective optimization"
    ],
    "future": "Report the optimized operating windows, check them against catalyst and equipment limits, and connect the unit to the refinery-wide hydrogen network.",
    "note": "This case study describes the workflow. Numerical optimization results are not included yet."
  }
];
