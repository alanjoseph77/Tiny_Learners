const fs=require('fs'),ts=require('typescript'),assert=require('node:assert/strict'),path=require('path'),vm=require('node:vm');
const f=path.join(__dirname,'../src/hdScenes.ts');
const js=ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const sandbox={exports:{},require:p=>{assert(fs.existsSync(path.resolve(path.dirname(f),p)));return p;}};
vm.runInNewContext(js,sandbox);
const {fitStage,HD_HITBOXES}=sandbox.exports;
const devices=[[640,360],[844,390],[932,430],[1024,768],[1280,800],[1366,1024],[1920,1080],[2400,1080]];
let count=0;
function check(r){assert(r[0]>=0&&r[1]>=0&&r[2]>0&&r[3]>0&&r[0]+r[2]<=100&&r[1]+r[3]<=100);count++;}
for(const page of Object.values(HD_HITBOXES))for(const r of Object.values(page)){if(Array.isArray(r[0]))r.forEach(check);else check(r);}
for(const [w,h] of devices){const stage=fitStage(w,h);assert.equal(stage.width,w);assert.equal(stage.height,h);for(const key of ['home','home2','home3']){const page=HD_HITBOXES[key];for(const r of page.cards){assert(r[2]*w/100>=44&&r[3]*h/100>=44);}for(const key of ['previous','next'])if(page[key]){const r=page[key];assert(r[2]*w/100>=32&&r[3]*h/100>=32);}}}
assert.equal(HD_HITBOXES.home.cards.length,4);
assert.equal(HD_HITBOXES.home2.cards.length,4);
assert.equal(HD_HITBOXES.home3.cards.length,1);
assert(HD_HITBOXES.home.next&&HD_HITBOXES.home2.previous&&HD_HITBOXES.home2.next&&HD_HITBOXES.home3.previous);
assert(!HD_HITBOXES.home.previous&&!HD_HITBOXES.home3.next);
const app=fs.readFileSync(path.join(__dirname,'../App.tsx'),'utf8');
assert(!app.includes('blurRadius={18}'));
assert(app.includes('resizeMode="stretch" resizeMethod="scale" style={[clay.scene,{width,height}]}'));
console.log(count+' artwork hitboxes, all 3 menu pages, and '+devices.length+' edge-to-edge phone/tablet viewport sizes validated.');
