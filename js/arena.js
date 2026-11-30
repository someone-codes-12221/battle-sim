export class Arena {
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.W=0;this.H=0;this.dpr=1}
 resize(){const r=this.canvas.getBoundingClientRect();if(!r.width||!r.height)return;this.dpr=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(r.width*this.dpr);this.canvas.height=Math.round(r.height*this.dpr);this.W=r.width;this.H=r.height}
 draw(units,drawEntity,effects){const c=this.ctx,{W,H,dpr}=this;if(!W||!H)return;c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#09080e';c.fillRect(0,0,W,H);
 const g=c.createRadialGradient(W*.5,H*.48,8,W*.5,H*.5,Math.max(W,H)*.72);g.addColorStop(0,'#241625');g.addColorStop(1,'#08070c');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.strokeStyle='#302433';c.lineWidth=1;c.strokeRect(12,12,W-24,H-24);
 c.globalAlpha=.18;c.strokeStyle='#66516b';c.setLineDash([3,8]);c.beginPath();c.arc(W/2,H/2,Math.min(W,H)*.22,0,Math.PI*2);c.stroke();c.setLineDash([]);c.globalAlpha=1;
 for(const e of effects){c.globalAlpha=Math.max(0,e.life/e.max);c.strokeStyle=e.color;c.lineWidth=e.width||3;c.beginPath();c.arc(e.x,e.y,e.r,0,Math.PI*2);c.stroke();c.globalAlpha=1}
 for(const u of units)if(u.alive)drawEntity(c,u);
 }}
