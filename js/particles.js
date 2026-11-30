export class ParticleSystem{
 constructor(){this.items=[]}
 emit(x,y,color,count=12,power=100){for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,s=power*(.25+Math.random()*.75);this.items.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.22+Math.random()*.34,max:.56,size:1+Math.random()*2.4,color})}if(this.items.length>420)this.items.splice(0,this.items.length-420)}
 update(dt){for(const p of this.items){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97;p.vy*=.97;p.life-=dt}this.items=this.items.filter(p=>p.life>0)}
 draw(c){for(const p of this.items){c.save();c.globalAlpha=Math.max(0,p.life/p.max);c.fillStyle=p.color;c.shadowColor=p.color;c.shadowBlur=8;c.beginPath();c.arc(p.x,p.y,p.size,0,Math.PI*2);c.fill();c.restore()}}
}
