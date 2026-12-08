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
		/** focusX on mobile and medium screens (under 1024px wide); defaults to focusX */
		focusXNarrow?: number;
		/**
		 * region [x, y, width, height] in art pixels to frame on mobile and
		 * medium screens (under 1024px wide); replaces the focus there.
		 * The region covers the screen and the rest of the art shows around it.
		 */
		viewNarrow?: [number, number, number, number];
		/** painted (not pixel) art: allow any scale and draw smoothed */
		smooth?: boolean;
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
		art: { src: 'art/b16.gif', width: 250, height: 144, focusX: 0.32, focusY: 0.5, focusXNarrow: 0.62 },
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
			'--c-green-400': '#29d555',
			'--c-gold-400': '#cba432',
			'--c-gold-600': '#b88128',
		},
	},
	{
		id: 'cc01',
		name: 'Lotus pond',
		art: {
			src: 'art/cc01.gif',
			width: 1792,
			height: 1202,
			focusX: 0.5,
			focusY: 0.5,
			// mobile: the temple and the lotus pond below it, gull posts at the edges
			viewNarrow: [816, 4, 896, 1197],
			smooth: true,
		},
		credit: {
			artist: '1041uuu',
			title: 'ニアレストネイバー',
			year: '2021',
			url: 'https://1041uuu.jp/works?img=cc01',
		},
		// sampled from the artwork: lotus-leaf greens, pond teal, sky blue, clouds, lotus pink
		palette: {
			'--c-ink': '#04282a',
			'--c-navy-900': '#073638',
			'--c-navy-800': '#0b4446',
			'--c-navy-700': '#0f5557',
			'--c-blue-600': '#027773',
			'--c-blue-500': '#03936f',
			'--c-blue-400': '#0fb878',
			'--c-blue-300': '#72fa8f',
			'--c-cyan-200': '#dbf5fa',
			'--c-cyan-100': '#fafafa',
			'--c-teal-500': '#03a8a0',
			'--c-teal-400': '#31d8b7',
			'--c-teal-700': '#0a4877',
			'--c-green-400': '#72fa8f',
			'--c-key-outline': '#0a3550',
			'--c-key-100': '#e6faff',
			'--c-key-200': '#b8eff7',
			'--c-key-400': '#5bdfff',
			'--c-key-500': '#3fbde6',
			'--c-key-600': '#2b9ccc',
			'--c-key-800': '#1d78a6',
			'--c-deep-100': '#a8f0c0',
			'--c-deep-200': '#6fd89a',
			'--c-deep-400': '#03936f',
			'--c-deep-500': '#027773',
			'--c-deep-600': '#0f6460',
			'--c-deep-800': '#0f5557',
			'--c-gold-400': '#ffacc0',
			'--c-gold-600': '#f087a1',
		},
	},
	{
		id: 'b26',
		name: 'Koi and blossoms',
		art: {
			src: 'art/b26.gif',
			width: 250,
			height: 144,
			focusX: 0.5,
			focusY: 0.5,
			// phones and half-width windows: floating blossoms top left, gold koi lower right
			viewNarrow: [121, 0, 91, 144],
		},
		credit: {
			artist: '1041uuu',
			title: '無題',
			year: '2018',
			url: 'https://1041uuu.jp/works?img=b26',
		},
		// sampled from the artwork: deep blue water, teal, aqua shallows, pale blossoms, koi gold
		palette: {
			'--c-ink': '#0a2c52',
			'--c-navy-900': '#003456',
			'--c-navy-800': '#004065',
			'--c-navy-700': '#004670',
			'--c-blue-600': '#096581',
			'--c-blue-500': '#0b7188',
			'--c-blue-400': '#2b8f9e',
			'--c-blue-300': '#61afb7',
			'--c-cyan-200': '#a5c4ec',
			'--c-cyan-100': '#e5f0ff',
			'--c-teal-500': '#2b8f9e',
			'--c-teal-400': '#4d989c',
			'--c-teal-700': '#005c7b',
			'--c-green-400': '#a5c4ec',
			'--c-key-outline': '#0a2c52',
			'--c-key-100': '#e5f0ff',
			'--c-key-200': '#a5c4ec',
			'--c-key-400': '#61afb7',
			'--c-key-500': '#4d989c',
			'--c-key-600': '#2b8f9e',
			'--c-key-800': '#257892',
			'--c-deep-100': '#61afb7',
			'--c-deep-200': '#2b8f9e',
			'--c-deep-400': '#0b7188',
			'--c-deep-500': '#096581',
			'--c-deep-600': '#005c7b',
			'--c-deep-800': '#004b6f',
			'--c-gold-400': '#e9cb5b',
			'--c-gold-600': '#c9ac68',
		},
	},
];

export const getTheme = (id: string) => themes.find((t) => t.id === id);

/** Inline style string that applies a theme's palette. */
export const paletteStyle = (theme: Theme) =>
	Object.entries(theme.palette)
		.map(([k, v]) => `${k}:${v}`)
		.join(';');
