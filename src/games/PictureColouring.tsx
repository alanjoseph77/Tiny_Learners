import React,{useReducer,useState,useRef} from 'react';
import {View,Text,Pressable,StyleSheet} from 'react-native';
import {COLOURS,COLOUR_NAMES,initialPicture,pictureReducer,flowerLayout,canFinish,REGION_COUNT} from './pictureColouringModel';
export function PictureColouring({onFinish}:{onFinish:()=>void}){
 const [state,dispatch]=useReducer(pictureReducer,initialPicture);
 const [size,setSize]=useState({width:0,height:0});
 const finished=useRef(false);
 const count=Object.keys(state.fills).length;
 const regions=flowerLayout(size.width,size.height);
 const action=(label:string,enabled:boolean,press:()=>void,green=false)=><Pressable accessibilityRole="button" accessibilityLabel={label} disabled={!enabled} onPress={press} style={({pressed})=>[styles.action,green&&styles.finish,!enabled&&styles.disabled,pressed&&{opacity:.8}]}><Text adjustsFontSizeToFit numberOfLines={1} style={styles.actionText}>{label}</Text></Pressable>;
 return <View style={styles.root}>
  <View style={styles.work}>
   <View style={styles.palette} accessibilityLabel="Colour palette">
    {COLOURS.map((color,index)=><Pressable key={color} accessibilityRole="button" accessibilityLabel={COLOUR_NAMES[index]} accessibilityState={{selected:state.ink===index}} onPress={()=>dispatch({type:'select',index})} style={({pressed})=>[styles.swatch,{backgroundColor:color,borderColor:state.ink===index?'#254a65':'#fff8e9'},pressed&&{opacity:.75}]}>{state.ink===index&&<Text style={[styles.check,{color:index===1?'#574315':'white'}]}>✓</Text>}</Pressable>)}
   </View>
   <View style={styles.paper} onLayout={e=>{const {width,height}=e.nativeEvent.layout;setSize(old=>old.width===width&&old.height===height?old:{width,height});}}>
    {size.width>0&&size.height>0&&regions.map(r=><Pressable key={r.id} accessibilityRole="button" accessibilityLabel={r.id===6?'Flower centre':'Flower petal '+(r.id+1)} accessibilityHint="Fills this part with the selected colour" onPress={()=>dispatch({type:'paint',region:r.id})} style={({pressed})=>[styles.petal,{left:r.x-r.radius,top:r.y-r.radius,width:r.radius*2,height:r.radius*2,borderRadius:r.radius,borderWidth:Math.max(1.5,r.radius*.07),backgroundColor:state.fills[r.id]||'#fff9e5'},pressed&&{transform:[{scale:.95}]}]}><View pointerEvents="none" style={styles.gloss}/></Pressable>)}
   </View>
  </View>
  <View style={styles.toolbar}>
   {action('Undo',state.history.length>0,()=>dispatch({type:'undo'}))}
   {action('Clear',count>0,()=>dispatch({type:'clear'}))}
   <Text style={styles.progress} accessibilityLiveRegion="polite" numberOfLines={1}>{count}/{REGION_COUNT}</Text>
   {action('✓ Finish',canFinish(state),()=>{if(finished.current)return;finished.current=true;onFinish();},true)}
  </View>
 </View>;
}
const styles=StyleSheet.create({
 root:{flex:1,minHeight:0,gap:5},
 work:{flex:1,minHeight:0,flexDirection:'row',gap:7},
 palette:{width:'20%',maxWidth:126,minWidth:54,flexDirection:'row',flexWrap:'wrap',alignContent:'stretch',justifyContent:'space-evenly',backgroundColor:'#f2ddad',borderRadius:13,padding:3},
 swatch:{width:'46%',height:'30%',borderWidth:3,borderRadius:14,alignItems:'center',justifyContent:'center',marginVertical:'2%',elevation:2},
 check:{fontSize:18,fontWeight:'900',includeFontPadding:false},
 paper:{flex:1,minHeight:0,backgroundColor:'#fffdf4',borderRadius:15,borderWidth:2,borderColor:'#dfbd87',overflow:'hidden'},
 petal:{position:'absolute',borderColor:'#795239',alignItems:'center',justifyContent:'center',elevation:1},
 gloss:{position:'absolute',top:'14%',left:'16%',width:'38%',height:'18%',borderRadius:30,backgroundColor:'#ffffff55',transform:[{rotate:'-30deg'}]},
 toolbar:{flexDirection:'row',alignItems:'center',gap:5,minHeight:36},
 action:{flex:1,minHeight:36,backgroundColor:'#e7b965',borderRadius:15,borderWidth:2,borderColor:'#fff6dc',alignItems:'center',justifyContent:'center',paddingHorizontal:3,elevation:2},
 finish:{backgroundColor:'#6ab44d'},
 disabled:{opacity:.4},
 actionText:{fontSize:13,fontWeight:'900',color:'#fff',textShadowColor:'#73542f',textShadowRadius:1,textShadowOffset:{width:0,height:1},includeFontPadding:false},
 progress:{fontSize:12,fontWeight:'800',color:'#526a50',includeFontPadding:false},
});
