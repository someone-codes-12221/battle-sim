import {CAST} from './config.js?v=20261130d';
export class BattleUI{
 constructor(){this.$=id=>document.getElementById(id)}
 renderRoster(chosen,onChange){
  const root=this.$('roster');if(!root)return;
  root.replaceChildren();
  CAST.forEach((c,i)=>{
   const label=document.createElement('label');label.className='fighter'+(chosen.has(i)?' selected':'');
   const input=document.createElement('input');input.type='checkbox';input.dataset.id=String(i);input.checked=chosen.has(i);
   input.addEventListener('change',()=>onChange(i,input.checked));
   const swatch=document.createElement('i');swatch.className='swatch';swatch.style.background=c.color;swatch.style.color=c.color;
   const info=document.createElement('span');const name=document.createElement('b');name.textContent=c.name;const detail=document.createElement('small');detail.textContent=c.kind+' · '+c.ability;info.append(name,detail);
   const tag=document.createElement('span');tag.className='tag';tag.textContent=String(i+1).padStart(2,'0');
   label.append(input,swatch,info,tag);root.append(label);
  });
 }
 renderHealthRails(engine){
  const units=engine.units;
  const top=this.$('hp-top'),bottom=this.$('hp-bottom');if(!top||!bottom)return;
  top.replaceChildren();bottom.replaceChildren();
  units.forEach((u,i)=>{
   const s=CAST[u.id],card=document.createElement('div');card.className='hp-card'+(u.alive?'':' knocked');
   const head=document.createElement('div');head.className='hp-head';
   const name=document.createElement('b');name.textContent=s.name;
   const value=document.createElement('span');value.textContent=u.alive?Math.ceil(u.hp)+' HP':'OUT';
   head.append(name,value);
   const track=document.createElement('div');track.className='hp-track';
   const fill=document.createElement('i');fill.style.width=Math.max(0,u.hp/u.maxHp*100)+'%';fill.style.background=s.color;track.append(fill);
   card.append(head,track);(i%2===0?top:bottom).append(card);
  });
 }
 update(engine){const units=engine.units,alive=units.filter(u=>u.alive);this.renderHealthRails(engine);this.$('turn').textContent=String(engine.frame).padStart(4,'0');this.$('alive').textContent=String(alive.length).padStart(2,'0');this.$('fallen').textContent=String(units.length-alive.length).padStart(2,'0');this.$('hits').textContent=String(engine.collisions).padStart(3,'0');this.$('damage').textContent=String(Math.round(engine.totalDamage)).padStart(3,'0');this.$('winner').textContent=engine.winner?CAST[engine.winner.id].name:'—';this.$('leaders').innerHTML=units.map(u=>'<div class="fighter"><i class="swatch" style="background:'+CAST[u.id].color+'"></i><span><b>'+CAST[u.id].name+'</b><small>'+(u.alive?'ACTIVE · '+Math.ceil(u.hp)+' / '+u.maxHp+' HP':'KNOCKED OUT · '+u.kills+' KOs')+'</small></span><span class="tag">'+u.kills+' KO</span></div>').join('')}
 log(message){const el=document.createElement('div');el.className='event';el.textContent=message;this.$('feed').prepend(el);while(this.$('feed').children.length>12)this.$('feed').lastChild.remove()}
 setStatus(state,live){this.$('state').innerHTML=state;this.$('live').textContent=live}
}