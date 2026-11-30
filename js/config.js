// Fighter stats tune collision combat; no field below controls direction or targeting.
export const CAST=[
{name:'BERSERKER',kind:'RAGE ENGINE',color:'#ff536d',shape:'fang',radius:14,speed:126,damage:19,mass:1,hp:112,knock:118,ability:'Rage damage rises as health falls',special:'berserker'},
{name:'TITAN',kind:'IRON BULWARK',color:'#b5a0e8',shape:'anvil',radius:13,speed:76,damage:13,mass:2.3,hp:150,knock:82,ability:'Heavy mass resists knockback',special:'tank'},
{name:'PHANTOM',kind:'VEIL WALKER',color:'#80d7e8',shape:'shard',radius:12,speed:142,damage:10,mass:.75,hp:92,knock:100,ability:'Briefly phases through impact damage',special:'phantom'},
{name:'SPLITTER',kind:'FRACTURE CORE',color:'#c0e27c',shape:'split',radius:14,speed:112,damage:11,mass:.95,hp:105,knock:105,ability:'Impact sheds short-lived decoy rings',special:'splitter'},
{name:'VAMPIRE',kind:'BLOOD ORBIT',color:'#e77ac2',shape:'orb',radius:14,speed:105,damage:12,mass:1.1,hp:110,knock:98,ability:'Leeches health on collision',special:'vampire'},
{name:'BLITZ',kind:'KINETIC WISP',color:'#ffd16a',shape:'bolt',radius:11,speed:190,damage:9,mass:.65,hp:88,knock:145,ability:'High speed increases impact damage',special:'blitz'},
{name:'JUGGERNAUT',kind:'GRAVITY MAUL',color:'#ec9a65',shape:'maul',radius:19,speed:82,damage:16,mass:2.5,hp:138,knock:158,ability:'Heavy collision sends bodies flying',special:'juggernaut'},
{name:'STATIC',kind:'ARC RELIC',color:'#8e9bff',shape:'crown',radius:13,speed:118,damage:10,mass:1,hp:100,knock:102,ability:'Impact releases an electric burst',special:'static'},
{name:'MIRAGE',kind:'GLASS COMET',color:'#8be0ba',shape:'diamond',radius:12,speed:154,damage:11,mass:.72,hp:94,knock:110,ability:'Periodic brief collision resistance',special:'mirage'},
{name:'PYRE',kind:'CINDER HEART',color:'#ff925e',shape:'flame',radius:15,speed:108,damage:14,mass:1.15,hp:108,knock:112,ability:'Impact leaves a burning burst',special:'pyre'},
{name:'ORACLE',kind:'ECHO SIGIL',color:'#d7c7ff',shape:'eye',radius:13,speed:116,damage:12,mass:1,hp:102,knock:104,ability:'Passive pulse restores a little health',special:'oracle'},
{name:'DREAD',kind:'NIGHT HOUND',color:'#a7b0bd',shape:'skull',radius:16,speed:98,damage:15,mass:1.5,hp:120,knock:122,ability:'Impact grants a brief speed surge',special:'dread'}];
export const INITIAL_FIGHTERS=CAST.map((_,i)=>i);
export const ARENA_PADDING=34;