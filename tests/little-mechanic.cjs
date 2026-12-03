const ts=require('typescript'),fs=require('fs'),assert=require('node:assert/strict'),Module=require('node:module'),path=require('node:path');
function load(p){const f=path.join(__dirname,'..',p),m=new Module(f,module);m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,f);return m.exports;}
const {round}=load('src/content.ts');
const {mechanicVehicleArt,originalChoiceArt}=load('src/originalArt.ts');
const names=['Car','Bus','Train','Sailboat','Aeroplane'],answers=['Wheel','Wheel','Wheel','Sail','Wing'];
for(let i=0;i<5;i++){
 const q=round(5,2,i);
 assert.equal(q.vehicle,names[i]);assert.equal(q.answer.label,answers[i]);
 const missing=mechanicVehicleArt(q.vehicle),fixed=mechanicVehicleArt(q.vehicle,true);
 assert(missing.includes('stroke-dasharray'));assert(!fixed.includes('stroke-dasharray'));assert(!missing.includes('undefined'));
 for(const a of q.choices)assert(originalChoiceArt(5,2,a.label,a.icon)[0].startsWith('<svg'));
}
const ui=fs.readFileSync(path.join(__dirname,'../src/games/LittleMechanic.tsx'),'utf8');
assert(ui.includes('hero:{flex:2.5'));assert(ui.includes('tray:{flex:1'));assert(ui.includes("maxWidth:64"));
const app=fs.readFileSync(path.join(__dirname,'../App.tsx'),'utf8');assert(app.includes('w===5&&g===2?<LittleMechanic'));
console.log('Little Mechanic: all five vehicles, missing/repaired art, correct parts and dedicated layout verified.');
