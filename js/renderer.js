import {CAST} from './config.js';
import {ParticleSystem} from './particles.js';
export const particles=new ParticleSystem();
function pathShape(c,shape,r,t){
 c.beginPath();
 if(shape==='fang'){c.moveTo(-r*.9,-r*.55);c.lineTo(r*.9,0);c.lineTo(-r*.9,r*.55);c.lineTo(-r*.48,0);c.closePath()}
 else if(shape==='anvil'){c.moveTo(-r*.8,-r*.55);c.lineTo(r*.55,-r*.55);c.lineTo(r*.9,r*.2);c.lineTo(r*.45,r*.8);c.lineTo(-r*.7,r*.6);c.lineTo(-r*.95,0);c.closePath()}
 else if(shape==='shard'){c.moveTo(-r,0);c.lineTo(-r*.15,-r*.85);c.lineTo(r,.0);c.lineTo(-r*.15,r*.85);c.closePath()}
 else if(shape==='split'){for(let i=0;i<8;i++){const a=i*Math.PI/4+(i%2?.28:0),rr=i%2?r*.65:r;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath()}
 else if(shape==='bolt'){c.moveTo(-r*.45,-r);c.lineTo(r*.65,-r*.15);c.lineTo(r*.1,r*.05);c.lineTo(r*.45,r);c.lineTo(-r*.65,r*.12);c.lineTo(-r*.1,-r*.05);c.closePath()}
 else if(shape==='maul'){c.moveTo(-r*.35,-r*.65);c.lineTo(r*.8,-r*.8);c.lineTo(r,r*.25);c.lineTo(r*.35,r*.8);c.lineTo(-r*.8,r*.55);c.closePath()}
 else if(shape==='crown'){c.moveTo(-r,-r*.2);c.lineTo(-r*.65,-r*.85);c.lineTo(0,-r*.35);c.lineTo(r*.65,-r*.85);c.lineTo(r,-r*.2);c.lineTo(r*.7,r*.75);c.lineTo(-r*.7,r*.75);c.closePath()}
 else if(shape==='diamond'){c.moveTo(0,-r);c.lineTo(r*.7,0);c.lineTo(0,r);c.lineTo(-r*.7,0);c.closePath()}
 else if(shape==='flame'){c.moveTo(0,-r);c.bezierCurveTo(r*1.2,-r*.2,r*.65,r,0,r*.75);c.bezierCurveTo(-r*.9,r,-r*1.1,-r*.1,0,-r);c.closePath()}
 else if(shape==='eye'){c.ellipse(0,0,r,r*.58,0,0,Math.PI*2)}
 else{c.arc(0,0,r,0,Math.PI*2)}
}
function drawEntity(c,u){
 const s=CAST[u.id],x=u.x,y=u.y,r=u.radius;
 c.save();c.translate(x,y);c.rotate(u.angle);c.shadowColor=s.color;c.shadowBlur=18;
 for(let i=u.trail.length-1;i>=0;i--){const p=u.trail[i],alpha=(i/u.trail.length)*.16;c.save();c.globalAlpha=alpha;c.fillStyle=s.color;c.beginPath();c.arc(p.x-x,p.y-y,r*.48,0,Math.PI*2);c.fill();c.restore()}
 c.globalAlpha=.2;c.fillStyle=s.color;c.beginPath();c.arc(0,0,r+8+u.attackPulse*16,0,Math.PI*2);c.fill();c.globalAlpha=1;
 pathShape(c,s.shape,r,u.phase);c.fillStyle=s.color;c.fill();c.lineWidth=2;c.strokeStyle='#fff';c.globalAlpha=.72;c.stroke();c.globalAlpha=1;
 c.shadowBlur=0;c.fillStyle='#160f1b';c.beginPath();c.arc(0,0,Math.max(3,r*.22),0,Math.PI*2);c.fill();
 if(u.special==='static'){c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.arc(0,0,r+4,0,Math.PI*2);c.stroke()}
 if(u.decoys){c.globalAlpha=.2;c.strokeStyle=s.color;c.lineWidth=2;for(let i=0;i<Math.min(u.decoys,3);i++){c.beginPath();c.arc(0,0,r+7+i*5,0,Math.PI*2);c.stroke()}c.globalAlpha=1}
 if(u.hitFlash>0){c.globalAlpha=u.hitFlash/.12;c.fillStyle='#fff';pathShape(c,s.shape,r*.8,u.phase);c.fill();c.globalAlpha=1}
 c.restore();
 c.save();c.textAlign='center';c.fillStyle='#eee5ef';c.font='9px DM Mono';c.fillText(s.name,x,y-r-14);c.fillStyle='#302433';c.fillRect(x-20,y-r-9,40,3);c.fillStyle=s.color;c.fillRect(x-20,y-r-9,40*Math.max(0,u.hp/u.maxHp),3);c.restore();
}
export function renderArena(arena,units,effects,dt=0){particles.update(dt);arena.draw(units,drawEntity,effects);const c=arena.ctx;c.setTransform(arena.dpr,0,0,arena.dpr,0,0);particles.draw(c)}
export function impactParticles(x,y,color,power=110){particles.emit(x,y,color,14,power)}
