// Fighter stats tune collision combat; no field below controls direction or targeting.
export const CAST = [
 {name:'BERSERKER',kind:'RAGE ENGINE',color:'#ff536d',shape:'fang',radius:19,speed:126,damage:19,mass:1.0,knock:118,hp:112,ability:'Rage: damage rises as health falls',special:'berserker'},
 {name:'TITAN',kind:'IRON BULWARK',color:'#b5a0e8',shape:'anvil',radius:25,speed:76,damage:13,mass:2.3,knock:82,hp:150,ability:'Tank: massive mass resists knockback',special:'tank'},
 {name:'PHANTOM',kind:'VEIL WALKER',color:'#80d7e8',shape:'shard',radius:17,speed:142,damage:10,mass:.75,knock:100,hp:92,ability:'Phase: sometimes ignores impact damage',special:'phantom'},
 {name:'SPLITTER',kind:'FRACTURE CORE',color:'#c0e27c',shape:'split',radius:19,speed:112,damage:11,mass:.95,knock:105,hp:105,ability:'After impact, sheds short-lived decoys',special:'splitter'},
 {name:'VAMPIRE',kind:'BLOOD ORBIT',color:'#e77ac2',shape:'orb',radius:20,speed:105,damage:12,mass:1.1,knock:98,hp:110,ability:'Leeches a little health on impact',special:'vampire'},
 {name:'BLITZ',kind:'KINETIC WISP',color:'#ffd16a',shape:'bolt',radius:15,speed:190,damage:9,mass:.65,knock:145,hp:88,ability:'Fastest body; extra damage from speed',special:'blitz'},
 {name:'JUGGERNAUT',kind:'GRAVITY MAUL',color:'#ec9a65',shape:'maul',radius:27,speed:82,damage:16,mass:2.5,knock:158,hp:138,ability:'Heavy collision sends bodies flying',special:'juggernaut'},
 {name:'STATIC',kind:'ARC RELIC',color:'#8e9bff',shape:'crown',radius:18,speed:118,damage:10,mass:1,knock:102,hp:100,ability:'Impact releases a small electric burst',special:'static'},
 {name:'MIRAGE',kind:'GLASS COMET',color:'#8be0ba',shape:'diamond',radius:16,speed:154,damage:11,mass:.72,knock:110,hp:94,ability:'Occasionally gains brief collision immunity',special:'mirage'},
 {name:'PYRE',kind:'CINDER HEART',color:'#ff925e',shape:'flame',radius:21,speed:108,damage:14,mass:1.15,knock:112,hp:108,ability:'Impact leaves a brief burning burst',special:'pyre'},
 {name:'ORACLE',kind:'ECHO SIGIL',color:'#d7c7ff',shape:'eye',radius:18,speed:116,damage:12,mass:1,massExtra:.2,knock:104,hp:102,ability:'Passive pulse occasionally restores health',special:'oracle'},
 {name:'DREAD',kind:'NIGHT HOUND',color:'#a7b0bd',shape:'skull',radius:22,speed:98,damage:15,mass:1.5,knock:122,hp:120,ability:'Impact grants a short speed surge',special:'dread'}
];
export const INITIAL_FIGHTERS = CAST.map((_,i)=>i);
export const ARENA_PADDING = 34;
export const MAX_PARTICLES = 360;
