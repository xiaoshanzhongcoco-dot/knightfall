'use strict';
(() => {
  const make = (base, name, sub, hp, dmg, spd, cd, colors) => ({
    ...base, name, sub, hp, dmg, spd, cd, trim: colors.trim, glow: colors.glow,
    passive: base.passive, bio: sub,
    skin: { ...base.skin, ...colors.skin }
  });
  CHARACTERS.push(
    make(CHARACTERS[1], '岚影骑士', '疾行 · 青岚', 150, .97, 1.2, .88, {trim:'#84efca',glow:'96,230,190',skin:{armL:'#558f83',armM:'#285c58',armD:'#122f37',helm:'#285c58',helmTop:'#74b8a2',cape:'#102c33',capeIn:'100,235,195',echo:'100,235,195',eye:'175,255,220',tabard:'#183e3c',trim:'#b6e2b3',emblem:'#b6e2b3'}}),
    make(CHARACTERS[2], '曜金骑士', '守御 · 金辉', 195, 1.08, .96, 1, {trim:'#ffd588',glow:'255,205,110',skin:{armL:'#9a7946',armM:'#60513b',armD:'#302820',helm:'#62523b',helmTop:'#bf9c5b',cape:'#292016',capeIn:'255,200,105',echo:'255,205,110',eye:'255,235,165',tabard:'#3d3023',trim:'#f1d18c',emblem:'#f1d18c'}}),
    make(CHARACTERS[0], '暮紫骑士', '术攻 · 紫辉', 155, 1.12, 1.02, .92, {trim:'#d1aeff',glow:'185,130,255',skin:{armL:'#755c9a',armM:'#46345f',armD:'#231a34',helm:'#46345f',helmTop:'#9577bd',cape:'#1b142d',capeIn:'185,130,255',echo:'185,130,255',eye:'235,195,255',tabard:'#302040',trim:'#d8b9ff',emblem:'#d8b9ff'}})
  );
  const key='knight2d.skins.v1';
  let data={kills:0,bosses:0,selected:{}};
  try { const saved=JSON.parse(localStorage.getItem(key)||'{}'); data={...data,...saved,selected:saved.selected||{}}; } catch (_) {}
  data.clears = data.clears && typeof data.clears === 'object' ? data.clears : {};
  data.skill = data.skill && typeof data.skill === 'object' ? data.skill : {};
  function save(){try{localStorage.setItem(key,JSON.stringify(data));}catch(_){}}
  const variants=[
    {name:'原初',en:'Origin',condition:'初始拥有',conditionEn:'Available',bonus:'生命 +5%',bonusEn:'HP +5%',hp:1.05,dmg:1,spd:1,cd:1},
    {name:'猎锋',en:'Hunter',condition:'累计击败 50 个敌人',conditionEn:'Defeat 50 enemies',bonus:'伤害 +8%',bonusEn:'Damage +8%',hp:1,dmg:1.08,spd:1,cd:1,arm:'#8a6648',light:'#d5b57d',cape:'#34251c'},
    {name:'星耀',en:'Starlight',condition:'累计击败 3 个首领',conditionEn:'Defeat 3 bosses',bonus:'移速 +5% · 冷却 -5%',bonusEn:'Speed +5% · cooldown -5%',hp:1,dmg:1,spd:1.05,cd:.95,arm:'#565b92',light:'#bfcaff',cape:'#1b1e3a'}
  ];
  const skinNames = [
    ['苍蓝初誓','深海猎锋','苍穹星铠'], ['霜誓初雪','冰川猎影','极光霜冠'],
    ['赤誓铁甲','熔岩猎锋','血月王铠'], ['岚影轻甲','翠林猎影','风暴羽铠'],
    ['曜金守卫','沙海猎锋','圣辉王铠'], ['暮紫秘甲','幽夜猎影','星耀魔铠']
  ];
  const skinNamesEn = [
    ['Azure Oath','Deepsea Hunter','Skyforged'], ['First Frost','Glacier Hunter','Aurora Crown'],
    ['Crimson Oath','Lava Hunter','Blood Moon'], ['Gale Scout','Forest Hunter','Stormwing'],
    ['Golden Guard','Dune Hunter','Sun King'], ['Twilight Mage','Night Hunter','Starlight']
  ];
  const skinColors = [
    [['#264e77','#78c7ec','#0b2036'],['#415db3','#bee9ff','#141947']],
    [['#41627b','#d5f4fc','#1c3448'],['#6588a4','#e5ffff','#172d4a']],
    [['#793b2d','#ef9b65','#31130e'],['#6c254e','#ffb7ae','#300d25']],
    [['#30634c','#a8d888','#102d21'],['#278276','#c6ffee','#103d42']],
    [['#806139','#f3d496','#352717'],['#96722f','#fff1a6','#443112']],
    [['#513962','#b994d5','#241332'],['#524ca0','#e0c8ff','#171540']]
  ];
  function cleared(c,i){return !!(data.clears[c] && data.clears[c][i]);}
  function eligible(i,c=selIdx){return !!window.skinTestMode || i===0 || cleared(c,i-1);}
  function unlocked(i,c=selIdx){return !!window.skinCommerce && window.skinCommerce.has(c,i);}
  function selected(i){const n=Number(data.selected[i])||0;return unlocked(n,i)&&n<variants.length?n:0;}
  function allSkins(c){return [0,1,2].every(i=>unlocked(i,c));}
  function allCleared(c){return [0,1,2].every(i=>cleared(c,i));}
  const names=['苍蓝雷鸣','霜誓冰封','赤誓战吼','岚影风暴','曜金圣盾','暮紫星耀'];
  const enNames=['Azure Thunder','Frost Prison','Crimson Roar','Gale Storm','Golden Aegis','Twilight Flash'];
  let abilityCooldown=0;
  function owned(c){return c===selIdx ? allSkins(c) : allCleared(c);}
  function abilityFor(c){const n=data.skill[c] === undefined ? NaN : Number(data.skill[c]);if(n===-1)return -1;return Number.isInteger(n)&&n>=0&&n<6&&(n===c?allSkins(c):allCleared(n))?n:(allSkins(c)?c:-1);}
  const oldSpawn=spawnAt;
  spawnAt=function(...args){const e=oldSpawn(...args);const level=selected(charIdx);e.hp=Math.round(e.hp*(1+level*.25));e.maxhp=e.hp;e.dmg*=1+level*.12;return e;};
  const oldAdvance=advance,oldNext=enterNextLevel;
  function creditWin(before){if(before!=='win' && run.phase==='win'){const c=charIdx,i=selected(c);if(!Array.isArray(data.clears[c]))data.clears[c]=[false,false,false];data.clears[c][i]=true;save();}}
  advance=function(){const before=run.phase;oldAdvance();creditWin(before);};
  enterNextLevel=function(){const before=run.phase;oldNext();creditWin(before);};
  const oldHud=drawHUD;drawHUD=function(){oldHud();const id=abilityFor(charIdx);if(id<0)return;ctx.save();ctx.textAlign='right';ctx.font='bold 13px Microsoft YaHei';ctx.fillStyle='#ffde8a';ctx.fillText((settings.lang==='en'?'E '+enNames[id]:'E '+names[id])+(abilityCooldown>0?'  '+Math.ceil(abilityCooldown)+'s':(settings.lang==='en'?' READY':' 就绪')),VW-20,VH-22);ctx.restore();};
  const oldRestart=restart;restart=function(){oldRestart();abilityCooldown=0;};
  const oldUpdate=update;
  update=function(dt){
    if(!selecting && run.phase==='wave' && tapped('KeyE') && abilityCooldown<=0){
      const id=abilityFor(charIdx), tier=selected(charIdx);
      if(id>=0){
        abilityCooldown=30;const power=1+tier*.25;
        flash=Math.max(flash,.35);shake=Math.max(shake,8);
        ringFx(player.x,player.y-45,650,CHARACTERS[id].glow,.8,14);
        floatText(player.x,player.y-120,names[id],'#fff3bc',24);
        if(id===4){player.guard=Math.min(player.gmax,player.guard+55*power);player.hp=Math.min(player.maxhp,player.hp+20*power);player.invT=Math.max(player.invT,1+tier*.3);}
        for(const e of enemies){
          if(e.dead)continue;
          const dx=e.x-player.x;
          if(id===5){e.stun=Math.max(e.stun,5+tier);damageEnemy(e,30*power,Math.sign(dx)*120,true,!!e.headOnly);}
          else if(id===0){damageEnemy(e,75*power,Math.sign(dx)*250,true,!!e.headOnly);e.stun=Math.max(e.stun,1.2);}
          else if(id===1){damageEnemy(e,35*power,Math.sign(dx)*100,false,!!e.headOnly);e.stun=Math.max(e.stun,3+tier*.5);}
          else if(id===2){damageEnemy(e,95*power,Math.sign(dx)*600,true,!!e.headOnly);}
          else if(id===3){damageEnemy(e,50*power,Math.sign(dx)*850,false,!!e.headOnly);e.stun=Math.max(e.stun,1.5);}
        }
      }
    }
    if(!selecting && run.phase==='wave')abilityCooldown=Math.max(0,abilityCooldown-dt);
    oldUpdate(dt);
  }; 
  let skinMessage='';
  let preview=selected(charIdx);
  try { const n=Number(localStorage.getItem('knight2d.char')); if(Number.isInteger(n)&&n>=0&&n<CHARACTERS.length){charIdx=selIdx=n;preview=selected(n);} }catch(_){}

  CH=function(){
    const index=selecting ? selIdx : charIdx;
    const tier=selecting ? preview : selected(index);
    const base=CHARACTERS[index], v=variants[tier];
    if(!v.arm) return {...base,hp:base.hp*v.hp,dmg:base.dmg*v.dmg,spd:base.spd*v.spd,cd:base.cd*v.cd};
    const [armor,light,cape]=skinColors[index][tier-1];
    return {...base,hp:base.hp*v.hp,dmg:base.dmg*v.dmg,spd:base.spd*v.spd,cd:base.cd*v.cd,
      skin:{...base.skin,armL:light,armM:armor,armD:cape,helm:armor,helmTop:light,cape,trim:light,emblem:light,plume:armor,plume2:light,horn:light}};
  };
  const oldHit=damageEnemy;
  damageEnemy=function(e,...args){const alive=!e.dead;const result=oldHit(e,...args);if(alive&&e.dead){data.kills++;if(e.boss||e.mini)data.bosses++;save();}return result;};
  const oldInit=initSelect;
  initSelect=function(){oldInit();preview=selected(selIdx);};
  window.roster={
    get tier(){return preview;},
    name(i){return (settings.lang==='en'?skinNamesEn:skinNames)[selIdx][i];},
    bonus(i){return settings.lang==='en'?variants[i].bonusEn:variants[i].bonus;},
    unlocked, eligible, cleared, selected,
    notifyLocked(){skinMessage=eligible(preview)?T('请先点击购买并装备','Choose Buy & equip first'):T('先用上一款皮肤通关','Clear the previous skin first');},
    choose(i,t){selIdx=i;preview=t??selected(i);skinMessage='';},
    get message(){return skinMessage;},
    get ability(){const id=abilityFor(selIdx);return (settings.lang==='en'?enNames:names)[id];},
    cycle(){
    if(tapped('KeyE')){let current=abilityFor(selIdx);for(let i=1;i<=7;i++){const candidate=(Math.max(-1,current)+i)%7;const id=candidate===6?-1:candidate;if(id===-1 || owned(id)){data.skill[selIdx]=id;save();break;}}}
    },
    equip(){
      if(!unlocked(preview)){
        if(!eligible(preview)){skinMessage=T('先用上一款皮肤通关','Clear the previous skin');return false;}
        const result=window.skinCommerce.buy(selIdx,preview);
        if(result!=='purchased'){
          skinMessage=result==='insufficient'?T('材料不足','Insufficient funds'):T('交易失败','Purchase failed');
          return false;
        }
      }
      data.selected[selIdx]=preview;
      save();
      applyCharacter(selIdx);
      skinMessage=T('已装备','Equipped');
      return true;
    }
  };
})();
