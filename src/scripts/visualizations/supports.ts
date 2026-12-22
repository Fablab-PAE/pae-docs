import {camera,blue,amber} from './scene.ts';

export type Pose = 'upright'|'flipped'|'side';

// The same L bracket in three orientations. Each layer is one grid cell thick.
// The fixed camera sees the front and right faces, so draw the left wall first.
export function supportScene(pose:Pose) {
	const {faces,bed,box}=camera(330,31,81);
	const side=pose==='side';
	bed(7,side?0:3.5);
	for(let layer=0;layer<(side?5:8);layer++) {
		const z=layer*7;
		if(side) {
			box(-35,-28,z,14,56,7,blue);
			box(-21,-28,z,56,14,7,blue);
		} else if(pose==='upright' ? layer>=6 : layer<2) {
			box(-35,-17.5,z,70,35,7,blue);
		} else {
			box(-35,-17.5,z,14,35,7,blue);
			// Only the upright arm has empty space between it and the bed.
			if(pose==='upright') {
				for(let j=0;j<7;j++) box(-19+j*8,-17.5,z,4,35,7,amber);
			}
		}
	}
	return faces;
}
