import {capVelocity} from './movement-engine.js';
export function resolveCollisions(units,onImpact){
 // Pairwise physical collision detection. Pair order is stable; there is no target selection.
 for(let i=0;i<units.length;i++)for(let j=i+1;j<units.length;j++){
  const a=units[i],b=units[j];if(!a.alive||!b.alive)continue;
  let dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),min=a.radius+b.radius;
  if(dist>=min)continue;
  if(dist<.0001){const angle=Math.random()*Math.PI*2;dx=Math.cos(angle);dy=Math.sin(angle);dist=1}
  const nx=dx/dist,ny=dy/dist,overlap=min-dist;
  // Separate bodies proportionally to inverse mass to prevent sticky overlaps.
  const invA=1/a.mass,invB=1/b.mass,invSum=invA+invB;
  a.x-=nx*overlap*(invA/invSum);a.y-=ny*overlap*(invA/invSum);
  b.x+=nx*overlap*(invB/invSum);b.y+=ny*overlap*(invB/invSum);
  const rvx=b.vx-a.vx,rvy=b.vy-a.vy,along=rvx*nx+rvy*ny;
  let impulse=0;
  if(along<0){const restitution=.91;impulse=-(1+restitution)*along/invSum;
   a.vx-=impulse*invA*nx;a.vy-=impulse*invA*ny;b.vx+=impulse*invB*nx;b.vy+=impulse*invB*ny;
  }
  capVelocity(a);capVelocity(b);
  onImpact(a,b,nx,ny,Math.max(impulse,Math.abs(along)));
 }
}
