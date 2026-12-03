// Pure state and geometry for the native picture-colouring activity.
export const COLOURS=['#ee454b','#ffcd26','#2788ed','#55bb46','#ac59dd','#eb8d45'] as const;
export const COLOUR_NAMES=['Red','Yellow','Blue','Green','Purple','Orange'] as const;
export const REGION_COUNT=7;
export type PictureState={ink:number;fills:Record<number,string>;history:Record<number,string>[]};
export type PictureAction={type:'select';index:number}|{type:'paint';region:number}|{type:'undo'}|{type:'clear'};
export const initialPicture:PictureState={ink:0,fills:{},history:[]};
export function pictureReducer(state:PictureState,action:PictureAction):PictureState{
 switch(action.type){
  case 'select': return Number.isInteger(action.index)&&action.index>=0&&action.index<COLOURS.length?{...state,ink:action.index}:state;
  case 'paint': {
   if(!Number.isInteger(action.region)||action.region<0||action.region>=REGION_COUNT)return state;
   const color=COLOURS[state.ink];if(state.fills[action.region]===color)return state;
   return {...state,fills:{...state.fills,[action.region]:color},history:[...state.history,state.fills]};
  }
  case 'undo': return state.history.length?{...state,fills:state.history[state.history.length-1],history:state.history.slice(0,-1)}:state;
  case 'clear': return Object.keys(state.fills).length?{...state,fills:{},history:[...state.history,state.fills]}:state;
 }
}
export function flowerLayout(width:number,height:number){
 const size=Math.max(0,Math.min(width,height)-8);
 const unit=size/200, radius=30*unit, orbit=64*unit;
 const cx=width/2,cy=height/2;
 const regions=Array.from({length:6},(_,i)=>{
 const angle=-Math.PI/2+i*Math.PI/3;
 return {id:i,x:cx+Math.cos(angle)*orbit,y:cy+Math.sin(angle)*orbit,radius};
 });
 return [...regions,{id:6,x:cx,y:cy,radius:29*unit}];
}
export function canFinish(state:PictureState){return Object.keys(state.fills).length>0;}
