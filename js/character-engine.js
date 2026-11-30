import { CAST } from './config.js';
export class CharacterEngine {
 constructor(arena){this.arena=arena;this.units=[];this.frame=0}
 createUnit(id,i,n){const c=CAST[id],a=i*Math.PI*2/n+(Math.random()-.5)*.4,r=Math.min(this.arena.W,this.arena.H)*.3,t=Math.random()*Math.PI*2,v=(65+Math.random()*50)*c.speed;return{id,x:this.arena.W/2+Math.cos(a)*r,y:this.arena.H/2+Math.sin(a)*r,vx:Math.cos(t)*v,vy:Math.sin(t)*v,angle:t,hp:100,alive:true,trail:[],phase:Math.random()*6,claims:0,kills:0,orbit:0}}
 reset(ids){this.frame=0;this.arena.buildGrid();this.units=ids.map((id,i)=>this.createUnit(id,i,ids.length));this.units.forEach(u=>this.arena.claim(u,u.x,u.y,3));return this.units}
 nearestEnemy(unit){let best=null,dist=Infinity;for(const other of this.units)if(other!==unit&&other.alive){const d=Math.hypot(other.x-unit.x,other.y-unit.y);if(d<dist){dist=d;best=other}}return best}
 step(dt){this.frame++;const {W,H,tile}=this.arena;
 for(const u of this.units){if(!u.alive)continue;const c=CAST[u.id],x0=u.x,y0=u.y;u.phase+=dt*(1.3+c.speed);u.angle=Math.atan2(u.vy,u.vx);
 if(c.style==='drift'){u.vx+=Math.sin(u.phase*1.4)*35*dt;u.vy+=Math.cos(u.phase)*32*dt}
 if(c.style==='bloom'){u.orbit+=dt;if(u.orbit>1.5){u.orbit=0;this.arena.claim(u,u.x,u.y,4)}}
 if(c.style==='split'){u.vx+=Math.sin(u.phase*2.1)*50*dt;u.vy+=Math.cos(u.phase*1.7)*50*dt}
 if(c.style==='razor'&&Math.random()<dt*.35){const target=this.nearestEnemy(u);if(target){const a=Math.atan2(target.y-u.y,target.x-u.x);u.vx+=Math.cos(a)*100;u.vy+=Math.sin(a)*100}}
 if(c.style==='serpent'){u.vx+=Math.sin(u.phase*2.2)*45*dt;u.vy+=Math.cos(u.phase*1.8)*45*dt}
 if(c.style==='parasite'&&Math.random()<dt*1.5){const target=this.nearestEnemy(u);if(target&&Math.hypot(target.x-u.x,target.y-u.y)<90)this.arena.claim(u,target.x,target.y,1)}
 if(c.style==='wolf'){u.vx+=Math.sin(u.phase*3)*65*dt;u.vy+=Math.cos(u.phase*2.6)*65*dt}
 if(c.style==='angel'){u.orbit+=dt;u.vx+=Math.cos(u.phase*2)*30*dt;u.vy+=Math.sin(u.phase*2)*30*dt}
 u.x+=u.vx*dt;u.y+=u.vy*dt;const pad=tile*2;if(u.x<pad){u.x=pad;u.vx=Math.abs(u.vx)}if(u.x>W-pad){u.x=W-pad;u.vx=-Math.abs(u.vx)}if(u.y<pad){u.y=pad;u.vy=Math.abs(u.vy)}if(u.y>H-pad){u.y=H-pad;u.vy=-Math.abs(u.vy)}
 const v=Math.hypot(u.vx,u.vy)||1,max=150*c.speed;if(v>max){u.vx=u.vx/v*max;u.vy=u.vy/v*max}this.arena.claimLine(u,x0,y0,u.x,u.y,c.reach);u.trail.push({x:u.x,y:u.y});if(u.trail.length>65)u.trail.shift()}
 this.resolveCollisions(dt)}
 resolveCollisions(dt){for(let i=0;i<this.units.length;i++)for(let j=i+1;j<this.units.length;j++){const a=this.units[i],b=this.units[j];if(!a.alive||!b.alive)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;if(d<this.arena.tile*2.1){const nx=dx/d,ny=dy/d;a.vx-=nx*24;b.vx+=nx*24;a.vy-=ny*24;b.vy+=ny*24;if(Math.random()<dt*.75){a.hp-=4+Math.random()*6;b.hp-=4+Math.random()*6;if(a.hp<=0){a.alive=false;b.kills++}if(b.hp<=0){b.alive=false;a.kills++}}}}}
}