import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {match,normalize,toggle} from '../src/model.mjs';
const {entries}=JSON.parse(await readFile(new URL('../src/content.json',import.meta.url)));const ids=entries.map(e=>e.slug);
assert.equal(match(entries).length,4);assert.deepEqual(match(entries,'Winter','Threshold').map(e=>e.slug),['winter-threshold']);assert.deepEqual(match(entries,'Rain','Light'),[]);assert.deepEqual(match(entries,'','',' RAIN ').map(e=>e.slug),['edge-in-rain']);assert.deepEqual(normalize(['winter-court','winter-court','bad',17],ids),['winter-court']);assert.deepEqual(toggle(['winter-court'],'winter-court',ids),[]);assert.deepEqual(toggle([],'edge-in-rain',ids),['edge-in-rain']);assert.deepEqual(toggle([],'bad',ids),[]);console.log('PASS filter intersection, empty/query, strict IDs, deduplication and toggle.');
