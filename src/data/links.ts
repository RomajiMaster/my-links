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
		title: 'Triathlon Training Stats',
		url: 'https://romajimaster.github.io/triathlon-training-stats/',
		description: 'My swim, bike and run numbers',
		icon: '🏊',
		variant: 'featured',
	},
	{
		title: 'The Relationship Library',
		url: 'https://therelationshiplibrary.notionapps.com',
		description: 'A library of relationship resources',
		icon: '📚',
		variant: 'featured',
	},
	{
		title: 'Strava',
		url: 'https://strava.app.link/uQ7axph6P3b',
		description: 'Follow my training',
		icon: '🚴',
	},
];
