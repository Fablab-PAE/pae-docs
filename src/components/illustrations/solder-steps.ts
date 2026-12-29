// "How do you make a good solder joint?": facts and geometry, with no page access. Used when the
// site is built, in the browser and in tests. Times and amounts: "Soldering is easy" (Mitch Altman,
// Andie Nordgren, Jeff Keyzer): heat about 1 s, add 1 to 3 mm of solder, keep the tip 1 s more.
export type Step = 'heat' | 'add' | 'wait' | 'cool' | 'done';
export const start = 1.5; // s: the first picture already shows the tip, the wire and the solder
export const end = 5; // s
export const pause = 1.5; // s: in a loop, how long the finished joint stays before the next round

// The cut, in drawing units (not to scale). The joint is at x = 0, the top of the pad at y = 0, up is minus.
export const pad = 19; // half width
export const hole = 9;
export const pin = 5;
export const pinHeight = 40;
export const pitch = 50;

const ramp = (t: number, from: number, to: number) => Math.min(1, Math.max(0, (t - from) / (to - from)));

export function stepAt(t: number): Step {
	return t >= end ? 'done' : t >= 3 ? 'cool' : t >= 2 ? 'wait' : t >= 1 ? 'add' : 'heat';
}

/** Everything that moves. `tip` and `wire`: how far each is from the joint (0 = touching). */
export function stateAt(t: number) {
	const added = ramp(t, 1, 2), spread = ramp(t, 2, 3);
	return {
		heat: t <= 3 ? ramp(t, 0, 1) : 1 - ramp(t, 3, 4.5),
		tip: ramp(t, 3, 3.5) * 160,
		wire: t < 1 ? (1 - t) * 30 : ramp(t, 2, 2.6) * 200,
		solder: {
			width: added ? hole + added * (pad - hole - 6) + spread * 6 : 0,
			height: added * 19 + spread * 7,
		},
	};
}

/** Move on by `dt` seconds. In a loop, the finished joint stays `pause` seconds, then it starts again. */
export function advance({ time, rest }: { time: number; rest: number }, dt: number, loop: boolean) {
	if (time < end) {
		time = Math.min(end, time + dt);
		return { time, rest: 0, playing: loop || time < end };
	}
	if (!loop) return { time, rest: 0, playing: false };
	rest += dt;
	return rest < pause ? { time, rest, playing: true } : { time: 0, rest: 0, playing: true };
}

/** The volcano seen from the side: hollow slopes from the pad up to the pin. */
export function volcano(width: number, height: number, half = pin) {
	const bend = half + (width - half) * 0.22;
	return `M${-width} 0Q${-bend} ${-height * 0.12} ${-half} ${-height}H${half}Q${bend} ${-height * 0.12} ${width} 0Z`;
}

export const seconds = (t: number, lang: 'fr' | 'en') =>
	t.toFixed(1).replace('.', lang === 'fr' ? ',' : '.') + ' s';

export const texts = {
	fr: {
		title: 'Comment faire une bonne soudure ?',
		side: 'Vue de côté, en coupe', back: 'Dos de la plaque',
		time: 'Temps', loop: 'En boucle', tip: 'Panne', solder: 'Étain', pin: 'Broche', pad: 'Pastille', module: 'ESP32',
		steps: {
			heat: 'Chauffer : la panne touche la pastille et la broche, environ 1 seconde.',
			add: 'Ajouter 1 à 3 mm d’étain contre la pastille et la broche chaudes.',
			wait: 'Retirer l’étain. Garder la panne 1 seconde de plus : l’étain s’étale.',
			cool: 'Retirer la panne. Ne rien bouger pendant que l’étain durcit.',
			done: 'Terminé : un petit volcan brillant entoure la broche.',
		},
	},
	en: {
		title: 'How do you make a good solder joint?',
		side: 'Side view, cut open', back: 'Back of the board',
		time: 'Time', loop: 'Loop', tip: 'Iron tip', solder: 'Solder', pin: 'Pin', pad: 'Pad', module: 'ESP32',
		steps: {
			heat: 'Heat: the tip touches both the pad and the pin, for about 1 second.',
			add: 'Add 1 to 3 mm of solder against the hot pad and pin.',
			wait: 'Take the solder away. Keep the tip 1 second more: the solder spreads.',
			cool: 'Take the tip away. Keep everything still while the solder hardens.',
			done: 'Done: a small shiny volcano surrounds the pin.',
		},
	},
};
