export const worlds = [
 ['Colours','🎈','Balloon Pop','Colour Matching','Colour Garage','Little Painter'],
 ['Animals','🐮','Find the Animal','Animal Sounds','Feed the Animals','Find the Baby'],
 ['Shapes','🔺','Find the Shape','Shape Box','Little Builder','Picture Puzzle'],
 ['Numbers','🔢','Apple Counting','Find the Number','Quantity Match','Number Train'],
 ['Alphabet','🔤','ABC Explorer','Find the Letter','Letter & Picture','Finger Tracing'],
 ['Vehicles','🚗','Find the Vehicle','Vehicle Sounds','Little Mechanic','Where They Travel'],
 ['Music','🎹','Little Piano','Little Drummer','Xylophone','Musical Sound Match'],
 ['My Little World','🍎','Fruits & Vegetables','My Body','Healthy Habits','Dress & Match'],
 ['Creative','🎨','Finger Painting','Picture Colouring','Sticker Art','Free Drawing']
] as const;
export const colours=['Red','Yellow','Blue','Green','Purple'];
export const inks=['#ee454b','#ffcd26','#2788ed','#55bb46','#ac59dd','#eb8d45'];
export const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
export const words=['Apple','Ball','Cat','Dog','Elephant','Fish','Grapes','Hat','Ice cream','Juice','Kite','Lion','Moon','Nest','Orange','Pear','Queen','Rabbit','Sun','Train','Umbrella','Van','Whale','Xylophone','Yo-yo','Zebra'];
export const icons=['🍎','⚽','🐱','🐶','🐘','🐟','🍇','🧢','🍦','🧃','🪁','🦁','🌙','🪺','🍊','🍐','👸','🐰','☀️','🚂','☂️','🚐','🐋','🎵','🪀','🦓'];
export const toys=[['balloon','Red balloon',1],['hat','Star hat',2],['ball','Beach ball',2],['bear','Teddy bear',3],['car','Toy car',3],['tree','Garden tree',4],['train','Toy train',5],['house','Playhouse',8]] as const;
export type Choice={label:string;icon:string;color?:string};
export type Round={prompt:string;answer:Choice;choices:Choice[];feature?:string;vehicle?:string;sound?:string;feedback:string};
const make=(labels:string[],symbols:string[]):Choice[]=>labels.map((label,i)=>({label,icon:symbols[i]}));
const c=make(colours,['●','●','●','●','●']).map((x,i)=>({...x,color:inks[i]}));
const animals=make(['Cow','Sheep','Duck','Cat','Dog'],['🐄','🐑','🦆','🐈','🐕']);
const shapes=make(['Circle','Square','Triangle','Rectangle','Star'],['●','■','▲','▬','★']);
const nums=make(['1','2','3','4','5'],['1','2','3','4','5']);
const vehicles=make(['Car','Bus','Train','Sailboat','Aeroplane'],['🚗','🚌','🚂','⛵','✈️']);
const instruments=make(['Piano','Drum','Xylophone'],['🎹','🥁','🎵']);
const alpha=make(letters,letters);
export function shuffle<T>(a:readonly T[]):T[]{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
export function round(w:number,g:number,i:number):Round{let list:Choice[]=c, index=i%5,prompt='',feature='',vehicle:string|undefined,sound:string|undefined;
 if(w===0){prompt=`Find the ${c[index].label.toLowerCase()} ${g===0?'balloon':g===2?'car':'colour'}.`;list=c.map(x=>({...x,icon:g===0?'●':g===2?'🚗':g===3?'✿':'●'}));}
 if(w===1){list=animals;prompt=`Find the ${animals[index].label}.`;if(g===1)prompt=`Which animal says ${['moo','baa','quack','meow','woof'][index]}?`;if(g===2){feature=animals[index].icon;list=make(['Grass','Hay','Peas','Fish','Dog food'],['🌿','🌾','🫛','🐟','🥣']);prompt=`What food can we give the ${animals[index].label}?`;}if(g===3){feature=animals[index].icon;list=make(['Calf','Lamb','Duckling','Kitten','Puppy'],['🐄','🐑','🐤','🐱','🐶']);prompt=`Find the baby of the ${animals[index].label}.`;}}
 if(w===2){list=shapes;feature=g>0?shapes[index].icon:'';prompt=g===0?`Find the ${shapes[index].label}.`:`Match the ${shapes[index].label} to its outline.`;}
 if(w===3){list=nums;prompt=`Find number ${index+1}.`;if(g===2){feature=String(index+1);list=nums.map((x,k)=>({...x,icon:'🍎'.repeat(k+1)}));prompt=`Find ${index+1} apples.`;}if(g===3){feature=[1,2,3,4,5].map((n,k)=>k===index?'?':n).join('  ');prompt='Which number is missing?';}}
 if(w===4){index=(i*5)%26;list=g===2?make(words,icons):alpha;prompt=g===2?`Find ${letters[index]} for ${words[index]}.`:`Find letter ${letters[index]}.`;}
 if(w===5){list=vehicles;prompt=`Find the ${vehicles[index].label}.`;if(g===1)prompt=`Which vehicle makes this sound: ${['beep beep','honk honk','choo choo','water splashing','engine roar'][index]}?`;if(g===2){vehicle=vehicles[index].label;feature=vehicles[index].icon;list=make(['Wheel','Wing','Sail'],['◉','✈️','⛵']);index=[0,0,0,2,1][index];prompt='Which part belongs to this vehicle?';}if(g===3){feature=vehicles[index].icon;prompt=`Where does the ${vehicles[index].label} travel?`;list=make(['Land','Water','Air'],['🛣️','🌊','☁️']);index=[0,0,0,1,2][index];}}
 if(w===6){index=i%3;list=instruments;sound=['mipiano','midrum','mixylo'][index];prompt='Listen. Which instrument is playing?';}
 if(w===7){if(g===0){list=make(['Apple','Banana','Orange','Grapes','Strawberry','Carrot','Broccoli','Tomato','Corn','Bell pepper'],['🍎','🍌','🍊','🍇','🍓','🥕','🥦','🍅','🌽','🫑']);index=(i*3)%list.length;prompt=`Find the ${list[index].label}.`;}if(g===1){list=make(['Eyes','Ear','Nose','Mouth','Hand','Foot'],['👀','👂','👃','👄','✋','🦶']);index=i%6;prompt=`Find your ${list[index].label}.`;}if(g===2){list=make(['Wet hands','Soap','Rub hands','Rinse','Dry hands','Toothbrush','Toothpaste','Brush teeth','Spit out'],['💧','🧼','🤲','🚰','🧻','🪥','🪥','🦷','💧']);index=i%9;prompt=`${i<5?'Handwashing':'Toothbrushing'}: choose step ${(i<5?i:i-5)+1}, ${list[index].label}.`;}if(g===3){list=make(['Umbrella','Sun hat','Coat','Shoes','Pyjamas'],['☂️','👒','🧥','👟','👕']);prompt=['What do we use in rain?','What protects your head from sun?','What keeps you warm?','What goes on your feet?','What do you wear to bed?'][index];}}
 const answer=list[index];return {prompt,answer,feature,vehicle,sound,feedback:`Yes! ${answer.label}. Well done!`,choices:shuffle([answer,...shuffle(list.filter(x=>x!==answer)).slice(0,2)])};}
