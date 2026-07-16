#!/usr/bin/env node
// Validate every pack in packs/ against the format rules the app's importer
// actually enforces. No dependencies — structural checks, not full JSON Schema.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

let failures = 0;
const fail = (file, msg) => {
	console.error(`✗ ${file}: ${msg}`);
	failures++;
};

const files = readdirSync('packs').filter((f) => f.endsWith('.json'));
if (!files.length) {
	console.error('No packs found in packs/');
	process.exit(1);
}

for (const file of files) {
	const failuresBefore = failures;
	let pack;
	try {
		pack = JSON.parse(readFileSync(join('packs', file), 'utf8'));
	} catch (err) {
		fail(file, `invalid JSON: ${err.message}`);
		continue;
	}

	if (typeof pack.version !== 'string') fail(file, 'missing "version" (string)');
	if (typeof pack.title !== 'string' || !pack.title.trim()) fail(file, 'missing top-level "title" (required for listing)');
	if (typeof pack.description !== 'string' || !pack.description.trim()) fail(file, 'missing top-level "description" (required for listing)');
	if (!Array.isArray(pack.replies) || pack.replies.length === 0) {
		fail(file, '"replies" must be a non-empty array');
		continue;
	}

	const tagIds = new Set();
	for (const [i, tag] of (pack.tags ?? []).entries()) {
		if (!Number.isInteger(tag.id)) fail(file, `tags[${i}]: "id" must be an integer`);
		if (typeof tag.title !== 'string' || !tag.title.trim()) fail(file, `tags[${i}]: "title" must be a non-empty string`);
		if (tag.color_index !== undefined && !(Number.isInteger(tag.color_index) && tag.color_index >= 0 && tag.color_index <= 19))
			fail(file, `tags[${i}]: "color_index" must be an integer 0–19`);
		if (tagIds.has(tag.id)) fail(file, `tags[${i}]: duplicate tag id ${tag.id}`);
		tagIds.add(tag.id);
	}

	for (const [i, r] of pack.replies.entries()) {
		if (typeof r.title !== 'string' || !r.title.trim()) fail(file, `replies[${i}]: "title" must be a non-empty string`);
		if (typeof r.text !== 'string' || !r.text.trim()) fail(file, `replies[${i}]: "text" must be a non-empty string`);
		if (r.type !== undefined && r.type !== 'text') fail(file, `replies[${i}]: "type" must be "text"`);
		if (r.group !== undefined && !tagIds.has(r.group)) fail(file, `replies[${i}]: "group" ${r.group} matches no tag id`);
		for (const id of r.tag_ids ?? []) {
			if (!tagIds.has(id)) fail(file, `replies[${i}]: tag_ids contains ${id}, which matches no tag id`);
		}
	}

	if (failures === failuresBefore) console.log(`✓ ${file} (${pack.replies.length} replies, ${(pack.tags ?? []).length} tags)`);
}

if (failures) {
	console.error(`\n${failures} problem(s) found.`);
	process.exit(1);
}
console.log('\nAll packs valid.');
