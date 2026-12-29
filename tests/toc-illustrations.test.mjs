import { test } from 'node:test';
import assert from 'node:assert/strict';
import { illustratedSections } from '../src/scripts/toc-illustrations.ts';

const h = (slug) => ({ slug });
const picture = { illustration: true };

test('the section of an illustration is the nearest heading above it', () => {
	assert.deepEqual(illustratedSections([h('a'), h('b'), picture, h('c')]), ['b']);
});

test('several illustrations: each section once, in page order', () => {
	assert.deepEqual(illustratedSections([h('a'), picture, picture, h('b'), h('c'), picture]), ['a', 'c']);
});

test('no illustration, or one above every heading: nothing', () => {
	assert.deepEqual(illustratedSections([h('a'), h('b')]), []);
	assert.deepEqual(illustratedSections([picture, h('a')]), []);
	assert.deepEqual(illustratedSections([]), []);
});
