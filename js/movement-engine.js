import {ARENA_PADDING} from './config.js';
// Each body receives its own random heading once. This module never reads another fighter's position.
export function launchBody(unit,arena,angle=Math.random()*Math.PI*2){
 const speed=unit.baseSpeed*(.88+Math.random()*.24);unit.vx=Math.cos(angle)*speed;unit.vy=Math.sin(angle)*speed;unit.angle=angle;
}
export function updateIndependentMotion(units,arena,dt){
 const pad=ARENA_PADDING;
 for(const u of units){
  if(!u.alive)continue;
  u.phase+=dt;u.trail.push({x:u.x,y:u.y});if(u.trail.length>13)u.trail.shift();
  u.x+=u.vx*dt;u.y+=u.vy*dt;
  // Exact specular reflection: only the wall-normal velocity component changes sign.
  if(u.x-u.radius<pad){u.x=pad+u.radius;u.vx=Math.abs(u.vx);u.angle=Math.atan2(u.vy,u.vx);u.wallFlash=.12}
  else if(u.x+u.radius>arena.W-pad){u.x=arena.W-pad-u.radius;u.vx=-Math.abs(u.vx);u.angle=Math.atan2(u.vy,u.vx);u.wallFlash=.12}
  if(u.y-u.radius<pad){u.y=pad+u.radius;u.vy=Math.abs(u.vy);u.angle=Math.atan2(u.vy,u.vx);u.wallFlash=.12}
  else if(u.y+u.radius>arena.H-pad){u.y=arena.H-pad-u.radius;u.vy=-Math.abs(u.vy);u.angle=Math.atan2(u.vy,u.vx);u.wallFlash=.12}
  u.wallFlash=Math.max(0,(u.wallFlash||0)-dt);
 }
}
export function capVelocity(u){
 const speed=Math.hypot(u.vx,u.vy),max=u.maxSpeed*1.45;
 if(speed>max){u.vx=u.vx/speed*max;u.vy=u.vy/speed*max}
 if(speed<36){const a=Math.atan2(u.vy,u.vx);u.vx=Math.cos(a)*36;u.vy=Math.sin(a)*36}
 u.angle=Math.atan2(u.vy,u.vx);
}
