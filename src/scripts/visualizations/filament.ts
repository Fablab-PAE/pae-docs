import {camera,blue,type Point} from './scene.ts';

// One square, with exaggerated layer height for the 3D view only.
export const layers=6;
const dz=3.2;
const halfSide=22;
const side=2*halfSide;
type Move={start:Point; end:Point; layer:number; path:number; kind:'lift'|'extrude'};
function toolpath() {
	const moves:Move[]=[];
	const r=halfSide;
	let start:Point=[-r,-r,dz], path=0;
	for(let layer=1;layer<=layers;layer++){
		const z=layer*dz;
		if(layer>1){
			const end:Point=[-r,-r,z];
			moves.push({start,end,layer,path,kind:'lift'});
			start=end;
		}
		const corners:Point[]=[[r,-r,z],[r,r,z],[-r,r,z],[-r,-r,z]];
		for(const end of corners){
			moves.push({start,end,layer,path,kind:'extrude'});
			path+=side;
			start=end;
		}
	}
	return moves;
}
export const moves=toolpath();
export const previewProgress=12.5;

// Illustrative G-code excerpt, starting at X20 Y20 Z0.20 with absolute extrusion.
// Keep the displayed coordinates in sync with the endpoints of the drawing.
export function parameters(move:Move) {
	if(move.kind==='lift') return [['Z',(move.layer*.2).toFixed(2)]];
	const [x,y]=move.end;
	return [
		['X',String(x+halfSide+20)], ['Y',String(y+halfSide+20)],
		['E',((move.path+side)*.035).toFixed(2)]
	];
}

export function printState(progress:number) {
	const index=Math.min(moves.length-1,Math.floor(progress));
	const move=moves[index];
	const t=progress-index;
	const point=move.start.map((p,i)=>p+t*(move.end[i]-p)) as Point;
	const feed=move.path+(move.kind==='extrude'?t*side:0);
	return {index,move,point,feed};
}

export function printScene(progress:number){
	const {index,point,move}=printState(progress);
	const {bed,box,nozzle,faces,s,c}=camera(330,30,81);
	bed();
	for(let n=1;n<=move.layer;n++){
		const segments=moves.slice(0,index+1).filter(m=>m.layer===n && m.kind==='extrude');
		const depth=(m:Move)=>s*(m.start[0]+m.end[0])+c*(m.start[1]+m.end[1]);
		segments.sort((a,b)=>depth(b)-depth(a));
		for(const m of segments){
			const [x,y,z]=m.start;
			const [X,Y]=m===move?point:m.end;
			if(x===X&&y===Y) continue;
			box(Math.min(x,X)-1.6,Math.min(y,Y)-1.6,z-dz,Math.abs(X-x)+3.2,Math.abs(Y-y)+3.2,dz,blue);
		}
	}
	nozzle(point);
	return faces;
}
