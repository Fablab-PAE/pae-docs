import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bits, drawing, section, length, stops, maxDepth, scale } from '../src/scripts/visualizations/bit-cut.ts';

const [, , flat, ball, vee] = bits;
const close = (a, b) => assert.ok(Math.abs(a-b) < 1e-8, `${a} ≠ ${b}`);
const inch = 25.4;

test('workshop boxes in photo order and sample widths', () => {
	assert.deepEqual(bits.map(b => [b.ref, length(b.diameter, 'in')]), [
		['04-096', '1/16 in'], ['04-100', '1/8 in'], ['04-110', '1/4 in'],
		['18-104', '1/4 in'], ['20-104', '1/2 in'],
	]);
	assert.equal(length(bits[0].diameter, 'mm'), '1,5875 mm');
	assert.equal(length(bits[0].diameter, 'mm', true), '1.5875 mm');
	for (const d of [inch/16, inch/8]) {
		assert.equal(length(section(flat, d), 'in'), '1/4 in');
		assert.equal(length(section(vee, d), 'in'), d === inch/16 ? '1/8 in' : '1/4 in');
	}
});

test('changing units preserves every physical setting, including off-grid depths', () => {
	for (const [from, to, initial, count] of [['in','mm',inch/8,72], ['mm','in',.1,289]]) {
		const original = stops(from, initial);
		assert.equal(original.length, count);
		for (const depth of original) {
			const converted = stops(to, depth);
			assert.ok(converted.every((v, i) => v > 0 && v <= maxDepth && (!i || v > converted[i-1])));
			const saved = converted[converted.indexOf(depth)];
			assert.equal(saved, depth);
			assert.deepEqual(stops(from, saved), original);
		}
	}
});

test('warn strictly above the catalogue height in either unit and cap the groove', () => {
	assert.deepEqual(bits.map(b => b.cuttingHeight), [6.35, 9.525, 25.4, 9.525, 11.1125]);
	for (const bit of bits) {
		for (const unit of ['in', 'mm']) {
			const values = stops(unit, inch/8);
			const index = values.indexOf(bit.cuttingHeight);
			assert.ok(index > 0 && index < values.length - 1);
			const before = drawing(bit, values[index-1], false);
			const exact = drawing(bit, values[index], false);
			const after = drawing(bit, values[index+1], false);
			assert.equal(before.over, false);
			assert.equal(exact.over, false);
			assert.equal(after.over, true);
			close(exact.d, scale*bit.cuttingHeight);
			close(after.d, exact.d);
			assert.equal(after.face, exact.face);
			assert.ok(after.target > after.d);
		}
	}
	assert.equal(length(flat.cuttingHeight,'in'), '1 in');
	assert.equal(length(stops('in', inch/8)[64], 'in'), '1 1/64 in');
	assert.equal(length(maxDepth,'in'), '1 1/8 in');
});

test('V point transitions to parallel walls at full diameter', () => {
	const r = vee.diameter/2;
	close(section(vee, r-1), vee.diameter-2);
	close(section(vee, r), vee.diameter);
	close(section(vee, r+1), vee.diameter);
	assert.match(drawing(vee, r+1, true).edge, /L-31.75 5L0 36.75L31.75 5/);
});

test('round nose joins its cylindrical sides continuously at the equator', () => {
	const r = ball.diameter / 2;
	close(section(ball, r), 2*r);
	close(section(ball, r+1), 2*r);
	for (const h of [.1, 1, 2, 3, r]) close((section(ball, h)/2)**2 + (r-h)**2, r**2);
});

test('entire slider range, both projections and intermediate stops', () => {
	for (const bit of bits) {
		assert.equal(section(bit, 0), 0);
		for (const d of [-1, maxDepth + .1, NaN, Infinity]) assert.throws(() => section(bit, d), RangeError);
		for (const d of [...stops('in', inch/8), ...stops('mm', .1)]) {
			const width = section(bit, d);
			assert.ok(width > 0 && width <= bit.diameter);
			const slice = drawing(bit, d, true);
			close(slice.width, width);
			close(slice.depth, d);
			for (const t of [0, .25, .5, 1]) {
				const view = drawing(bit, d, false, t);
				assert.equal(view.face, slice.face);
				assert.equal(view.edge, slice.edge);
				assert.doesNotMatch(JSON.stringify(view), /NaN|Infinity|null/);
				close(view.endX, t*62);
				close(view.endY, -t*82);
			}
		}
	}
});

test('the cutter stays visible through the groove up to the projected wood lip', () => {
	for (const bit of bits) {
		for (const depth of [inch/64, inch/8, bit.cuttingHeight]) {
			for (const t of [0, .125, .5, .9, 1]) {
				const { opening, w, endX, endY } = drawing(bit, depth, false, t);
				const lip = opening.match(/V([-0-9.]+)H([0-9.]+)L([0-9.]+) 0V158/);
				assert.ok(lip);
				close(+lip[1], endY);
				close(+lip[2], endX + w);
				close(+lip[3], w);
			}
		}
	}
});
