import {CAST} from './config.js';
export class BattleUI{
 constructor(){this.$=id=>document.getElementById(id)}
 renderRoster(chosen,onChange){this.$('roster').innerHTML=CAST.map((c,i)=>'<label class="fighter '+(chosen.has(i)?'selected':'')+'"><input type="checkbox" data-id="'+i+'" '+(chosen.has(i)?'checked':'')+'><i class="swatch" style="background:'+c.color+'"></i><span><b>'+c.name+'</b><small>'+c.kind+' · '+c.desc+'</small></span><span class="tag">0'+(i+1)+'</span></label>').join('');this.$('roster').querySelectorAll('input').forEach(el=>el.onchange=()=>onChange(+el.dataset.id,el.checked))}
 update(engine){const units=engine.units;this.$('turn').textContent=String(engine.frame).padStart(4,'0');this.$('alive').textContent=String(units.filter(u=>u.alive).length).padStart(2,'0');this.$('fallen').textContent=String(units.filter(u=>!u.alive).length).padStart(2,'0');this.$('hits').textContent=String(engine.hits).padStart(3,'0');this.$('leaders').innerHTML=units.map(u=>'<div class="fighter"><i class="swatch" style="background:'+CAST[u.id].color+'"></i><span><b>'+CAST[u.id].name+'</b><small>'+(u.alive?'ACTIVE · '+Math.ceil(u.hp)+' HP':'KNOCKED OUT · '+u.kills+' KOs')+'</small></span><span class="tag">'+u.kills+' KO</span></div>').join('')}
 log(message){const el=document.createElement('div');el.className='event';el.textContent=message;this.$('feed').prepend(el);while(this.$('feed').children.length>10)this.$('feed').lastChild.remove()}
 setStatus(state,live){this.$('state').innerHTML=state;this.$('live').textContent=live}
}}
