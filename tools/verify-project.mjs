import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
process.chdir(root);
const report={schema_version:1,started_at:new Date().toISOString(),runtime:process.version,baseline_commit:spawnSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).stdout.trim(),scope:'Syntax, generated drift, requirement register and discovered Node suites. Not browser/physical-device E2E.',checks:[]};
let failed=false;
function run(label,program,args){
 const start=Date.now();
 const r=spawnSync(program,args,{encoding:'utf8',timeout:120000,maxBuffer:8*1024*1024});
 const item={label,command:[program,...args],exit_code:r.status,seconds:(Date.now()-start)/1000,stdout:r.stdout||'',stderr:r.stderr||'',error:r.error?.message||null};
 report.checks.push(item);
 if(r.status!==0){failed=true;console.error(`FAIL ${label}\n${item.stdout}${item.stderr}${item.error||''}`)}else console.log(`PASS ${label}`);
 return r;
}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)])}
const syntaxFiles=[...walk('src/js'),...walk('server'),...walk('tools'),...walk('tests')].filter(f=>/\.(mjs|js)$/.test(f)).sort();
for(const f of syntaxFiles)run(`syntax ${f}`,process.execPath,['--check',f]);
run('capability register and generated matrix',process.execPath,['tools/build-capability-matrix.mjs','--check']);
const generated=['private-duel-alpha.html','multiplayer-alpha.html'];
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const before=Object.fromEntries(generated.map(f=>[f,hash(f)]));
const build=run('alpha build','python3',['tools/build_duel_modes_alpha.py']);
const after=Object.fromEntries(generated.map(f=>[f,hash(f)]));
const drift=build.status!==0||generated.some(f=>before[f]!==after[f]);
report.checks.push({label:'generated artifacts have no drift',exit_code:drift?1:0,before,after});
if(drift){failed=true;console.error('FAIL generated HTML changed during rebuild; inspect and commit intentional generated output.')}else console.log('PASS generated artifacts have no drift');
const suites=walk('tests').filter(f=>/^test-.*\.mjs$/.test(path.basename(f))).sort();
if(!suites.length)throw Error('No test suites discovered');
for(const suite of suites)run(suite,process.execPath,[suite]);
report.suites=suites.length;report.syntax_files=syntaxFiles.length;report.finished_at=new Date().toISOString();report.passed=!failed;
const i=process.argv.indexOf('--report');
if(i!==-1){
 const dest=process.argv[i+1];if(!dest)throw Error('--report needs a file path');
 const full=path.resolve(dest);if(!full.startsWith(root+path.sep))throw Error('Report must be inside repository');
 fs.mkdirSync(path.dirname(full),{recursive:true});fs.writeFileSync(full,JSON.stringify(report,null,2)+'\n');
}
console.log(`${failed?'FAIL':'PASS'} project verification: ${suites.length} Node suites, ${syntaxFiles.length} syntax checks, build drift and matrix. No browser/device claim.`);
process.exitCode=failed?1:0;
