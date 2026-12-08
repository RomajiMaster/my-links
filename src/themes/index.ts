/**
 * Art themes. Each theme = one artwork + a palette that re-colours the UI.
 *
 * To add a theme:
 *   1. Put the artwork in public/art/ (GIF, PNG or WebP).
 *   2. Add an entry below. `palette` overrides any of the --c-* colours
 *      from src/styles/theme.css; anything left out keeps the default.
 *   3. It is picked at random on / and gets its own page at /themes/<id>.
 */

export interface Theme {
	id: string;
	name: string;
	art: {
		/** path inside public/, without a leading slash */
		src: string;
		width: number;
		height: number;
		/** which part to keep in view when the art is cropped (0–1) */
		focusX?: number;
		focusY?: number;
	};
	credit: {
		artist: string;
		title: string;
		year?: string;
		url: string;
	};
	palette: Record<`--c-${string}`, string>;
}

export const themes: Theme[] = [
	{
		id: 'b16',
		name: 'Koi pond',
		art: { src: 'art/b16.gif', width: 250, height: 144, focusX: 0.32, focusY: 0.5 },
		credit: {
			artist: '1041uuu',
			title: '無題',
			year: '2016',
			url: 'https://1041uuu.jp/works?img=b16',
		},
		// sampled from the artwork: deep pond teal, lily-pad greens, koi red and gold
		palette: {
			'--c-ink': '#020d17',
			'--c-navy-900': '#031728',
			'--c-navy-800': '#042433',
			'--c-navy-700': '#052f43',
			'--c-blue-600': '#06684d',
			'--c-blue-500': '#078f4a',
			'--c-blue-400': '#0ab855',
			'--c-blue-300': '#7fe3a0',
			'--c-cyan-200': '#c9ffd6',
			'--c-cyan-100': '#ecffec',
			'--c-teal-500': '#437c8e',
			'--c-teal-400': '#6aa3b3',
			'--c-teal-700': '#2a4f5c',
			'--c-aqua-100': '#ecffec',
			'--c-aqua-200': '#a9f2cf',
			'--c-aqua-400': '#3ec99a',
			'--c-aqua-600': '#14866a',
			'--c-green-200': '#c3f7cf',
			'--c-green-400': '#29d555',
			'--c-green-500': '#0ab855',
			'--c-green-700': '#06684d',
			'--c-red-200': '#ffc2c8',
			'--c-red-400': '#ec4556',
			'--c-red-500': '#bf3842',
			'--c-red-700': '#6a0926',
			'--c-gold-400': '#cba432',
			'--c-gold-600': '#b88128',
		},
	},
];

export const getTheme = (id: string) => themes.find((t) => t.id === id);

/** Inline style string that applies a theme's palette. */
export const paletteStyle = (theme: Theme) =>
	Object.entries(theme.palette)
		.map(([k, v]) => `${k}:${v}`)
		.join(';');
