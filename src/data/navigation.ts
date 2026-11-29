export interface NavItem {
	id: string;
	href: string;
	label: string;
	kicker: string;
	heading: string;
	description: string;
}

export const navigation: NavItem[] = [
	{
		id: 'about',
		href: '/about',
		label: 'About',
		kicker: 'About',
		heading: 'About',
		description:
			'Data science and analytics profile of Bhavya Ramesh, including education and languages.',
	},
	{
		id: 'experience',
		href: '/experience',
		label: 'Experience',
		kicker: 'Experience',
		heading: 'Experience',
		description:
			'Data Analyst Intern at Tamil Nadu Veterinary and Animal Sciences University and volunteer work with JAX Foundation.',
	},
	{
		id: 'projects',
		href: '/projects',
		label: 'Projects',
		kicker: 'Projects',
		heading: 'Projects',
		description: 'ChurnIQ, BioAudit, and Omics-redo, selected data science projects by Bhavya Ramesh.',
	},
	{
		id: 'research',
		href: '/research',
		label: 'Research',
		kicker: 'Research',
		heading: 'Research',
		description:
			'Published research on multi-omics integration for idiopathic pulmonary fibrosis through machine learning in JETIR, June 2025.',
	},
	{
		id: 'skills',
		href: '/skills',
		label: 'Skills',
		kicker: 'Skills',
		heading: 'Skills',
		description: 'Languages, tools, analytics, and reporting skills used by Bhavya Ramesh.',
	},
	{
		id: 'certifications',
		href: '/certifications',
		label: 'Certifications',
		kicker: 'Certifications',
		heading: 'Certifications',
		description: 'Data science and analytics certifications completed by Bhavya Ramesh.',
	},
	{
		id: 'contact',
		href: '/contact',
		label: 'Contact',
		kicker: 'Contact',
		heading: 'Contact',
		description: 'Email, GitHub, and Tableau Public for Bhavya Ramesh.',
	},
];
