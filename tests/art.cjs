const ts=require('typescript'),fs=require('fs'),assert=require('node:assert/strict'),Module=require('node:module'),path=require('node:path');
const f=path.join(__dirname,'../src/originalArt.ts'), m=new Module(f,module);
const result=ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020},reportDiagnostics:true});
assert.equal(result.diagnostics?.filter(x=>x.category===ts.DiagnosticCategory.Error).length,0);
m._compile(result.outputText,f);
const {originalMenuArt,originalWorldArt,originalChoiceArt}=m.exports;
let n=0;
function check(items){assert(items.length>0);for(const x of items){assert(x.startsWith('<svg'),x.slice(0,80));assert(x.endsWith('</svg>'));assert(!x.includes('undefined'));assert(!/<script|<foreignObject|<iframe/i.test(x));n++;}}
for(let w=0;w<9;w++)for(let g=0;g<4;g++)check(originalMenuArt(w,g));
for(let w=5;w<9;w++)check(originalWorldArt(w));
for(const [w,g,l] of [[0,0,'Red'],[1,0,'Cow'],[1,3,'Kitten'],[2,0,'Circle'],[3,2,'5'],[4,1,'Z'],[5,0,'Aeroplane'],[5,2,'Wheel'],[6,3,'Xylophone'],[7,0,'Bell pepper'],[7,2,'Brush teeth']])check(originalChoiceArt(w,g,l,''));
console.log(n+' SVG instances validated across all 36 menu cards and representative learning objects.');
