// Full-resolution original generated artwork, bundled offline as WebP.
export const hdScenes = {
 welcome: require('../assets/hd/welcome.webp'),
 home: require('../assets/hd/home.webp'),
 home2: require('../assets/hd/home2.webp'),
 home3: require('../assets/hd/home3.webp'),
 colour: require('../assets/hd/colour.webp'),
 reward: require('../assets/hd/reward.webp'),
} as const;
type Rect = readonly [number,number,number,number];
// Stage-relative hitboxes aligned to the new 1672 × 941 artwork.
export const HD_HITBOXES = {
 welcome: {play:[46,48,37,32] as Rect},
 home: {settings:[1.8,2,8.6,14.7] as Rect,parents:[89.5,2,8.7,15] as Rect,shop:[11.5,3,18,9] as Rect,room:[2.5,88,20.3,9.5] as Rect,next:[91.1,51.2,7.5,13.6] as Rect,cards:[[36,14.4,25.3,36.9],[62.1,14.4,26.3,36.9],[35.8,52.3,25.5,36.6],[62,52.3,26.1,36.6]] as readonly Rect[]},
 home2: {
  settings:[2.7,1.4,7,17.5] as Rect,
  parents:[90.9,1.2,7.5,18.4] as Rect,
  shop:[10.2,2,16.2,11.4] as Rect,
  room:[3,86.3,17.7,12.4] as Rect,
  previous:[28.8,43.8,6,15.4] as Rect,
  next:[86.2,43.8,5.9,15.4] as Rect,
  cards:[[34.8,14.4,25.3,38.2],[60.6,14.4,25.6,38.2],[34.8,53.3,25.3,35.7],[60.6,53.3,25.6,35.7]] as readonly Rect[],
 },
 home3: {
  settings:[2.7,.6,7,19.5] as Rect,
  parents:[90.8,.6,7.7,20] as Rect,
  shop:[10.2,.6,16.2,12.2] as Rect,
  room:[3,84.8,17.7,13.3] as Rect,
  previous:[31.5,41.5,6.1,16.5] as Rect,
  cards:[[38.7,16.1,44.5,70.2]] as readonly Rect[],
 },
 colour: {back:[1.5,1.7,8.5,14.5] as Rect,cards:[[32.3,16.6,28.8,35.1],[62.3,16.6,28.9,35.1],[32.3,52.8,28.8,39.6],[62.3,52.8,28.9,39.6]] as readonly Rect[]},
 reward:{back:[2,3,9.3,12.5] as Rect,replay:[31.4,73.5,14.7,21.3] as Rect,home:[46.8,73.5,15.2,21.3] as Rect,next:[63,73.5,17.8,21.3] as Rect},
} as const;
export function fitStage(viewportWidth:number,viewportHeight:number){
 // Use the complete landscape viewport; every baked control is mapped
 // in percentages, so artwork and hitboxes follow the same axes.
 return {width:Math.max(0,viewportWidth),height:Math.max(0,viewportHeight)};
}
