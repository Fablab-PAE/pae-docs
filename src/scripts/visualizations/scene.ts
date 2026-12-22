// Orthographic camera, Z up. The same projected 3D faces work at build time,
// in the interactive SVG and on paper. All meshes here are axis-aligned solids.
export type Point = [number,number,number];
export type Face = {d:string; fill:string; stroke:string};
type Paint = [string,string,string];
export const blue:Paint = ['#63bdff','#2775bd','#17508c'];
export const amber:Paint = ['#ffbd63','#da711c','#ad4610'];
const steel:Paint = ['#f0f5fb','#a8bacd','#657d99'];
const plate:Paint = ['#344b61','#263547','#16283b'];

export function camera(angle:number, elevation:number, cy:number) {
	const yaw = angle*Math.PI/180, tilt=elevation*Math.PI/180;
	const c=Math.cos(yaw), s=Math.sin(yaw), h=Math.sin(tilt), v=Math.cos(tilt);
	const faces:Face[]=[];
	function project([x,y,z]:Point) {
		return (100+c*x-s*y).toFixed(2)+' '+(cy-h*(s*x+c*y)-v*z).toFixed(2);
	}
	function face(points:Point[], fill:string, stroke='none') {
		faces.push({d:'M'+points.map(project).join('L')+'Z',fill,stroke});
	}
	function lines(segments:Point[][], stroke:string) {
		faces.push({d:segments.map(pair=>'M'+pair.map(project).join('L')).join(''),fill:'none',stroke});
	}
	// Camera looks towards increasing s*x+c*y. Only the near X and Y
	// walls and the roof can be seen from above. Stack layers bottom first.
	function box(x:number,y:number,z:number,w:number,d:number,height:number,paint:Paint) {
		const X=x+w, Y=y+d, Z=z+height, a=s>0?x:X, b=c>0?y:Y;
		face([[x,b,z],[X,b,z],[X,b,Z],[x,b,Z]],paint[1],paint[2]);
		face([[a,y,z],[a,Y,z],[a,Y,Z],[a,y,Z]],paint[2],paint[2]);
		face([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],paint[0],paint[1]);
	}
	function bed(cell=10, offset=0) {
		box(-60,-50,-3,120,100,3,plate);
		const grid:Point[][]=[];
		for(let i=-Math.floor(59/cell)*cell;i<60;i+=cell) grid.push([[i,-50,0],[i,50,0]]);
		for(let i=-Math.floor((49+offset)/cell)*cell+offset;i<50;i+=cell) grid.push([[-60,i,0],[60,i,0]]);
		lines(grid,'#597289');
	}
	function nozzle([x,y,z]:Point) {
		// A tapered brass nozzle ending at the current bead, with a hex collar.
		const ring=(r:number,dz:number):Point[]=>Array.from({length:6},(_,i)=>{
			const t = i*Math.PI/3;
			return [x+r*Math.cos(t),y+r*Math.sin(t),z+dz];
		});
		const tip=ring(1.35,0), body=ring(7,9), neck=ring(7,13);
		for(let i=0;i<6;i++) {
			const j=(i+1)%6;
			if (Math.sin(yaw+(i+.5)*Math.PI/3)>0) continue;
			face([tip[i],tip[j],body[j],body[i]],i%2?'#d58b35':'#ffcd71','#93491b');
			face([body[i],body[j],neck[j],neck[i]],i%2?'#ae591f':'#ef993d','#93491b');
		}
		box(x-10,y-8,z+13,20,16,8,steel);
		box(x-4,y-4,z+21,8,8,9,steel);
		box(x-1.25,y-1.25,z+30,2.5,2.5,8,blue);
	}
	return {faces,bed,box,nozzle,s,c};
}

// Reuse paths while scrubbing. No HTML parsing and no IDs shared across instances.
export function paint(svg:SVGSVGElement, faces:Face[]) {
	const group = svg.querySelector('[data-faces]')!;
	while (group.childElementCount>faces.length) group.lastElementChild!.remove();
	faces.forEach(({d,fill,stroke},i)=>{
		const path=group.children[i] ?? group.appendChild(document.createElementNS('http://www.w3.org/2000/svg','path'));
		if(path.getAttribute('d')!==d) path.setAttribute('d',d);
		if(path.getAttribute('fill')!==fill) path.setAttribute('fill',fill);
		if(path.getAttribute('stroke')!==stroke) path.setAttribute('stroke',stroke);
	});
}
