export class Arena {
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.W=0;this.H=0;this.dpr=1;this.tile=15;this.cols=0;this.rows=0;this.cells=[]}
 resize(){const r=this.canvas.getBoundingClientRect();if(!r.width||!r.height)return;this.dpr=Math.min(devicePixelRatio||1,2);this.canvas.width=Math.round(r.width*this.dpr);this.canvas.height=Math.round(r.height*this.dpr);this.W=r.width;this.H=r.height;this.tile=Math.max(10,Math.min(17,Math.floor(this.W/58)));this.buildGrid()}
 buildGrid(){this.cols=Math.ceil(this.W/this.tile);this.rows=Math.ceil(this.H/this.tile);this.cells=Array.from({length:this.cols*this.rows},(_,k)=>({x:k%this.cols,y:Math.floor(k/this.cols),owner:-1}))}
 claim(unit,x,y,r=2){for(let yy=Math.max(0,Math.floor(y/this.tile-r));yy<=Math.min(this.rows-1,Math.floor(y/this.tile+r));yy++)for(let xx=Math.max(0,Math.floor(x/this.tile-r));xx<=Math.min(this.cols-1,Math.floor(x/this.tile+r));xx++){if(Math.hypot((xx+.5)*this.tile-x,(yy+.5)*this.tile-y)<r*this.tile&&this.cells[yy*this.cols+xx].owner!==unit.id){this.cells[yy*this.cols+xx].owner=unit.id;unit.claims++}}}
 claimLine(unit,x1,y1,x2,y2,r){const d=Math.hypot(x2-x1,y2-y1),n=Math.max(1,Math.ceil(d/(this.tile*.4)));for(let i=0;i<=n;i++){const t=i/n;this.claim(unit,x1+(x2-x1)*t,y1+(y2-y1)*t,r)}}
 draw(units,cast,drawEntity){const {ctx:c,W,H,tile,cols,rows,dpr}=this;if(!W||!H)return;c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#09080e';c.fillRect(0,0,W,H);const g=c.createRadialGradient(W*.5,H*.5,8,W*.5,H*.5,Math.max(W,H)*.7);g.addColorStop(0,'#211423');g.addColorStop(1,'#09080e');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(const cell of this.cells){const x=cell.x*tile,y=cell.y*tile;if(cell.owner<0){c.fillStyle=((cell.x+cell.y)%2)?'#15121b':'#18141e';c.fillRect(x,y,tile,tile)}else{c.globalAlpha=.24;c.fillStyle=cast[cell.owner].color;c.fillRect(x+.6,y+.6,tile-1.2,tile-1.2);c.globalAlpha=1}}
 c.strokeStyle='#302636';c.lineWidth=.65;c.beginPath();for(let x=0;x<=cols;x++){c.moveTo(x*tile,0);c.lineTo(x*tile,rows*tile)}for(let y=0;y<=rows;y++){c.moveTo(0,y*tile);c.lineTo(cols*tile,y*tile)}c.stroke();
 for(const u of units){if(u.trail.length<2)continue;c.beginPath();u.trail.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.strokeStyle=cast[u.id].color;c.globalAlpha=.52;c.lineWidth=2;c.stroke();c.globalAlpha=1}
 for(const u of units)if(u.alive)drawEntity(c,u,cast[u.id]);
 }
}