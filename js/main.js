import { CAST, INITIAL_FIGHTERS } from './config.js';
import { Arena } from './arena.js';
import { CharacterEngine } from './character-engine.js';
import { renderArena } from './renderer.js';
import { BattleUI } from './ui.js';
const $=id=>document.getElementById(id),canvas=$('field'),arena=new Arena(canvas),engine=new CharacterEngine(arena),ui=new BattleUI();
let chosen=new Set(INITIAL_FIGHTERS),running=false,raf=0,last=0;
function draw(){renderArena(arena,engine.units)}
function update(){ui.update(engine,arena)}
function pause(){running=false;cancelAnimationFrame(raf)}
function reset(){pause();engine.reset([...chosen]);ui.log('The entities have entered the garden.');update();draw();$('overlay').textContent=chosen.size>=2?'READY TO BEGIN':'SELECT AT LEAST TWO ENTITIES';$('overlay').classList.remove('hidden');ui.setStatus('SYSTEM IDLE<br>AWAITING COMBATANTS','○ STANDBY')}
function start(){if(engine.units.length<2)reset();if(engine.units.length<2)return;running=true;last=0;$('overlay').classList.add('hidden');ui.setStatus('SIMULATION LIVE<br>NO MERCY IN THE GARDEN','● HOSTILITIES ACTIVE');raf=requestAnimationFrame(loop)}
function loop(t){if(!running)return;const dt=Math.min((t-last||16)/1000,.035)*Number($('speed').value);last=t;engine.step(dt);draw();if(engine.frame%6===0)update();if(engine.units.filter(u=>u.alive).length<=1){pause();const win=engine.units.find(u=>u.alive);ui.setStatus((win?CAST[win.id].name+' DOMINATES':'MUTUAL RUIN')+'<br>THE GARDEN FALLS SILENT','■ CONFLICT ENDED');ui.log(win?CAST[win.id].name+' controls the field.':'No entity survived.');$('overlay').textContent=win?CAST[win.id].name+' REMAINS':'MUTUAL RUIN';$('overlay').classList.remove('hidden');update();return}raf=requestAnimationFrame(loop)}
ui.renderRoster(chosen,(id,checked)=>{checked?chosen.add(id):chosen.delete(id);ui.renderRoster(chosen,(next,value)=>{value?chosen.add(next):chosen.delete(next);reset()});reset()});
$('start').onclick=()=>running?pause():start();$('reset').onclick=reset;$('step').onclick=()=>{if(!running){engine.step(.08);draw();update();$('overlay').classList.add('hidden')}};window.addEventListener('resize',()=>{arena.resize();reset()});arena.resize();reset();