export interface NavItem {
	id: string;
	href: string;
	label: string;
	index: string;
	kicker: string;
	heading: string;
	description: string;
}

export const navigation: NavItem[] = [
	{
		id: 'about',
		href: '/about',
		label: 'About',
		index: '01',
		kicker: '01 — About',
		heading: 'About',
		description:
			'Data science and analytics profile of Bhavya Ramesh, including education and languages.',
	},
	{
		id: 'experience',
		href: '/experience',
		label: 'Experience',
		index: '02',
		kicker: '02 — Experience',
		heading: 'Experience',
		description:
			'Data Analyst Intern at Tamil Nadu Veterinary and Animal Sciences University and volunteer work with JAX Foundation.',
	},
	{
		id: 'projects',
		href: '/projects',
		label: 'Projects',
		index: '03',
		kicker: '03 — Projects',
		heading: 'Projects',
		description: 'ChurnIQ, BioAudit, and Omics-redo, selected data science projects by Bhavya Ramesh.',
	},
	{
		id: 'research',
		href: '/research',
		label: 'Research',
		index: '04',
		kicker: '04 — Research',
		heading: 'Research',
		description:
			'Published research on multi-omics integration for idiopathic pulmonary fibrosis through machine learning in JETIR, June 2025.',
	},
	{
		id: 'skills',
		href: '/skills',
		label: 'Skills',
		index: '05',
		kicker: '05 — Skills',
		heading: 'Skills',
		description: 'Languages, tools, analytics, and reporting skills used by Bhavya Ramesh.',
	},
	{
		id: 'certifications',
		href: '/certifications',
		label: 'Certifications',
		index: '06',
		kicker: '06 — Certifications',
		heading: 'Certifications',
		description: 'Data science and analytics certifications completed by Bhavya Ramesh.',
	},
	{
		id: 'contact',
		href: '/contact',
		label: 'Contact',
		index: '07',
		kicker: '07 — Contact',
		heading: 'Contact',
		description: 'Email and GitHub for Bhavya Ramesh.',
	},
];
