import fs from 'node:fs';
import assert from 'node:assert/strict';
const input='docs/project/requirements.json';
const output='docs/project/CAPABILITIES.md';
const data=JSON.parse(fs.readFileSync(input,'utf8'));
const statuses=Object.keys(data.status_definitions);
const ids=new Set();
for(const r of data.requirements){
  assert.match(r.id,/^[A-Z][A-Z0-9]*-\d{2}$/);
  assert.ok(!ids.has(r.id),`duplicate requirement ${r.id}`);ids.add(r.id);
  assert.ok(statuses.includes(r.status),`unknown status ${r.id}`);
  assert.match(r.priority,/^P[0-3]$/);assert.match(r.milestone,/^M[0-5]$/);
  for(const key of ['capability','origin','source','evidence','acceptance'])assert.ok(typeof r[key]==='string'&&r[key].trim(),`${r.id} missing ${key}`);
  assert.ok(fs.existsSync(r.source),`${r.id} source path missing: ${r.source}`);
}
const escape=s=>s.replaceAll('|','\\|').replaceAll('\n',' ');
let text='# Capability matrix\n\nGenerated from [requirements.json](requirements.json). Edit that register and run `node tools/build-capability-matrix.mjs`; do not maintain a second status source.\n\n';
text+=`Audit date: ${data.audit_date} (${data.timezone}). Baseline: \`${data.baseline_commit}\`. ${data.requirements.length} requirements.\n\n`;
text+='## Status definitions and counts\n\n| Status | Count | Meaning |\n|---|---:|---|\n';
for(const status of statuses)text+=`| ${status} | ${data.requirements.filter(r=>r.status===status).length} | ${escape(data.status_definitions[status])} |\n`;
text+='\nVerified applies to the stated evidence slice. Human-reported phone connectivity and deterministic VM contracts are distinct evidence; neither establishes every full-match/device scenario. Deferred features remain visible but do not block private v1.\n\n';
for(const group of [...new Set(data.requirements.map(r=>r.id.split('-')[0]))]){
 text+=`## ${group}\n\n| ID / priority / milestone | Capability | State | Evidence and origin | Acceptance / remaining scope |\n|---|---|---|---|---|\n`;
 for(const r of data.requirements.filter(r=>r.id.startsWith(group+'-')))text+=`| ${r.id} · ${r.priority} · ${r.milestone} | ${escape(r.capability)} | ${r.status} | ${escape(r.evidence)}. Origin: ${escape(r.origin)}. [Source](../../${r.source}) | ${escape(r.acceptance)} |\n`;
 text+='\n';
}
if(process.argv.includes('--check'))assert.equal(fs.readFileSync(output,'utf8'),text,'capability matrix is stale; regenerate it');
else fs.writeFileSync(output,text);
console.log(`PASS capability register: ${ids.size} unique IDs; matrix ${process.argv.includes('--check')?'current':'generated'}`);
