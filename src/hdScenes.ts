// Full-resolution original generated artwork, bundled offline as WebP.
export const hdScenes = {
 welcome: require('../assets/hd/welcome.webp'),
 home: require('../assets/hd/home.webp'),
 colour: require('../assets/hd/colour.webp'),
 reward: require('../assets/hd/reward.webp'),
} as const;
type Rect = readonly [number,number,number,number];
// Stage-relative hitboxes aligned to the new 1672 × 941 artwork.
export const HD_HITBOXES = {
 welcome: {play:[46,48,37,32] as Rect},
 home: {settings:[1.8,2,8.6,14.7] as Rect,parents:[89.5,2,8.7,15] as Rect,shop:[11.5,3,18,9] as Rect,room:[2.5,88,20.3,9.5] as Rect,next:[91.1,51.2,7.5,13.6] as Rect,cards:[[36,14.4,25.3,36.9],[62.1,14.4,26.3,36.9],[35.8,52.3,25.5,36.6],[62,52.3,26.1,36.6]] as readonly Rect[]},
 colour: {back:[1.5,1.7,8.5,14.5] as Rect,cards:[[32.3,16.6,28.8,35.1],[62.3,16.6,28.9,35.1],[32.3,52.8,28.8,39.6],[62.3,52.8,28.9,39.6]] as readonly Rect[]},
 reward:{back:[2,3,9.3,12.5] as Rect,replay:[31.4,73.5,14.7,21.3] as Rect,home:[46.8,73.5,15.2,21.3] as Rect,next:[63,73.5,17.8,21.3] as Rect},
} as const;
export function fitStage(viewportWidth:number,viewportHeight:number){
 const ratio=1672/941;
 const width=Math.min(viewportWidth,viewportHeight*ratio);
 return {width,height:width/ratio};
}
