/** The links shown on every home/theme page. Edit them here. */
export interface HomeLink {
	title: string;
	url: string;
	description?: string;
	icon?: string;
	variant?: 'default' | 'featured' | 'compact';
}

export const profile = {
	name: 'My Links',
	tagline: 'Hi! Here is where to find me.',
};

export const links: HomeLink[] = [
	{
		title: 'GitHub',
		url: 'https://github.com/RomajiMaster',
		description: 'Code and side projects',
		icon: '🐙',
	},
	{
		title: 'My Site',
		url: 'https://example.com',
		description: 'Placeholder — swap in your link',
		icon: '🏠',
	},
];
