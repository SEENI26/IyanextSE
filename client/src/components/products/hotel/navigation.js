// Metres. The suite faces -Z. All masks include a 22 cm clearance.
export const barriers = [
  [-3.6,-.71,-.13,2.65], [-3.6,-2.46,-.91,3.4],
  [-3.6,-1.84,-3.48,-.88], [-2.1,-.65,-2.74,-1.46],
  [1.84,3.6,-3.48,-.74], [2.76,3.6,-.75,2.42], [2.25,3.6,2.42,5],
  [-3.6,-2.6,3.55,5], [-3.6,-1,-6.48,-4.16], [1,3.6,-6.48,-4.16],
];
export function canWalk(x,z,door) {
  if(Math.abs(x)>3.18 || z>4.64 || z< -6.52) return false;
  if(z< -3.22 && z> -4.16 && Math.abs(x)>1.91) return false;
  if(Math.abs(z+3.9)<.32 && (door<.98 || Math.abs(x)>.78)) return false;
  return !barriers.some(([l,r,b,f])=>x>=l && x<=r && z>=b && z<=f);
}
export const views = [
  null,
  {x:.52,z:4.32,y:1.49,yaw:.19,pitch:-.115,fov:58},
  {x:0,z:-3.16,y:1.6,yaw:0,pitch:-.07,fov:56},
  {x:0,z:-5.23,y:1.62,yaw:0,pitch:-.05,fov:61},
  {x:0,z:-6.43,y:1.7,yaw:0,pitch:-.14,fov:62}
];
export const steps = ['Hotel','Room','Window','Balcony','City'];
export const moods = ['Day','Sunset','Night'];

export const compositions = {
  Bed: {x:1.83,z:1.95,y:1.46,yaw:1.38,pitch:-.145,fov:53},
  Corner: {x:1.87,z:4.38,y:1.56,yaw:.58,pitch:-.105,fov:58},
};
