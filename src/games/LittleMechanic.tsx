import React,{useMemo} from 'react';
import {View,Text,Pressable,StyleSheet} from 'react-native';
import {SvgXml} from 'react-native-svg';
import type {Choice} from '../content';
import {mechanicVehicleArt,originalChoiceArt} from '../originalArt';

export function LittleMechanic({vehicle,choices,disabled,repaired,onPick}:{vehicle:string;choices:Choice[];disabled:boolean;repaired:boolean;onPick:(label:string)=>void}){
 const vehicleXml=useMemo(()=>mechanicVehicleArt(vehicle,repaired),[vehicle,repaired]);
 const parts=useMemo(()=>choices.map(a=>({...a,xml:originalChoiceArt(5,2,a.label,a.icon)[0]})),[choices]);
 return <View style={styles.board}>
  <View style={styles.hero} accessibilityLabel={vehicle+(repaired?', repaired':', missing a part')}>
   <View pointerEvents="none" style={styles.vehicleArt}><SvgXml xml={vehicleXml} width="100%" height="100%" preserveAspectRatio="xMidYMid meet"/></View>
   <Text numberOfLines={1} adjustsFontSizeToFit style={styles.vehicleName}>{repaired?'✓ ':''}{vehicle}</Text>
  </View>
  <View style={styles.tray}>
   {parts.map(a=><Pressable key={a.label} accessibilityRole="button" accessibilityLabel={a.label} disabled={disabled} onPress={()=>onPick(a.label)} style={({pressed})=>[styles.part,pressed&&{transform:[{scale:.95}]},disabled&&{opacity:.72}]}>
    <View pointerEvents="none" style={styles.partArt}>{a.xml?<SvgXml xml={a.xml} width="100%" height="100%" preserveAspectRatio="xMidYMid meet"/>:<Text>{a.icon}</Text>}</View>
    <Text numberOfLines={1} adjustsFontSizeToFit style={styles.partLabel}>{a.label}</Text>
   </Pressable>)}
  </View>
 </View>;
}
const styles=StyleSheet.create({
 board:{flex:1,minHeight:0,gap:5},
 hero:{flex:2.5,minHeight:0,borderRadius:17,borderWidth:2,borderColor:'#e1c48c',backgroundColor:'#fffdf3',padding:3,alignItems:'center'},
 vehicleArt:{flex:1,minHeight:0,width:'94%'},
 vehicleName:{fontSize:13,fontWeight:'900',color:'#385565',includeFontPadding:false},
 tray:{flex:1,minHeight:44,flexDirection:'row',gap:6,justifyContent:'center'},
 part:{flex:1,minWidth:0,minHeight:44,maxWidth:'30%',borderRadius:13,borderWidth:2,borderColor:'#fff8e5',backgroundColor:'#f5dda9',alignItems:'center',padding:2},
 partArt:{flex:1,minHeight:0,width:'60%',maxWidth:64},
 partLabel:{fontSize:12,fontWeight:'800',color:'#385565',includeFontPadding:false}
});
