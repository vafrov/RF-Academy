import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {evaluateLab,models} from './analytical.mjs';
const all=[];for(let n=1;n<=16;n++)all.push(...JSON.parse(readFileSync(new URL(`../chapters/chapter-${n}/labs.json`,import.meta.url),'utf8')));
const finite=o=>{if(typeof o==='number')assert(Number.isFinite(o));else if(o&&typeof o==='object')Object.values(o).forEach(finite)};
let checks=0;
for(const lab of all){const defaults=Object.fromEntries(lab.controls.map(x=>[x.key,x.default]));const base=evaluateLab(lab.modelId,defaults);const {metric,expected,absoluteTolerance}=lab.benchmark;assert(typeof base.metrics[metric]==='number',lab.id);assert(Math.abs(base.metrics[metric]-expected)<=absoluteTolerance,`${lab.id}: ${metric} ${base.metrics[metric]} expected ${expected}`);checks++;finite(base);
 for(const ctl of lab.controls){for(const value of [ctl.min,ctl.max]){const out=evaluateLab(lab.modelId,{...defaults,[ctl.key]:value});finite(out);checks++;} }
 // Check all-min and all-max combinations as additional smoke tests.
 for(const end of ['min','max']){finite(evaluateLab(lab.modelId,Object.fromEntries(lab.controls.map(x=>[x.key,x[end]]))));checks++;}
}
assert.equal(all.length,Object.keys(models).length);
const a=evaluateLab('efficiency',{s11:-10,eta:.7,incident:1,D:2}).metrics;assert(Math.abs(a.reflected_W+a.radiated_W+a.loss_W-1)<1e-12);
assert.equal(evaluateLab('active',{diag:.2,cross:.3,phase:180}).metrics.TARC.toFixed(9),'0.100000000');
assert.equal(evaluateLab('smith',{R:50,X:0,length:.25}).metrics.returnLoss_dB,null);
assert.equal(evaluateLab('twoRay',{a:1,phase:180}).metrics.relative_dB,null);
assert.equal(evaluateLab('boundary',{er:1}).metrics.T,1);
assert.equal(evaluateLab('trade',{p1:20,p2:17,d1:4,d2:0,limit:3}).metrics.meetsConstraint,false);
console.log(`${all.length} model benchmarks and ${checks-all.length} finite-output edge checks passed; 6 additional invariant checks passed.`);
