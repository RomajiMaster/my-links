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
	tagline: 'Hi! Here is where to find me\nand my projects.',
};

export const links: HomeLink[] = [
	{
		title: 'Chasing One Hour',
		url: 'https://romajimaster.github.io/triathlon-training-stats/',
		description: 'My Sprint Triathlon Training Stats',
		icon: '🏊',
		variant: 'featured',
	},
	{
		title: 'The Relationship Library',
		url: 'https://therelationshiplibrary.notionapps.com',
		icon: '📚',
		variant: 'featured',
	},
	{
		title: 'Strava',
		url: 'https://strava.app.link/uQ7axph6P3b',
		icon: '🚴',
	},
];
