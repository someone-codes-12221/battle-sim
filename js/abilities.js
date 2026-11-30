// Abilities alter collision outcomes or passive stats only. No ability chooses a direction or opponent.
export function passiveAbilityTick(u,dt,emit){
 u.specialTimer-=dt;u.phaseTimer=Math.max(0,u.phaseTimer-dt);u.speedBoost=Math.max(0,u.speedBoost-dt);
 if(u.specialTimer>0)return;
 if(u.special==='oracle'&&u.hp<u.maxHp){const heal=Math.min(3,u.maxHp-u.hp);u.hp+=heal;emit(u.x,u.y,u.color,19)}
 if(u.special==='mirage')u.phaseTimer=.42;
 if(u.special==='phantom')u.phaseTimer=.24;
 u.specialTimer=u.special==='oracle'?4.5: u.special==='mirage'?5.2: u.special==='phantom'?4.1:3.8;
}
export function collisionAbility(attacker,defender,damage,emit){
 let finalDamage=damage;
 if(attacker.special==='berserker')finalDamage*=1+Math.max(0,(1-attacker.hp/attacker.maxHp))*.75;
 if(attacker.special==='blitz')finalDamage*=1+Math.min(.5,Math.hypot(attacker.vx,attacker.vy)/380);
 if(attacker.special==='vampire')attacker.hp=Math.min(attacker.maxHp,attacker.hp+finalDamage*.2);
 if(attacker.special==='splitter'){attacker.decoys=Math.min(3,attacker.decoys+1);emit(attacker.x,attacker.y,attacker.color,24,'split')}
 if(attacker.special==='static')emit(attacker.x,attacker.y,attacker.color,42,'electric');
 if(attacker.special==='pyre')emit(defender.x,defender.y,attacker.color,31,'burn');
 if(attacker.special==='dread')attacker.speedBoost=1.1;
 if(attacker.special==='phantom'&&defender.phaseTimer>0)finalDamage=0;
 if(attacker.special==='mirage'&&attacker.phaseTimer>0)finalDamage*=.25;
 return finalDamage;
}
export function knockbackScale(u){return u.special==='tank'?.42:u.special==='juggernaut'?1.48:1}
