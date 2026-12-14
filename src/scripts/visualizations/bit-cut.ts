// Box references and dimensions in the order of cnc_01.webp.
// Freud carbide heights in mm (Freud product catalogue, pp. 94, 96 and 128, and 20-104 datasheet).
// These describe the cutting edges, not safe pass depths or holder clearance.
export const bits = [
	{ kind: 'flat', label: 'Droite', ref: '04-096', cuttingHeight: 6.35, diameter: 1.5875 },
	{ kind: 'flat', label: 'Droite', ref: '04-100', cuttingHeight: 9.525, diameter: 3.175 },
	{ kind: 'flat', label: 'Droite', ref: '04-110', cuttingHeight: 25.4, diameter: 6.35 },
	{ kind: 'ball', label: 'Arrondie', ref: '18-104', cuttingHeight: 9.525, diameter: 6.35 },
	{ kind: 'vee', label: 'En V à 90°', ref: '20-104', cuttingHeight: 11.1125, diameter: 12.7 },
] as const;

type Bit = typeof bits[number];
export type Unit = 'in' | 'mm';
const inch = 25.4;
export const maxDepth = 28.575; // 1 1/8 in, including space to demonstrate overtravel
export const scale = 5; // SVG units per mm, same scale for the bit, width and depth
const format = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 4 });
const english = new Intl.NumberFormat('en-CA', { maximumFractionDigits: 4 });
export function length(value: number, unit: Unit, en = false) {
	const formatter = en ? english : format;
	if (unit === 'mm') return formatter.format(value) + ' mm';
	// Exact workshop fractions, decimal inches for arbitrary circular chords.
	let numerator = Math.round(value * 64 / inch), denominator = 64;
	if (numerator && Math.abs(numerator * inch / 64 - value) < 1e-8) {
		while (numerator % 2 === 0 && denominator > 1) {
			numerator /= 2;
			denominator /= 2;
		}
		if (denominator === 1) return numerator + ' in';
		const whole = numerator >= denominator ? Math.floor(numerator / denominator) + ' ' : '';
		return whole + (numerator % denominator) + '/' + denominator + ' in';
	}
	return formatter.format(value / inch) + ' in';
}

// Keep the physical setting exact across unit changes. Include a non-grid
// setting until the next switch rather than snapping it to another depth.
export function stops(unit: Unit, current: number) {
	// Round the inch grid to remove binary noise at exact catalogue heights.
	const values = unit === 'mm'
		? Array.from({length: 285}, (_, i) => (i + 1) / 10)
		: Array.from({length: 72}, (_, i) => +((i + 1) * inch / 64).toFixed(6));
	return [...new Set([...values, ...bits.map(b => b.cuttingHeight), maxDepth, current])]
		.sort((a, b) => a - b);
}

// Coordinates are relative to the original surface. Positive y goes down.
// The engaged diameter of a round nose is a chord until the equator.
export function section(bit: Bit, depth: number) {
	if (!Number.isFinite(depth) || depth < 0 || depth > maxDepth) throw new RangeError('Depth outside slider range');
	if (!depth) return 0;
	if (bit.kind === 'flat') return bit.diameter;
	// Once the 90° point is fully engaged the flanks are parallel.
	if (bit.kind === 'vee') return Math.min(bit.diameter, 2 * depth);
	const r = bit.diameter / 2;
	const h = Math.min(depth, r);
	return 2 * Math.sqrt(h * (2 * r - h));
}

const rounded = (n: number) => +n.toFixed(3);
const point = (x: number, y: number) => rounded(x) + ' ' + rounded(y);

// Cabinet projection. X and depth stay true to scale on the front face.
// Travel into the board adds (62, -82) in the drawing. The section view
// removes that offset. Construct both views from the very same cut outline.
export function drawing(bit: Bit, depth: number, side: boolean, progress = 1) {
	const width = section(bit, depth);
	// The dashed extension marks the request beyond the cutting edge.
	// Never render wood as removed below that edge.
	const over = depth > bit.cuttingHeight;
	const target = depth * scale;
	const w = width * scale / 2, d = Math.min(depth, bit.cuttingHeight) * scale, r = bit.diameter * scale / 2;
	const dx = side ? 0 : 62, dy = side ? 0 : -82;
	const endX = dx * progress, endY = dy * progress;
	const shoulder = Math.max(0, d - r);
	function profile(x: number, y: number, reverse = false) {
		const sign = reverse ? -1 : 1;
		const left = x - sign * w, right = x + sign * w;
		const line = (u: number, v: number) => 'L' + point(u, v);
		let path = line(left, y);
		if (bit.kind === 'ball' && depth > 0) {
			path += line(left, y + shoulder);
			path += `A${r} ${r} 0 0 ${reverse ? 1 : 0} ${point(right, y + shoulder)}`;
		} else if (bit.kind === 'vee') {
			path += line(left, y + shoulder) + line(x, y + d) + line(right, y + shoulder);
		} else path += line(left, y + d) + line(right, y + d);
		return path + line(right, y);
	}
	const inside = 'M' + point(-w, 0) + profile(0, 0) + profile(endX, endY, true) + 'Z';
	const cap = progress < 1 ? 'M' + point(endX-w, endY) + profile(endX, endY) + 'Z' : '';
	const face = 'M-218 0' + profile(0, 0) + 'H218V158H-218Z';
	const across = (left: number, right: number) =>
		`M${left} 0h${right - left}l${dx} ${dy}h${left - right}Z`;
	const top = across(-218, -w) + across(w, 218)
		+ `M${point(endX-w, endY)}h${2*w}l${point(dx-endX, dy-endY)}h${-2*w}Z`;
	// In board coordinates the near lip runs from the far right of
	// the cut (endX + w, endY) to (w, 0). Only that lip and the front
	// face occlude the cutter. The open groove still reveals the metal.
	const opening = `M-218 -310H280V${endY}H${endX+w}L${w} 0V158H-218Z`;
	const edge = 'M' + point(-w, 0) + profile(0, 0);
	const wall = bit.kind === 'flat' ? `M${w} 0v${d}l${point(endX,endY)}v${-d}Z` :
		bit.kind === 'vee' ? `M${w} 0V${shoulder}L0 ${d}l${point(endX,endY)}L${point(w+endX,endY+shoulder)}V${endY}Z` : '';
	return {
		face, inside, top, wall, cap, edge, opening, w, d, endX, endY,
		width, depth, target, over,
	};
}
