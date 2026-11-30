import {CAST} from './config.js';
import {launchBody,updateIndependentMotion,capVelocity} from './movement-engine.js';
import {resolveCollisions} from './collision-engine.js';
import {passiveAbilityTick,collisionAbility,knockbackScale} from './abilities.js';
export class CombatEngine{
 constructor(arena,onEvent=()=>{}){this.arena=arena;this.units=[];this.frame=0;this.collisions=0;this.totalDamage=0;this.effects=[];this.onEvent=onEvent;this.winner=null}
 createUnit(id,i,n){
  const spec=CAST[id],pad=45,r=spec.radius;let x,y,tries=0;
  do{x=pad+r+Math.random()*Math.max(1,this.arena.W-2*(pad+r));y=pad+r+Math.random()*Math.max(1,this.arena.H-2*(pad+r));tries++}
  while(tries<90&&this.units.some(o=>Math.hypot(o.x-x,o.y-y)<o.radius+r+8));
  const unit={id,x,y,vx:0,vy:0,angle:0,hp:spec.hp,maxHp:spec.hp,alive:true,phase:Math.random()*6,phaseTimer:0,specialTimer:1+Math.random()*2,special:spec.special,color:spec.color,radius:r,mass:spec.mass,baseSpeed:spec.speed,maxSpeed:spec.speed,damage:spec.damage,knock:spec.knock,kills:0,damageDealt:0,trail:[],decoys:0,speedBoost:0,hitFlash:0,attackPulse:0};
  launchBody(unit,this.arena);return unit;
 }
 reset(ids){this.frame=0;this.collisions=0;this.totalDamage=0;this.effects=[];this.winner=null;this.units=[];ids.forEach((id,i)=>this.units.push(this.createUnit(id,i,ids.length)));return this.units}
 burst(x,y,color,r=24,kind='impact'){this.effects.push({x,y,color,r,life:.34,max:.34,width:kind==='electric'?3:2,kind});if(this.effects.length>80)this.effects.shift()}
 impact(a,b,nx,ny,impactSpeed){
  this.collisions++;a.attackPulse=.2;b.attackPulse=.2;a.hitFlash=.12;b.hitFlash=.12;
  const speedA=Math.hypot(a.vx,a.vy),speedB=Math.hypot(b.vx,b.vy);
  const dmgA=a.damage*(.78+Math.min(.62,impactSpeed/420))*(a.special==='berserker'?1:1);
  const dmgB=b.damage*(.78+Math.min(.62,impactSpeed/420));
  const actualA=collisionAbility(a,b,dmgA,(x,y,c,r,k)=>this.burst(x,y,c,r,k));
  const actualB=collisionAbility(b,a,dmgB,(x,y,c,r,k)=>this.burst(x,y,c,r,k));
  const damageToB=actualA*(b.special==='phantom'&&b.phaseTimer>0?0:1);
  const damageToA=actualB*(a.special==='phantom'&&a.phaseTimer>0?0:1);
  b.hp=Math.max(0,b.hp-damageToB);a.hp=Math.max(0,a.hp-damageToA);
  a.damageDealt+=damageToB;b.damageDealt+=damageToA;this.totalDamage+=damageToA+damageToB;
  // Impact-only lateral impulse. Its direction is the collision normal, never a target vector.
  const pushA=a.knock*knockbackScale(a)*(.45+impactSpeed/300),pushB=b.knock*knockbackScale(b)*(.45+impactSpeed/300);
  a.vx-=nx*pushB*.34;a.vy-=ny*pushB*.34;b.vx+=nx*pushA*.34;b.vy+=ny*pushA*.34;capVelocity(a);capVelocity(b);
  this.burst((a.x+b.x)/2,(a.y+b.y)/2,a.color,18+Math.min(28,impactSpeed*.06));
  this.burst((a.x+b.x)/2,(a.y+b.y)/2,b.color,12+Math.min(22,impactSpeed*.04));
  this.onEvent(CAST[a.id].name+' ↔ '+CAST[b.id].name+' · '+Math.round(damageToA+damageToB)+' total damage');
  if(b.hp<=0&&b.alive){b.alive=false;a.kills++;this.onEvent(CAST[b.id].name+' knocked out by '+CAST[a.id].name)}
  if(a.hp<=0&&a.alive){a.alive=false;b.kills++;this.onEvent(CAST[a.id].name+' knocked out by '+CAST[b.id].name)}
 }
 step(dt){
  this.frame++;dt=Math.min(dt,.035);for(const u of this.units){if(!u.alive)continue;passiveAbilityTick(u,dt,(x,y,c,r,k)=>this.burst(x,y,c,r,k));u.hitFlash=Math.max(0,u.hitFlash-dt);u.attackPulse=Math.max(0,u.attackPulse-dt)}
  updateIndependentMotion(this.units,this.arena,dt);
  resolveCollisions(this.units,(a,b,nx,ny,speed)=>this.impact(a,b,nx,ny,speed));
  for(const e of this.effects)e.life-=dt;this.effects=this.effects.filter(e=>e.life>0);
  const alive=this.units.filter(u=>u.alive);if(alive.length===1)this.winner=alive[0];else if(alive.length===0)this.winner=null;
 }
}
