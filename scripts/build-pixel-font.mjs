// Builds src/assets/fonts/my-links-key.otf from scripts/pixel-font-glyphs.mjs.
// Metrics: 1 em = 8 font pixels; caps are 7 pixels tall with nothing below
// the baseline, so with `font-size: 8u; line-height: 7u` the line box is
// exactly the caps and every font pixel lands on a u-sized pixel.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';
import { glyphs, spaceWidth, letterGap } from './pixel-font-glyphs.mjs';

const PX = 125; // font units per pixel
const EM = 8 * PX;
const CAP = 7 * PX;

function glyphFromBitmap(char, rows) {
	const p = new opentype.Path();
	rows.forEach((row, r) => {
		const top = CAP - r * PX;
		const bottom = top - PX;
		// one rectangle per horizontal run of ink
		for (let x = 0; x < row.length; ) {
			if (row[x] !== '#') {
				x++;
				continue;
			}
			let end = x;
			while (row[end] === '#') end++;
			const l = x * PX;
			const rr = end * PX;
			p.moveTo(l, bottom);
			p.lineTo(rr, bottom);
			p.lineTo(rr, top);
			p.lineTo(l, top);
			p.close();
			x = end;
		}
	});
	const width = Math.max(...rows.map((r) => r.length));
	return new opentype.Glyph({
		name: char === ' ' ? 'space' : `u${char.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`,
		unicode: char.codePointAt(0),
		advanceWidth: (width + letterGap) * PX,
		path: p,
	});
}

const list = [
	new opentype.Glyph({ name: '.notdef', advanceWidth: (spaceWidth + letterGap) * PX, path: new opentype.Path() }),
	new opentype.Glyph({ name: 'space', unicode: 32, advanceWidth: (spaceWidth + letterGap) * PX, path: new opentype.Path() }),
];
for (const [char, rows] of Object.entries(glyphs)) {
	list.push(glyphFromBitmap(char, rows));
	// lowercase maps to the same shapes (buttons are uppercase anyway)
	const lower = char.toLowerCase();
	if (lower !== char) {
		const g = glyphFromBitmap(char, rows);
		g.name = `${g.name}.lc`;
		g.unicode = lower.codePointAt(0);
		g.unicodes = [g.unicode];
		list.push(g);
	}
}

const font = new opentype.Font({
	familyName: 'My Links Key',
	styleName: 'Regular',
	unitsPerEm: EM,
	ascender: CAP,
	descender: 0,
	glyphs: list,
});
// keep line metrics identical on every platform
font.tables.os2 = {
	...font.tables.os2,
	sTypoAscender: CAP,
	sTypoDescender: 0,
	sTypoLineGap: 0,
	usWinAscent: CAP,
	usWinDescent: 0,
	sCapHeight: CAP,
	fsSelection: (font.tables.os2?.fsSelection ?? 64) | 128, // USE_TYPO_METRICS
};

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'fonts', 'my-links-key.otf');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, Buffer.from(font.toArrayBuffer()));
console.log(`wrote ${path.relative(process.cwd(), out)} (${list.length} glyphs)`);
