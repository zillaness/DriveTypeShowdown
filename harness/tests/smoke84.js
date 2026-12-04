// Copyright (C) 2026 Projects and Mods
// GPL-3.0-or-later WITH Commons Clause (non-commercial) — see LICENSE.
// smoke84 — v6.7.0 LOOKS: ORIGINAL / NEON / FRC / HYBRID graphics skins for the landscape match modes
const fs=require('fs');let src=fs.readFileSync('/tmp/g.js','utf8');
src+=`
;(function(){
  let P=0,F=0;const ok=(l,c)=>{console.log((c?'PASS':'FAIL')+' — '+l);c?P++:F++;};
  const cpu2=()=>{m2.claim=[{type:'cpu',tier:3},{type:'cpu',tier:3}];m2.sens=[1,1];m2._gpPrev=[];playerBind[0]=m2.claim[0];playerBind[1]=m2.claim[1];};
  const starts={
    ball:()=>{applyLayout('land2p');phase='p2claim';tour=null;m2.mode='normal';m2.set.cpus=0;m2.set.layout='mirrored';m2.set.format='timed';m2.set.timeSec=90;m2.set.bestOf=1;m2.set.contact='full';m2.drive[0]={kind:'main',idx:3};m2.drive[1]={kind:'main',idx:0};cpu2();startP2Ball();},
    tank:()=>{applyLayout('land2p');phase='p2claim';tour=null;m2.mode='tankfight';m2.set.map=0;m2.set.bestOf=1;m2.drive[0]={kind:'main',idx:0};m2.drive[1]={kind:'holo',idx:0};cpu2();startP2Tank();},
    bb:()=>{applyLayout('land2p');phase='p2claim';tour=null;m2.mode='battlebots';m2.set.bestOf=1;m2.set.map=0;m2.drive[0]={kind:'main',idx:3};m2.drive[1]={kind:'holo',idx:0};cpu2();startP2BB();},
    race:()=>{applyLayout('land2p');phase='p2claim';tour=null;m2.mode='race';m2.drive[0]={kind:'holo',idx:1};m2.drive[1]={kind:'main',idx:1};cpu2();startP2Race();},
  };
  // ── state + persistence ──
  ok('4 looks, ORIGINAL first', LOOKS.length===4&&LOOKS[0]==='orig'&&LOOKS.indexOf('neon')>0&&LOOKS.indexOf('frc')>0&&LOOKS.indexOf('hybrid')>0);
  ok('default look is HYBRID with no saved choice', LOOK==='hybrid');
  LOOK='orig';lookCycle();ok('lookCycle ORIGINAL → NEON and persists', LOOK==='neon'&&localStorage.getItem('frcds_look')==='neon');
  lookCycle();lookCycle();lookCycle();ok('four cycles return to the start (ORIGINAL)', LOOK==='orig');
  // ── gating: landscape only, never in ORIGINAL ──
  LOOK='hybrid';applyLayout('legacy');ok('portrait single player stays classic (lookOn false)', !lookOn());
  applyLayout('land2p');ok('landscape → lookOn', lookOn());
  LOOK='orig';ok('ORIGINAL → lookOn false in landscape too', !lookOn());
  // ── settings rows ──
  LOOK='frc';const rows=settingsRows(),lr=rows.find(r=>r.label&&r.label.indexOf('Look: ')===0),sr=rows.find(r=>r.label==='Screen Shake');
  ok('Settings has a Look row showing the current look', !!lr&&lr.label==='Look: FRC');
  lr.act();ok('Look row cycles FRC → HYBRID', LOOK==='hybrid');
  ok('Settings has a Screen Shake toggle (default ON)', !!sr&&sr.kind==='toggle'&&sr.get()===true);
  sr.act();ok('Screen Shake toggles OFF + persists', lookShakeOn===false&&localStorage.getItem('frcds_shake')==='0');
  LK.shake=0;lookShakeAdd(10);ok('shake OFF → lookShakeAdd is a no-op', LK.shake===0);
  sr.act();lookShakeAdd(5);ok('shake ON → lookShakeAdd adds (capped at 18)', LK.shake===5&&(lookShakeAdd(99),LK.shake===18));LK.shake=0;
  // ── every landscape mode draws in every look ──
  for(const lk of LOOKS)for(const m in starts){LOOK=lk;lookLayers={};let threw=null;
    try{starts[m]();for(let i=0;i<40;i++){update(0.05);draw();}}catch(e){threw=e.message;}
    ok('draws: '+m+' × '+lk+(threw?' ('+threw+')':''), threw===null);}
  // ── FX spawn only in a non-original look ──
  starts.bb();LOOK='hybrid';LK.parts.length=0;lookBoom(FX+300,FY+200,'#ff5555',true);
  ok('lookBoom spawns fire + sparks + rings in HYBRID', LK.parts.some(p=>p.k==='f')&&LK.parts.some(p=>p.k==='s')&&LK.parts.some(p=>p.k==='r'));
  ok('lookBoom leaves a scorch decal in RoboRumble', LK.decals.length>0);
  LOOK='orig';LK.parts.length=0;lookBoom(100,100,null,true);lookGoal(100,100,'#fff');lookImpact(100,100,0,1,null);
  ok('ORIGINAL look spawns no FX at all', LK.parts.length===0);
  LK.parts.push({k:'s',x:0,y:0,vx:0,vy:0,t:0,life:1,col:'#fff',w:1});LK.shake=5;lookFxFrame();
  ok('switching to ORIGINAL clears leftover particles + shake', LK.parts.length===0&&LK.shake===0);
  LOOK='hybrid';const v=bb2.bots[1];v._lkHit=0;lookHitFx(v,v.x-50,v.y,30);
  ok('lookHitFx stamps the hit flash + throws sparks', v._lkHit>0&&LK.parts.some(p=>p.k==='s'));
  // goals burst through the real scoring path
  starts.ball();LOOK='frc';LK.parts.length=0;const bl=balls[0];bl.sc=false;b2Credit(bl,0);
  ok('a ball-mode goal (b2Credit) bursts in the scorer color', LK.parts.some(p=>p.col===M2_COLS[0]));
  // the alliance color fed to the bumpers matches the alliance ring
  ok('p2RingCol = the ring color (alliance / override)', p2RingCol(0)===M2_COLS[0]&&p2RingCol(1)===M2_COLS[1]&&p2RingCol(0,'#123456')==='#123456');
  // the scorch decals reset when a new match starts
  starts.bb();LOOK='hybrid';lookBoom(FX+100,FY+100,null,false);const nDec=LK.decals.length;starts.bb();phase='p2bb';lookFxFrame();
  ok('scorch decals reset on a new RoboRumble match', nDec>0&&LK.decals.length===0);
  // v6.7.1 every RoboRumble weapon renders in every look (they sat under the closed bumper before)
  starts.bb();{const ids=BB_WEAPONS.filter(w=>w.id!=='none').map(w=>w.id);let bad=[];for(const lk of LOOKS){LOOK=lk;for(const id of ids){bb2.bots[0].ld.weapon=id;try{bbDrawWeapon(bb2.bots[0]);}catch(e){bad.push(lk+'/'+id+': '+e.message);}}}
    ok('bbDrawWeapon draws every weapon in every look'+(bad.length?' ('+bad.slice(0,3).join('; ')+')':''), bad.length===0);}
  LOOK='hybrid';
  console.log('smoke84: '+P+' pass, '+F+' fail');
})();
`;
global.ctxState={depth:0};global.texts=[];global.rumbles=[];
function mkCtx(){const noop=()=>{};const ctx={save(){},restore(){},setTransform:()=>{},fillText:()=>{},createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:10})};return new Proxy(ctx,{get:(t,k)=>k in t?t[k]:noop,set:()=>true});}
const canvas={getContext:()=>mkCtx(),focus:()=>{},style:{},width:1280,height:720,_dpr:1,addEventListener:(ev,fn)=>{canvas['_'+ev]=fn;},getBoundingClientRect:()=>({left:0,top:0,width:1280,height:720})};
global.window={addEventListener:(ev,fn)=>{if(ev==='keydown')global.window._kd=fn;},innerWidth:1280,innerHeight:720,devicePixelRatio:1,open:()=>{}};
global.performance={now:(()=>{let t=0;return ()=>(t+=16);})()};
global.location={protocol:'file:'};
global.LS={};global.localStorage={getItem:k=>k in LS?LS[k]:null,setItem:(k,v)=>{LS[k]=String(v);},removeItem:k=>{delete LS[k];}};
global.document={getElementById:()=>canvas,addEventListener:()=>{},createElement:t=>({style:{},addEventListener:()=>{},setAttribute:()=>{},remove:()=>{},focus:()=>{},click:()=>{},value:''}),head:{appendChild:()=>{}},body:{appendChild:()=>{}}};
global.requestAnimationFrame=()=>{};
global.navigator={getGamepads:()=>[]};
global.Image=class{set src(v){}};
try{eval(src);}catch(e){console.log('RUNTIME FAIL:',e.message,e.stack&&e.stack.split('\n')[1]);process.exit(1);}
