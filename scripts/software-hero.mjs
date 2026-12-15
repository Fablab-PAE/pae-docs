/**
 * Makes the picture of the homepage card "Logiciels et ressources": the logos of the software
 * page as a tilted wall of app icons. Run it again after adding or changing a logo:
 *   node scripts/software-hero.mjs
 * Reads src/assets/logos/, writes src/assets/img/accueil/logiciels.webp.
 * The card shows the middle of the picture (3:1 on a computer, 2:1 on a phone): every logo
 * appears in that middle band, the outer tiles only fill the edges.
 */
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const LOGOS = fileURLToPath(new URL('../src/assets/logos/', import.meta.url));
const OUT = fileURLToPath(new URL('../src/assets/img/accueil/logiciels.webp', import.meta.url));
const WIDTH = 1600;
const HEIGHT = 800;
const TILE = 158;
const STEP = 190; // from one tile to the next
const ANGLE = -9;
const PER_ROW = 6; // the three middle rows hold 6 logos each: all 18 once, copies only at the edges

// In wall order (colours mixed). `full`: the logo already is a square icon and fills its tile;
// the others sit on a white tile. LaserWeb is left out: its "LW" tile is ours, not a real logo.
const LOGO_FILES = [
	{ file: 'fusion.svg' },
	{ file: 'canva.png' },
	{ file: 'bambu-studio.svg', full: true },
	{ file: 'krita.png' },
	{ file: 'graphtec.png', full: true },
	{ file: 'carbide3d.png' },
	{ file: 'tinkercad.png', full: true },
	{ file: 'prusaslicer.svg' },
	{ file: 'inkscape.svg' },
	{ file: 'thingiverse.png', full: true },
	{ file: 'kiri-moto.png' },
	{ file: 'freecad.svg' },
	{ file: 'xtool-studio.png', full: true },
	{ file: 'figma.svg' },
	{ file: 'onshape.png' },
	{ file: 'printables.svg', full: true },
	{ file: 'orcaslicer.svg', full: true },
	{ file: 'makerworld.png', full: true },
];

const radius = TILE * 0.22;
const symbols = await Promise.all(
	LOGO_FILES.map(async ({ file, full }, i) => {
		const size = full ? TILE : Math.round(TILE * 0.7);
		const png = await sharp(LOGOS + file, { density: 300 })
			.resize(size * 2, size * 2, { fit: 'contain', background: '#0000' })
			.png()
			.toBuffer();
		const at = (TILE - size) / 2;
		return `<g id="logo${i}">
			<rect width="${TILE}" height="${TILE}" rx="${radius}" fill="#fff"/>
			<image x="${at}" y="${at}" width="${size}" height="${size}" clip-path="url(#tile${full ? '' : '-none'})" href="data:image/png;base64,${png.toString('base64')}"/>
			<rect x="1" y="1" width="${TILE - 2}" height="${TILE - 2}" rx="${radius - 1}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
		</g>`;
	}),
);

const tiles = [];
for (let row = -3; row <= 3; row++) {
	for (let col = -6; col <= 6; col++) {
		const n = LOGO_FILES.length;
		// The wall is tilted: the upper row shows best on the left, the lower one on the right
		const start = row - 3;
		const logo = (((col - start + (row + 1) * PER_ROW) % n) + n) % n;
		const x = (col + (row % 2 ? 0.5 : 0)) * STEP - TILE / 2;
		const y = row * STEP - TILE / 2;
		tiles.push(`<g transform="translate(${x} ${y})" filter="url(#shadow)"><use href="#logo${logo}"/></g>`);
	}
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">
	<defs>
		<linearGradient id="sky" x1="0" y1="0" x2="1" y2="1">
			<stop offset="0" stop-color="#0f172a"/><stop offset=".55" stop-color="#1e3a6e"/><stop offset="1" stop-color="#0e7490"/>
		</linearGradient>
		<filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
			<feDropShadow dx="0" dy="12" stdDeviation="11" flood-color="#020617" flood-opacity=".5"/>
		</filter>
		<clipPath id="tile"><rect width="${TILE}" height="${TILE}" rx="${radius}"/></clipPath>
		<clipPath id="tile-none"><rect width="${TILE}" height="${TILE}"/></clipPath>
		${symbols.join('\n')}
	</defs>
	<rect width="100%" height="100%" fill="url(#sky)"/>
	<g transform="translate(${WIDTH / 2} ${HEIGHT / 2}) rotate(${ANGLE})">${tiles.join('\n')}</g>
</svg>`;

const { size } = await sharp(Buffer.from(svg), { unlimited: true }).webp({ quality: 88 }).toFile(OUT);
console.log(`${OUT}: ${Math.round(size / 1024)} KB`);
