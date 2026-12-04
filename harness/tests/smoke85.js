// Copyright (C) 2026 Projects and Mods
// GPL-3.0-or-later WITH Commons Clause (non-commercial) — see LICENSE.
// smoke85 — v6.8.0 STORY PASS: concept names, lesson order, new story screens
const fs=require('fs');let src=fs.readFileSync('/tmp/g.js','utf8');
src+=`
;(function(){
  let P=0,F=0; const T=(l,c)=>{ (c?P++:F++); console.log((c?'ok — ':'FAIL — ')+l); };
  const pickLabel=(lbl)=>{const b=careerBeat(career.node),its=careerBeatButtons(b),i=its.findIndex(x=>x.label===lbl),rs=careerBeatRects(its.length);careerBeatClick(rs[i].x+5,rs[i].y+5);};
  // ── concept names ──
  T('every taught concept has a player-facing name', ['C1','C2','C3','C4','C5','C6','C7'].every(c=>careerConceptName(c)&&careerConceptName(c)!==c));
  career=careerNew();career.taught=['C1','C4'];career.node='intro';phase='p2career';texts.length=0;drawCareerHub();
  T('hub shows concept NAMES, not C-codes', texts.some(t=>t.indexOf('Tank drive')>=0)&&!texts.some(t=>/\bC[1-7]\b/.test(t)));
  career.flags.ending='driver';const rec=careerRecap().join(' ');
  T('recap names the drives, no C-codes', rec.indexOf('Tank drive')>=0&&!/\bC[1-7]\b/.test(rec));
  // ── lesson order: quiz → coach → straight into the stage ──
  career=careerNew();career.diff='veteran';career.node='after:strafe_intro';phase='p2cbeat';
  pickLabel("Which way is UP?");
  T('after strafing: the SHOP quiz comes first', phase==='p2cquiz'&&career._quiz&&career._quiz.next==='coach:C4');
  careerQuizFinish();
  T('quiz → the field-centric COACH screen', phase==='p2cbeat'&&career.node==='coach:C4');
  careerContinue();
  T('coach → straight into the field-centric match', career.active===true&&career.stage==='field_centric');
  career=careerNew();career.node='coach:C5';phase='p2cbeat';career._then=null;career._thenByNode={};careerContinue();
  T('coach:C5 recovers its stage even with no saved continuation', career.stage==='holo_shooter');
  // ── in-match coach card ──
  career=careerNew();career.diff='veteran';careerStartStage('tank_hook');texts.length=0;careerCoachCard();
  T('coach card draws on a lesson stage (TANK DRIVE + its goal)', texts.some(t=>t.indexOf('LESSON · TANK DRIVE')>=0)&&texts.some(t=>t==='Spin in place'));
  T('every concept has a coach card', ['C1','C2','C3','C4','C5','C6','C7'].every(c=>CAREER_CARD[c]&&CAREER_CARD[c].goal&&CAREER_CARD[c].sticks.length));
  career.active=false;texts.length=0;careerCoachCard();T('no card outside story mode', texts.length===0);
  // ── finale bracket screen ──
  career=careerNew();careerApplyEffect({setDiff:'veteran'});careerFinaleStart();
  T('finale opens on the BRACKET screen (not straight into a match)', phase==='p2cbracket'&&career.node==='bracket'&&career.finale.round===1);
  T('bracket names a rival per round', Array.isArray(career.finale.opp)&&career.finale.opp.length===career.finale.rounds);
  texts.length=0;drawCareerBracket();T('bracket renders the round name + TAKE THE FIELD', texts.some(t=>/QUARTERFINAL|SEMIFINAL|ROUND/.test(t))&&texts.some(t=>t.indexOf('TAKE THE FIELD')>=0));
  const vr=careerRoundName(career.finale,career.finale.rounds-1);T('veteran last round is the RoboRumble TRYOUT', vr==='TRYOUT');
  const B=careerBracketBtn();p2Click(B.x+5,B.y+5);T('TAKE THE FIELD launches round 1 (ball)', phase==='p2ball'&&!!b2);
  b2.result=0;careerMatchEnd(0);T('winning a round returns to the bracket at round 2', phase==='p2cbracket'&&career.finale.round===2);
  phase='p2career';careerGoto(career.node);T('hub CONTINUE resumes the bracket at the same round', phase==='p2cbracket'&&career.finale.round===2);
  console.log('smoke85: '+P+' pass, '+F+' fail');
})();
`;
global.ctxState={depth:0};global.texts=[];
function mkCtx(){const noop=()=>{};const ctx={save(){},restore(){},fillText:(t)=>{texts.push(String(t));},createRadialGradient:()=>({addColorStop:noop}),createLinearGradient:()=>({addColorStop:noop}),measureText:()=>({width:10})};return new Proxy(ctx,{get:(t,k)=>k in t?t[k]:noop,set:()=>true});}
const canvas={getContext:()=>mkCtx(),focus:()=>{},style:{},width:1280,height:720,addEventListener:(ev,fn)=>{canvas['_'+ev]=fn;},getBoundingClientRect:()=>({left:0,top:0,width:1280,height:720})};
global.window={addEventListener:(ev,fn)=>{if(ev==='keydown')global.window._kd=fn;},innerWidth:1400,innerHeight:800,open:()=>{}};
global.performance={now:(()=>{let t=0;return ()=>(t+=16);})()};
global.LS={};global.localStorage={getItem:k=>k in LS?LS[k]:null,setItem:(k,v)=>{LS[k]=String(v);},removeItem:k=>{delete LS[k];}};
global.document={getElementById:()=>canvas,addEventListener:()=>{},createElement:()=>({click:()=>{},style:{}})};
global.requestAnimationFrame=()=>{};
const NAV={getGamepads:()=>[]};
try{Object.defineProperty(globalThis,'navigator',{get:()=>NAV,configurable:true});}catch(e){globalThis.navigator.getGamepads=NAV.getGamepads;}
global.Image=class{set src(v){}};
try{eval(src);}catch(e){console.log('RUNTIME FAIL:',e.message,e.stack&&e.stack.split('\n')[1]);process.exit(1);}
