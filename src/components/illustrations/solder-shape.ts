// "Does your joint have the right shape?": facts and geometry, with no page access. What makes a
// joint good or bad: "Soldering is easy" (Mitch Altman, Andie Nordgren, Jeff Keyzer).
import { volcano } from './solder-steps.ts';

// Drawing units, not to scale. The joint is at x = 0, the top of the pad at y = 0, up is minus.
// The next pin is on the left, at x = -pitch.
export const pad = 24; // half width
export const hole = 11;
export const pin = 6.5;
export const pinHeight = 56;
export const pitch = 70;

export type Shape = 'good' | 'little' | 'much' | 'bridge' | 'cold';
interface Facts {
	side: string; // outline in the cut
	covers: boolean; // the whole pad is under solder
	pinOut: boolean; // the end of the pin is visible
	reachesNext: boolean; // touches the next pad
}
export const shapes: Record<Shape, Facts> = {
	good: { side: volcano(pad, 36, pin), covers: true, pinOut: true, reachesNext: false },
	little: { side: volcano(hole + 2, 7, pin), covers: false, pinOut: true, reachesNext: false },
	much: { side: 'M-24 0C-44 -14 -38 -64 0 -64S44 -14 24 0Z', covers: true, pinOut: false, reachesNext: false },
	bridge: {
		side: `M-94 0Q-80 -4 -76.5 -36H-63.5C-56 -20 -14 -20 -6.5 -36H6.5Q10 -4 24 0Z`,
		covers: true, pinOut: true, reachesNext: true,
	},
	cold: { side: 'M-7 -9L-15 -12L-20 -21L-16 -28L-18 -36L-9 -42L0 -40L9 -43L15 -35L20 -29L16 -20L18 -13L8 -8Z', covers: false, pinOut: true, reachesNext: false },
};

export const texts = {
	fr: {
		title: 'Votre soudure a-t-elle la bonne forme ?',
		choose: 'Forme de la soudure', side: 'Vue de côté, en coupe', back: 'Dos de la plaque',
		shapes: {
			good: { name: 'Bonne', label: 'Volcan', advice: 'Bonne : un petit volcan brillant couvre la pastille et entoure la broche.' },
			little: { name: 'Pas assez', label: 'Cuivre nu', advice: 'Pas assez d’étain : on voit le cuivre ou le trou. Rechauffer et ajouter 1 à 3 mm d’étain.' },
			much: { name: 'Trop', label: 'Boule', advice: 'Trop d’étain : une boule cache la broche. Chauffer et aspirer le surplus.' },
			bridge: { name: 'Pont', label: 'Pont', advice: 'Pont : l’étain relie deux broches (court-circuit). Chauffer et retirer l’étain entre les deux.' },
			cold: { name: 'Froide', label: 'Vide', advice: 'Soudure froide : amas terne, mal collé à la pastille. Rechauffer pastille et broche avec un peu de flux.' },
		},
	},
	en: {
		title: 'Does your joint have the right shape?',
		choose: 'Shape of the joint', side: 'Side view, cut open', back: 'Back of the board',
		shapes: {
			good: { name: 'Good', label: 'Volcano', advice: 'Good: a small shiny volcano covers the pad and surrounds the pin.' },
			little: { name: 'Not enough', label: 'Bare pad', advice: 'Not enough solder: the copper or the hole shows. Heat again and add 1 to 3 mm of solder.' },
			much: { name: 'Too much', label: 'Ball', advice: 'Too much solder: a ball hides the pin. Heat it and remove the excess.' },
			bridge: { name: 'Bridge', label: 'Bridge', advice: 'Bridge: solder joins two pins (short circuit). Heat it and remove the solder between them.' },
			cold: { name: 'Cold', label: 'Gap', advice: 'Cold joint: a dull lump, badly stuck to the pad. Heat the pad and the pin again with a little flux.' },
		},
	},
};
