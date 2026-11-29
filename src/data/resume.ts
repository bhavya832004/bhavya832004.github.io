export const profile = {
	displayName: 'Bhavya',
	fullName: 'Bhavya Ramesh',
	role: 'Data Science & Analytics',
	intro:
		'Turning data into insights through analytical thinking, machine learning and data-driven problem solving.',
	location: 'India',
	email: 'bhavyaramesh.bioinfo@gmail.com',
	github: 'https://github.com/bhavya832004',
	githubLabel: 'github.com/bhavya832004',
	tableau: 'https://public.tableau.com/app/profile/bhavya.ramesh1116',
	tableauLabel: 'public.tableau.com/app/profile/bhavya.ramesh1116',
	studyLine: 'M.Tech Data Science · KPRIET',
	summary:
		'Data Science and Analytics professional with a B.Tech in Bioinformatics and an ongoing M.Tech in Data Science (since August 2026). Hands-on with Python, SQL, Tableau and Power BI for data cleansing, extraction, transformation and statistical analysis, and currently building finance-reporting experience as an ERP Analyst, where I reconcile project and procurement data and deliver structured reports to senior stakeholders. Published researcher in machine learning. Keen to apply analytical, modelling and presentation skills to KPI forecasting and marketing ROI insights.',
};

export const education = [
	{
		school: 'KPRIET',
		place: 'Coimbatore',
		credential: 'Master of Technology – Data Science (Pursuing)',
		dates: 'August 2026 – Present',
	},
	{
		school: 'Amity University',
		place: 'Noida',
		credential: 'Bachelor of Technology – Bioinformatics',
		dates: 'December 2025',
	},
];

export const languages = [
	{ name: 'English', level: 'Fluent' },
	{ name: 'Tamil', level: 'Proficient' },
	{ name: 'Hindi', level: 'Proficient' },
	{ name: 'Malayalam', level: 'Proficient' },
	{ name: 'French', level: 'Beginner' },
];

export const experience = [
	{
		title: 'Data Analyst Intern',
		organization: 'Tamil Nadu Veterinary and Animal Sciences University',
		location: 'Chennai',
		dates: 'June 2024 – July 2024',
		points: [
			'Cut manual data review time by 40% by building Python scripts to automate extraction, filtering and validation of molecular interaction datasets across 5 structured sources.',
			'Identified 25 high-confidence candidate compounds by reconciling PASS server and Biovia Discovery Studio outputs against benchmark thresholds, directly informing research decisions.',
			'Documented reporting logic, assumptions and findings in standardised reports, giving the team a repeatable process for future backtesting.',
		],
	},
	{
		title: 'Volunteer Educator & Data Support',
		organization: 'JAX Foundation',
		location: 'Noida',
		dates: 'January 2023 – April 2023',
		points: [
			'Drove a 30% increase in donor engagement by reconciling fundraising data across multiple sources and correcting record inconsistencies; applied data validation to attendance records to improve reporting accuracy.',
		],
	},
];

export const projects = [
	{
		title: 'ChurnIQ',
		subtitle: 'Customer Churn Analytics',
		stack: 'Python, SQL (SQLite), scikit-learn, Streamlit',
		href: 'https://github.com/bhavya832004/churniq',
		points: [
			'Built an end-to-end churn pipeline on the IBM Telco dataset (7,043 customers): data-quality validation, SQL/EDA, and logistic regression and random forest models with a leakage-aware train/validation/test protocol.',
			'Evaluated with PR-AUC, ROC-AUC, calibration and lift by risk decile; produced labelled risk scores and a Streamlit retention-scenario calculator to support marketing investment decisions.',
		],
	},
	{
		title: 'BioAudit',
		subtitle: 'Dataset Quality & Leakage Auditing',
		stack: 'Python, CLI, GitHub Actions',
		href: 'https://github.com/bhavya832004/bioaudit',
		points: [
			'Developed a tested Python toolkit that audits datasets for quality issues and train/test similarity leakage, and compares random vs. homology-aware splits to show how leakage inflates model performance; generates JSON/HTML reports.',
		],
	},
	{
		title: 'Omics-redo',
		subtitle: 'Multi-Omics Integration Pipeline',
		stack: 'Jupyter, iClusterPlus, iNMF, JIVE, SNF',
		href: 'https://github.com/bhavya832004/Omics-redo',
		points: [
			'Built a pipeline integrating RNA-seq and methylation data with four clustering and integration methods, covering preprocessing, joint clustering and pathway enrichment.',
		],
	},
];

export const research = {
	title: 'Integration of Multi-Omics Data for Idiopathic Pulmonary Fibrosis through Machine Learning',
	publication: 'Journal of Emerging Technologies and Innovative Research (JETIR)',
	paperId: 'JETIR2506599',
	date: 'June 2025',
	volume: '12',
	issue: '6',
	issn: '2349-5162',
	doi: '10.56975/jetir.v12i6.564993',
	doiUrl: 'https://doi.org/10.56975/jetir.v12i6.564993',
	doiRecordUrl:
		'https://search.crossref.org/search/works?q=10.56975%2Fjetir.v12i6.564993&from_ui=yes',
	pdfUrl: 'https://www.jetir.org/papers/JETIR2506599.pdf',
};

export const skillGroups = [
	{
		label: 'Languages & Tools',
		items: [
			'Python (pandas, NumPy, scikit-learn, matplotlib)',
			'SQL (SQLite)',
			'R',
			'Tableau',
			'Microsoft Power BI',
			'Excel (pivot tables, VLOOKUP)',
			'Streamlit',
			'Git/GitHub',
		],
	},
	{
		label: 'Analytics & Modelling',
		items: [
			'Machine learning',
			'Statistical analysis',
			'Data mining',
			'Data cleansing and transformation',
			'Anomaly detection',
			'Backtesting support',
		],
	},
	{
		label: 'Business & Reporting',
		items: [
			'Financial data reconciliation',
			'KPI and scorecard reporting',
			'Data visualization',
			'Stakeholder reporting',
			'Project documentation',
		],
	},
];

export const certifications = [
	'Data Science: Foundations using R (Coursera / Johns Hopkins)',
	'Data Analytics (iStudio)',
	'Data Science for Engineers (NPTEL)',
];
