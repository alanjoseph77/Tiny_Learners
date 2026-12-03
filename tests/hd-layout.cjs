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
for(const [w,h] of devices){const stage=fitStage(w,h);assert(stage.width<=w+.001&&stage.height<=h+.001);assert(Math.abs(stage.width/stage.height-1672/941)<.00001);}
console.log(count+' artwork hitboxes and '+devices.length+' phone/tablet viewport sizes validated.');
