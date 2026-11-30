import {CAST} from './config.js';
export function drawEntity(c,u){const s=CAST[u.id],x=u.x,y=u.y,a=u.angle,p=u.phase;c.save();c.translate(x,y);c.rotate(a);c.shadowColor=s.color;c.shadowBlur=16;
 const stroke=(pts,w=4)=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=s.color;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()};
 if(s.style==='drift'){for(let i=0;i<5;i++){const t=i*Math.PI*2/5+p*.3;stroke([[0,0],[Math.cos(t)*18,Math.sin(t)*18],[Math.cos(t+.3)*31,Math.sin(t+.3)*31]],3)}}
 if(s.style==='bloom'){for(let i=0;i<8;i++){const t=i*Math.PI/4+p*.12;c.beginPath();c.ellipse(Math.cos(t)*15,Math.sin(t)*15,9,19,t,0,Math.PI*2);c.fillStyle=s.color;c.globalAlpha=.65;c.fill();c.globalAlpha=1}}
 if(s.style==='split'){for(let i=0;i<4;i++){const t=i*Math.PI/2+p*.5;c.beginPath();c.arc(Math.cos(t)*23,Math.sin(t)*23,6,0,Math.PI*2);c.fillStyle=s.color;c.fill()}stroke([[-8,-8],[8,8]],3);stroke([[-8,8],[8,-8]],3)}
 if(s.style==='razor'){c.beginPath();c.moveTo(-17,-10);c.lineTo(28,0);c.lineTo(-17,10);c.closePath();c.fillStyle=s.color;c.fill();stroke([[0,-8],[12,0],[0,8]],2)}
 if(s.style==='serpent'){for(const side of [-1,1]){const pts=[];for(let i=0;i<6;i++)pts.push([-i*7,side*(8+Math.sin(p*3+i)*7)]);stroke(pts,4);c.beginPath();c.arc(pts[0][0],pts[0][1],5,0,Math.PI*2);c.fillStyle=s.color;c.fill()}}
 if(s.style==='parasite'){c.beginPath();c.arc(0,0,17+Math.sin(p*4)*3,0,Math.PI*2);c.strokeStyle=s.color;c.lineWidth=5;c.stroke();for(let i=0;i<7;i++){const t=i*Math.PI*2/7+p*.2;stroke([[Math.cos(t)*12,Math.sin(t)*12],[Math.cos(t)*30,Math.sin(t)*30]],3)}}
 if(s.style==='wolf'){stroke([[-13,-12],[0,-5],[22,0],[0,5],[-13,12]],5);stroke([[0,-5],[7,-17],[14,-7]],3);stroke([[0,5],[7,17],[14,7]],3)}
 if(s.style==='angel'){for(let i=0;i<6;i++){const t=i*Math.PI/3+p*.15;c.beginPath();c.arc(Math.cos(t)*24,Math.sin(t)*24,5,0,Math.PI*2);c.fillStyle=s.color;c.fill()}c.beginPath();c.arc(0,0,14,0,Math.PI*2);c.strokeStyle=s.color;c.lineWidth=3;c.stroke()}
 c.beginPath();c.arc(0,0,8,0,Math.PI*2);c.fillStyle='#fff';c.fill();c.shadowBlur=0;c.restore();
 c.fillStyle='#eee5ef';c.font='9px DM Mono';c.textAlign='center';c.fillText(s.name,x,y-43);c.fillStyle='#302433';c.fillRect(x-18,y-35,36,4);c.fillStyle=s.color;c.fillRect(x-18,y-35,36*Math.max(0,u.hp/100),4);
}
export function renderArena(arena,units,effects){arena.draw(units,drawEntity,effects)}
