const fs=require('fs'),ts=require('typescript'),assert=require('node:assert/strict'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../src/games/pictureColouringModel.ts'),'utf8');
const moduleContext={exports:{}};
vm.runInNewContext(ts.transpileModule(src,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,moduleContext);
const {pictureReducer:R,initialPicture,COLOURS,flowerLayout,canFinish}=moduleContext.exports;
let s=initialPicture;
assert(!canFinish(s));assert.equal(R(s,{type:'undo'}),s);assert.equal(R(s,{type:'paint',region:7}),s);
for(let i=0;i<7;i++){s=R(s,{type:'select',index:i%6});s=R(s,{type:'paint',region:i});assert.equal(s.fills[i],COLOURS[i%6]);}
assert.equal(Object.keys(s.fills).length,7);assert(canFinish(s));
const full=s;s=R(s,{type:'select',index:4});s=R(s,{type:'paint',region:0});assert.equal(s.fills[0],COLOURS[4]);assert.equal(R(s,{type:'paint',region:0}),s);
s=R(s,{type:'undo'});assert.equal(s.fills[0],full.fills[0]);s=R(s,{type:'clear'});assert(!canFinish(s));s=R(s,{type:'undo'});assert.equal(Object.keys(s.fills).length,7);
for(let i=0;i<7;i++)s=R(s,{type:'undo'});assert(!canFinish(s));assert.equal(s.history.length,0);assert.equal(Object.keys(initialPicture.fills).length,0);
for(const [w,h] of [[200,100],[320,140],[400,220],[720,450],[900,300]]){
 const rs=flowerLayout(w,h);assert.equal(rs.length,7);
 for(const a of rs){assert(a.radius>0);assert(a.x-a.radius>=0&&a.y-a.radius>=0&&a.x+a.radius<=w&&a.y+a.radius<=h);for(const b of rs)if(a.id!==b.id)assert(Math.hypot(a.x-b.x,a.y-b.y)>=a.radius+b.radius-1e-6);}
}
const screen=fs.readFileSync(path.join(__dirname,'../src/games/PictureColouring.tsx'),'utf8');assert(screen.includes('onPress={()=>dispatch({type:\'paint\',region:r.id})}'));assert(!screen.includes('<Svg'));
console.log('Picture colouring: all 7 regions, 6 colours, recolour, undo, clear, finish eligibility and 5 responsive geometry cases passed.');
