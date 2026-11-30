import {CAST} from './config.js';
export class CharacterEngine{
 constructor(arena,onEvent=()=>{}){this.arena=arena;this.units=[];this.frame=0;this.hits=0;this.effects=[];this.onEvent=onEvent}
 createUnit(id,i,n){const c=CAST[id],a=i*Math.PI*2/n+(Math.random()-.5)*.3,r=Math.min(this.arena.W,this.arena.H)*.29,t=a+Math.PI+(Math.random()-.5),v=55*c.speed;return{id,x:this.arena.W/2+Math.cos(a)*r,y:this.arena.H/2+Math.sin(a)*r,vx:Math.cos(t)*v,vy:Math.sin(t)*v,angle:t,hp:100,maxHp:100,alive:true,phase:Math.random()*6,cooldown:Math.random(),special:2+Math.random()*2,stun:0,kills:0,damage:0,trail:[],orbit:Math.random()*6}}
 reset(ids){this.frame=0;this.hits=0;this.effects=[];this.units=ids.map((id,i)=>this.createUnit(id,i,ids.length));return this.units}
 nearestEnemy(u){let best=null,dist=Infinity;for(const o of this.units)if(o!==u&&o.alive){const d=Math.hypot(o.x-u.x,o.y-u.y);if(d<dist){dist=d;best=o}}return best}
 burst(x,y,color,r=24){this.effects.push({x,y,color,r,life:.28,max:.28,width:3})}
 step(dt){this.frame++;const {W,H}=this.arena;dt=Math.min(dt,.045);
 for(const u of this.units){if(!u.alive)continue;const c=CAST[u.id],target=this.nearestEnemy(u);if(!target)continue;u.phase+=dt;u.cooldown-=dt;u.special-=dt;u.stun=Math.max(0,u.stun-dt);
 const dx=target.x-u.x,dy=target.y-u.y,d=Math.hypot(dx,dy)||1,ang=Math.atan2(dy,dx);u.angle=ang;
 let desired=ang,throttle=1;
 if(c.style==='drift')desired=ang+Math.sin(u.phase*2)*.85;
 if(c.style==='bloom'){desired=ang+Math.sin(u.phase)*.45;throttle=d<105?.35:1}
 if(c.style==='split')desired=ang+Math.sin(u.phase*3)*1.2;
 if(c.style==='razor')desired=ang;
 if(c.style==='serpent')desired=ang+Math.sin(u.phase*3.2)*.65;
 if(c.style==='parasite')desired=ang;
 if(c.style==='wolf')desired=ang+Math.sin(u.phase*4)*.3;
 if(c.style==='angel')desired=ang+Math.PI/2+Math.sin(u.phase*1.5)*.5;
 const turn=Math.atan2(Math.sin(desired-Math.atan2(u.vy,u.vx)),Math.cos(desired-Math.atan2(u.vy,u.vx)));if(!u.stun){u.vx+=Math.cos(Math.atan2(u.vy,u.vx)+turn*Math.min(1,dt*3))*c.speed*105*dt*throttle;u.vy+=Math.sin(Math.atan2(u.vy,u.vx)+turn*Math.min(1,dt*3))*c.speed*105*dt*throttle}
 const range=c.range||38;
 if(u.cooldown<=0&&d<range+(c.style==='razor'?42:0)){
 let damage=c.damage,knock=c.knock||90;
 if(c.style==='razor'){damage*=1.45;knock*=1.7}
 if(c.style==='bloom'){damage*=.75;this.burst(u.x,u.y,c.color,36)}
 if(c.style==='split'){damage*=.8;this.burst(u.x+Math.cos(u.phase*8)*17,u.y+Math.sin(u.phase*8)*17,c.color,20)}
 if(c.style==='serpent'){damage*=.8;this.burst(u.x+Math.cos(ang)*20,u.y+Math.sin(ang)*20,c.color,18)}
 if(c.style==='parasite'){damage*=.9;u.hp=Math.min(100,u.hp+damage*.28)}
 if(c.style==='wolf'){damage*=1.1;knock*=1.25}
 if(c.style==='angel'){damage*=.9;this.burst(u.x,u.y,c.color,27)}
 target.hp-=damage;target.vx+=Math.cos(ang)*knock;target.vy+=Math.sin(ang)*knock;target.stun=Math.max(target.stun,.08);u.damage+=damage;this.hits++;u.cooldown=c.cooldown;this.burst(target.x,target.y,c.color,22);this.onEvent(c.name+' hits '+CAST[target.id].name+' for '+Math.round(damage));
 if(target.hp<=0){target.hp=0;target.alive=false;u.kills++;this.onEvent(CAST[target.id].name+' is knocked out by '+c.name);this.burst(target.x,target.y,c.color,55)}
 }
 if(c.style==='razor'&&u.special<=0&&d>85){u.vx+=Math.cos(ang)*190;u.vy+=Math.sin(ang)*190;u.special=3.4;this.burst(u.x,u.y,c.color,30)}
 if(c.style==='wolf'&&u.special<=0&&d<170){u.vx+=Math.cos(ang)*220;u.vy+=Math.sin(ang)*220;u.special=4;this.burst(u.x,u.y,c.color,28)}
 if(c.style==='angel'&&u.special<=0){u.hp=Math.min(100,u.hp+7);u.special=5;this.burst(u.x,u.y,c.color,34)}
 if(c.style==='split'&&u.special<=0){u.vx+=Math.cos(ang+1.1)*115;u.vy+=Math.sin(ang+1.1)*115;u.special=3.5}
 if(c.style==='bloom'&&u.special<=0){for(const o of this.units)if(o!==u&&o.alive&&Math.hypot(o.x-u.x,o.y-u.y)<105){const a=Math.atan2(o.y-u.y,o.x-u.x);o.vx+=Math.cos(a)*75;o.vy+=Math.sin(a)*75;o.hp-=4}u.special=4.5;this.burst(u.x,u.y,c.color,75)}
 if(c.style==='parasite'&&u.special<=0){u.hp=Math.min(100,u.hp+5);u.special=3}
 if(c.style==='serpent'&&u.special<=0){u.vx+=Math.cos(ang+Math.PI/2)*100;u.vy+=Math.sin(ang+Math.PI/2)*100;u.special=2.8}
 if(c.style==='drift'&&u.special<=0){u.vx+=Math.cos(ang+Math.PI/2)*125;u.vy+=Math.sin(ang+Math.PI/2)*125;u.special=3}
 const max=175*c.speed,v=Math.hypot(u.vx,u.vy)||1;if(v>max){u.vx=u.vx/v*max;u.vy=u.vy/v*max}
 u.x+=u.vx*dt;u.y+=u.vy*dt;const pad=30;if(u.x<pad){u.x=pad;u.vx=Math.abs(u.vx)}if(u.x>W-pad){u.x=W-pad;u.vx=-Math.abs(u.vx)}if(u.y<pad){u.y=pad;u.vy=Math.abs(u.vy)}if(u.y>H-pad){u.y=H-pad;u.vy=-Math.abs(u.vy)}
 u.trail.push({x:u.x,y:u.y});if(u.trail.length>12)u.trail.shift();
 }
 for(const e of this.effects)e.life-=dt;this.effects=this.effects.filter(e=>e.life>0);
 }}
