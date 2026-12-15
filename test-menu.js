'use strict';
(() => {
  const checkpointKey='knight2d.checkpoint.v1';
  let checkpoint=null, panel=false, info='';
  try {
    const saved=JSON.parse(localStorage.getItem(checkpointKey)||'null');
    if(saved && Number.isInteger(saved.level) && saved.level>=0 && saved.level<LEVELS.length &&
       Number.isInteger(saved.wave) && saved.wave>=0 && saved.wave<LEVELS[saved.level].waves.length) checkpoint=saved;
  } catch (_) {}
  window.skinTestMode=false;
  function savePoint(){
    if(!['intro','wave'].includes(run.phase)) return;
    const next={level:run.level,wave:run.wave};
    if(next.wave<0 || next.wave>=LEVELS[next.level].waves.length) return;
    if(checkpoint && checkpoint.level===next.level && checkpoint.wave===next.wave) return;
    try {localStorage.setItem(checkpointKey,JSON.stringify(next));checkpoint=next;} catch (_) {}
  }
  const nextLevel=enterNextLevel, advanceWave=advance;
  enterNextLevel=function(){nextLevel();savePoint();};
  advance=function(){advanceWave();savePoint();};
  const start=beginRun;
  beginRun=function(){
    start();
    if(checkpoint){
      const saved={...checkpoint};
      jump(saved.level);
      run.wave=saved.wave;
    } else savePoint();
  };
  const jump=jumpToLevel;
  jumpToLevel=function(i){jump(i);savePoint();};
  const tick=update;
  update=function(dt){
    if(tapped('F8')){
      panel=!panel;info='';pressed.delete('F8');mouse.clicked=false;
    }
    if(panel){
      if(tapped('Escape'))panel=false;
      if(tapped('KeyT')){
        window.skinTestMode=!window.skinTestMode;
        info=window.skinTestMode?'皮肤和技能测试已开启':'皮肤和技能测试已关闭';
      }
      if(tapped('KeyG')){
        for(const k of ['coin','crystal','diamond'])wallet[k]+=5000;
        saveWallet();
        info='已增加各 5000 金币、水晶和钻石';
      }
      if(tapped('KeyR')){
        try{localStorage.removeItem(checkpointKey);checkpoint=null;info='已清除关卡进度，下次从第 1 关开始';}
        catch(_){info='无法清除关卡进度';}
      }
      pressed.clear();mouse.clicked=false;mouse.down=false;return;
    }
    tick(dt);
  };
  function drawPanel(){
    if(!panel)return;
    const en=settings.lang==='en';
    ctx.save();ctx.fillStyle='rgba(2,8,18,.93)';ctx.fillRect(115,90,730,365);
    ctx.strokeStyle='#b89c69';ctx.lineWidth=2;ctx.strokeRect(115,90,730,365);
    ctx.textAlign='center';ctx.fillStyle='#ffe3a3';ctx.font='bold 25px Microsoft YaHei';
    ctx.fillText(en?'TEST MENU':'测试功能',480,132);
    ctx.fillStyle='#d9e5ed';ctx.font='16px Microsoft YaHei';
    ctx.fillText(en?'T  Toggle all skins and skills for testing':'T  开关皮肤和技能测试',480,188);
    ctx.fillText(en?'G  Add 5,000 of each currency':'G  增加 5000 金币、水晶和钻石',480,226);
    ctx.fillText(en?'R  Clear saved checkpoint':'R  清除关卡进度',480,264);
    ctx.fillText(en?'F8 / Esc Close':'F8 / Esc 关闭',480,302);
    ctx.fillStyle='#9edbd8';
    ctx.fillText(en?'Test mode: '+(window.skinTestMode?'ON':'OFF'):'测试模式：'+(window.skinTestMode?'开启':'关闭'),480,342);
    ctx.fillText(checkpoint?(en?'Saved level '+(checkpoint.level+1)+', wave '+(checkpoint.wave+1):'已保存第 '+(checkpoint.level+1)+' 关，第 '+(checkpoint.wave+1)+' 波'):(en?'No saved checkpoint':'暂无关卡进度'),480,373);
    if(info){ctx.fillStyle='#ffe5a7';ctx.fillText(info,480,412);}
    ctx.restore();
  }
  window.drawTestPanel=drawPanel;
  const selectScreen=drawSelect, hud=drawHUD;
  drawSelect=function(){selectScreen();if(!ipadMode()){ctx.save();ctx.fillStyle='#cbd8e4';ctx.font='12px Microsoft YaHei';ctx.textAlign='left';ctx.fillText(settings.lang==='en'?'F8 · TEST MENU':'F8 · 测试功能',16,VH-18);ctx.restore();}drawPanel();};
  drawHUD=function(){hud();if(!ipadMode()){ctx.save();ctx.fillStyle='#b7cfdf';ctx.font='12px Microsoft YaHei';ctx.textAlign='left';ctx.fillText(settings.lang==='en'?'F8 · TEST MENU':'F8 · 测试功能',16,VH-58);ctx.restore();}drawPanel();};
})();
