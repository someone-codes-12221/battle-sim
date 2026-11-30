export class Arena {
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.W=0;this.H=0;this.dpr=1}
 resize(){const r=this.canvas.getBoundingClientRect();if(!r.width||!r.height)return;this.dpr=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(r.width*this.dpr);this.canvas.height=Math.round(r.height*this.dpr);this.W=r.width;this.H=r.height}
 draw(units,drawEntity,effects){const c=this.ctx,{W,H,dpr}=this;if(!W||!H)return;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 const g=c.createRadialGradient(W*.5,H*.48,8,W*.5,H*.5,Math.max(W,H)*.72);g.addColorStop(0,'#241625');g.addColorStop(1,'#08070c');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.strokeStyle='#392b40';c.lineWidth=1;c.strokeRect(13,13,W-26,H-26);
 c.globalAlpha=.17;c.strokeStyle='#715778';c.setLineDash([3,9]);c.beginPath();c.arc(W/2,H/2,Math.min(W,H)*.22,0,Math.PI*2);c.stroke();c.setLineDash([]);
 c.globalAlpha=.2;for(let x=32;x<W;x+=32){c.beginPath();c.moveTo(x,14);c.lineTo(x,H-14);c.stroke()}for(let y=32;y<H;y+=32){c.beginPath();c.moveTo(14,y);c.lineTo(W-14,y);c.stroke()}c.restore();
 for(const e of effects){const alpha=Math.max(0,e.life/e.max);c.save();c.globalAlpha=alpha;c.strokeStyle=e.color;c.lineWidth=e.width||2;c.shadowColor=e.color;c.shadowBlur=12;c.beginPath();c.arc(e.x,e.y,e.r*(1+(1-alpha)*.5),0,Math.PI*2);c.stroke();c.restore()}
 for(const u of units)if(u.alive)drawEntity(c,u);
 }}
