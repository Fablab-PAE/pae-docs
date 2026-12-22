// One schematic disk. The centre section crosses the perimeter at turns 0 and 0.5.
// The first contour starts at its right edge. These depths are drawing coordinates,
// never a calibration or a prediction of how many passes a real sheet needs.
export const radius = 64;
const rows = 17;
export const scan = Array.from({length:rows},(_,i)=>{
	const y = (i-8)*7.5;
	const x = Math.sqrt(radius**2-y**2) * (i%2 ? 1 : -1);
	return {x,y};
});

export function laserState(fill:boolean, progress:number) {
	const turns = Math.min(fill?1:3, Math.max(0,progress));
	const pass = Math.min(fill?0:2,Math.floor(turns));
	const t = turns-pass;
	const row = Math.min(rows-1,Math.floor(t*rows));
	const line = scan[row];
	const x = fill ? line.x*(1-2*(t*rows-row)) : radius*Math.cos(t*2*Math.PI);
	const y = fill ? line.y : radius*Math.sin(t*2*Math.PI);
	const left = turns<.5 ? 0 : turns<1.5 ? 32 : 102;
	const right = turns===0 ? 0 : turns<1 ? 29 : turns<2 ? 79 : 102;
	return {turns, t, row, x, y, left, right};
}

export function slot(x:number, depth:number, edge:boolean) {
	if (!depth) return '';
	return 'M'+(x-6)+' 53L'+(x-3)+' '+(53+depth)+(edge && depth>=102?'M':'L')+(x+3)+' '+(53+depth)+'L'+(x+6)+' 53';
}
