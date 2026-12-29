import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as steps from '../src/components/illustrations/solder-steps.ts';
import * as shape from '../src/components/illustrations/solder-shape.ts';

const times = Array.from({ length: steps.end * 10 + 1 }, (_, i) => i / 10);

test('solder steps: heat, add, wait, cool, done, in that order', () => {
	assert.deepEqual([0, 0.5, 1.5, 2.5, 3.5, 5].map(steps.stepAt), ['heat', 'heat', 'add', 'wait', 'cool', 'done']);
	assert.equal(steps.stepAt(steps.start), 'add'); // the first picture already shows all the parts
});

test('solder steps: solder comes only while it is added, spreads while the tip stays, never shrinks', () => {
	let last = steps.stateAt(0);
	assert.equal(last.solder.height, 0);
	for (const t of times) {
		const now = steps.stateAt(t);
		assert.ok(now.solder.height >= last.solder.height && now.solder.width >= last.solder.width, `t=${t}`);
		if (t <= 1) assert.equal(now.solder.height, 0);
		if (t > 3) assert.deepEqual(now.solder, last.solder); // nothing moves once the tip is gone
		last = now;
	}
	assert.equal(last.solder.width, steps.pad); // the volcano covers the whole pad...
	assert.ok(last.solder.height < steps.pinHeight); // ...and leaves the end of the pin out
	assert.ok(steps.stateAt(2).solder.width < steps.pad); // the last second is needed
});

test('solder steps: the tip touches from 0 to 3 s, the wire only from 1 to 2 s', () => {
	for (const t of times) {
		const { tip, wire } = steps.stateAt(t);
		assert.equal(tip === 0, t <= 3, `tip at ${t}`);
		assert.equal(wire === 0, t >= 1 && t <= 2, `wire at ${t}`);
	}
});

test('solder shapes: volcano, bare pad, ball, bridge and gap are what their names say', () => {
	const { good, little, much, bridge, cold } = shape.shapes;
	assert.ok(good.covers && good.pinOut && !good.reachesNext);
	assert.ok(!little.covers && little.pinOut);
	assert.ok(much.covers && !much.pinOut && !much.reachesNext);
	assert.ok(bridge.reachesNext);
	assert.ok(!cold.covers);
	// The drawn outlines say the same as the facts (absolute M L C Q S V H Z paths)
	for (const [name, { side, covers, pinOut, reachesNext }] of Object.entries(shape.shapes)) {
		const xs = [], ys = [];
		for (const [, letter, list] of side.matchAll(/([MLCQSH])([^A-Z]*)/g)) {
			const numbers = (list.match(/-?[\d.]+/g) ?? []).map(Number);
			if (letter === 'H') xs.push(...numbers);
			else numbers.forEach((n, i) => (i % 2 ? ys : xs).push(n));
		}
		const onPad = Math.max(...ys) === 0 && Math.max(...xs) >= shape.pad;
		assert.equal(onPad, covers, name);
		assert.equal(Math.min(...ys) > -shape.pinHeight, pinOut, name);
		assert.equal(Math.min(...xs) <= shape.pad - shape.pitch, reachesNext, name);
	}
	assert.deepEqual(Object.keys(shape.shapes), ['good', 'little', 'much', 'bridge', 'cold']);
});

test('solder texts: every step and every shape has its own words, in French and English', () => {
	const all = [];
	for (const lang of ['fr', 'en']) {
		for (const s of ['heat', 'add', 'wait', 'cool', 'done']) all.push(steps.texts[lang].steps[s]);
		for (const s of Object.keys(shape.shapes)) all.push(shape.texts[lang].shapes[s].advice);
	}
	assert.ok(all.every((text) => text?.length > 20));
	assert.equal(new Set(all).size, 20);
	assert.match(shape.texts.fr.shapes.good.advice, /volcan/i);
	assert.match(shape.texts.en.shapes.good.advice, /volcano/i);
	assert.equal(steps.seconds(1.5, 'fr'), '1,5 s');
	assert.equal(steps.seconds(1.5, 'en'), '1.5 s');
});

test('solder steps: in a loop, the finished joint stays a moment, then it starts again; without, it stops', () => {
	const run = (loop, seconds) => {
		let now = { time: 0, rest: 0, playing: true };
		const seen = [];
		for (let i = 0; i < seconds * 10 && now.playing; i++) seen.push(now = steps.advance(now, 0.1, loop));
		return seen;
	};
	const once = run(false, 20);
	assert.equal(once.at(-1).time, steps.end);
	assert.equal(once.at(-1).playing, false);
	assert.ok(Math.abs(once.length - steps.end * 10) <= 1);
	const looped = run(true, 20);
	assert.ok(looped.every((s) => s.playing));
	const finished = looped.filter((s) => s.time === steps.end).length;
	assert.ok(finished >= 2 * steps.pause * 10, 'the finished joint is shown at the end of each round');
	assert.ok(looped.filter((s, i) => i && s.time < looped[i - 1].time).length >= 2, 'it starts again');
	// Loop turned off while the finished joint is shown: it stops there
	assert.deepEqual(steps.advance({ time: steps.end, rest: 0.5 }, 0.1, false), { time: steps.end, rest: 0, playing: false });
});
