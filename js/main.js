import {CAST,INITIAL_FIGHTERS} from './config.js';
import {Arena} from './arena.js';
import {CharacterEngine} from './character-engine.js';
import {renderArena} from './renderer.js';
import {BattleUI} from './ui.js';
const $=id=>document.getElementById(id),canvas=$('field'),arena=new Arena(canvas),ui=new BattleUI();
const engine=new CharacterEngine(arena,msg=>ui.log(msg));
let chosen=new Set(INITIAL_FIGHTERS),running=false,raf=0,last=0;
function draw(){renderArena(arena,engine.units,engine.effects)}
function update(){ui.update(engine)}
function pause(){running=false;cancelAnimationFrame(raf)}
function renderRoster(){ui.renderRoster(chosen,(id,checked)=>{checked?chosen.add(id):chosen.delete(id);renderRoster();reset()})}
function reset(){pause();engine.reset([...chosen]);ui.log('Fighters enter the Blacksite.');update();draw();$('overlay').textContent=chosen.size>=2?'READY TO FIGHT':'SELECT AT LEAST TWO FIGHTERS';$('overlay').classList.remove('hidden');ui.setStatus('SYSTEM IDLE<br>AWAITING FIGHTERS','○ STANDBY')}
function finish(){pause();const win=engine.units.find(u=>u.alive);ui.setStatus((win?CAST[win.id].name+' WINS':'DOUBLE KNOCKOUT')+'<br>FIGHT COMPLETE','■ MATCH ENDED');ui.log(win?CAST[win.id].name+' is the last fighter standing.':'Nobody survived the match.');$('overlay').textContent=win?win.name+' WINS':'DOUBLE KNOCKOUT';$('overlay').classList.remove('hidden');update()}
function start(){if(chosen.size<2)return;if(engine.units.length!==chosen.size)reset();running=true;last=0;$('overlay').classList.add('hidden');ui.setStatus('SIMULATION LIVE<br>ALL FIGHTERS ENGAGED','● COMBAT ACTIVE');raf=requestAnimationFrame(loop)}
function loop(t){if(!running)return;const dt=Math.min((t-last||16)/1000,.035)*Number($('speed').value);last=t;engine.step(dt);draw();if(engine.frame%5===0)update();if(engine.units.filter(u=>u.alive).length<=1){finish();return}raf=requestAnimationFrame(loop)}
$('start').onclick=()=>running?pause():start();$('reset').onclick=reset;$('step').onclick=()=>{if(!running&&engine.units.filter(u=>u.alive).length>1){engine.step(.08);draw();update();$('overlay').classList.add('hidden')}};window.addEventListener('resize',()=>{arena.resize();reset()});renderRoster();arena.resize();reset();
