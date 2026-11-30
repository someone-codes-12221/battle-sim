import {CAST} from './config.js';
export class CharacterEngine {
 constructor(arena,onEvent=()=>{}){this.arena=arena;this.units=[];this.frame=0;this.hits=0;this.effects=[];this.onEvent=onEvent}
 createUnit(id,i,n){
  const c=CAST[id],a=i*Math.PI*2/n+(Math.random()-.5)*.35,r=Math.min(this.arena.W,this.arena.H)*.27;
  const x=this.arena.W/2+Math.cos(a)*r,y=this.arena.H/2+Math.sin(a)*r,t=a+Math.PI;
  return{id,x,y,vx:Math.cos(t)*45,vy:Math.sin(t)*45,angle:t,hp:100,alive:true,phase:Math.random()*6,cooldown:.25+Math.random()*.35,special:1+Math.random()*2,stun:0,kills:0,damage:0,trail:[]};
 }
 reset(ids){this.frame=0;this.hits=0;this.effects=[];this.units=ids.map((id,i)=>this.createUnit(id,i,ids.length));return this.units}
 nearestEnemy(u){let best=null,dist=Infinity;for(const o of this.units)if(o!==u&&o.alive){const d=Math.hypot(o.x-u.x,o.y-u.y);if(d<dist){dist=d;best=o}}return best}
 burst(x,y,color,r=24){this.effects.push({x,y,color,r,life:.3,max:.3,width:3})}
 step(dt){
  this.frame++;const {W,H}=this.arena;dt=Math.min(dt,.04);
  for(const u of this.units){
   if(!u.alive)continue;
   const c=CAST[u.id],target=this.nearestEnemy(u);if(!target)continue;
   u.phase+=dt;u.cooldown-=dt;u.special-=dt;u.stun=Math.max(0,u.stun-dt);
   const dx=target.x-u.x,dy=target.y-u.y,d=Math.hypot(dx,dy)||1,ang=Math.atan2(dy,dx);u.angle=ang;
   let offset=0;
   if(c.style==='drift')offset=Math.sin(u.phase*2.4)*.55;
   if(c.style==='split')offset=Math.sin(u.phase*4)*.85;
   if(c.style==='serpent')offset=Math.sin(u.phase*3)*.42;
   if(c.style==='wolf')offset=Math.sin(u.phase*2)*.18;
   if(c.style==='angel')offset=Math.sin(u.phase*1.4)*.65;
   const desired=ang+offset;
   const speed=(d>115?155:d>65?115:45)*c.speed;
   const tx=Math.cos(desired)*speed,ty=Math.sin(desired)*speed;
   if(!u.stun){const blend=Math.min(1,dt*5.5);u.vx+=(tx-u.vx)*blend;u.vy+=(ty-u.vy)*blend}
   if(c.style==='razor'&&u.special<=0&&d>75){u.vx+=Math.cos(ang)*210;u.vy+=Math.sin(ang)*210;u.special=2.7;this.burst(u.x,u.y,c.color,27)}
   if(c.style==='wolf'&&u.special<=0&&d<190){u.vx+=Math.cos(ang)*230;u.vy+=Math.sin(ang)*230;u.special=3.2;this.burst(u.x,u.y,c.color,25)}
   if(c.style==='split'&&u.special<=0){u.vx+=Math.cos(ang+Math.PI/2)*120;u.vy+=Math.sin(ang+Math.PI/2)*120;u.special=2.8}
   if(c.style==='serpent'&&u.special<=0){u.vx+=Math.cos(ang+Math.PI/2)*130;u.vy+=Math.sin(ang+Math.PI/2)*130;u.special=2.5}
   if(c.style==='drift'&&u.special<=0){u.vx+=Math.cos(ang+Math.PI/2)*145;u.vy+=Math.sin(ang+Math.PI/2)*145;u.special=2.8}
   if(c.style==='angel'&&u.special<=0){u.hp=Math.min(100,u.hp+8);u.special=4.5;this.burst(u.x,u.y,c.color,30)}
   if(c.style==='parasite'&&u.special<=0){u.hp=Math.min(100,u.hp+6);u.special=2.8}
   if(c.style==='bloom'&&u.special<=0){for(const o of this.units)if(o!==u&&o.alive&&Math.hypot(o.x-u.x,o.y-u.y)<125){o.hp-=5;const q=Math.atan2(o.y-u.y,o.x-u.x);o.vx+=Math.cos(q)*90;o.vy+=Math.sin(q)*90}u.special=3.8;this.burst(u.x,u.y,c.color,70)}
   const hitRange=(c.range||45)+25;
   if(u.cooldown<=0&&d<hitRange){
    let damage=c.damage||9,knock=c.knock||105;
    if(c.style==='razor'){damage*=1.5;knock*=1.55}
    if(c.style==='bloom'){damage*=.8;this.burst(u.x,u.y,c.color,34)}
    if(c.style==='split')damage*=.85;
    if(c.style==='serpent')damage*=.8;
    if(c.style==='parasite'){damage*=.9;u.hp=Math.min(100,u.hp+damage*.35)}
    if(c.style==='wolf'){damage*=1.15;knock*=1.3}
    if(c.style==='angel')damage*=.9;
    target.hp-=damage;target.vx+=Math.cos(ang)*knock;target.vy+=Math.sin(ang)*knock;target.stun=.1;
    u.damage+=damage;this.hits++;u.cooldown=c.cooldown||.7;this.burst(target.x,target.y,c.color,23);
    this.onEvent(c.name+' strikes '+CAST[target.id].name+' · '+Math.round(damage)+' damage');
    if(target.hp<=0){target.hp=0;target.alive=false;u.kills++;this.onEvent(CAST[target.id].name+' knocked out by '+c.name);this.burst(target.x,target.y,c.color,55)}
   }
   const max=245*c.speed,v=Math.hypot(u.vx,u.vy)||1;if(v>max){u.vx=u.vx/v*max;u.vy=u.vy/v*max}
   u.x+=u.vx*dt;u.y+=u.vy*dt;const pad=34;
   if(u.x<pad){u.x=pad;u.vx=Math.abs(u.vx)}if(u.x>W-pad){u.x=W-pad;u.vx=-Math.abs(u.vx)}
   if(u.y<pad){u.y=pad;u.vy=Math.abs(u.vy)}if(u.y>H-pad){u.y=H-pad;u.vy=-Math.abs(u.vy)}
   u.trail.push({x:u.x,y:u.y});if(u.trail.length>14)u.trail.shift();
  }
  for(const e of this.effects)e.life-=dt;this.effects=this.effects.filter(e=>e.life>0);
 }
}