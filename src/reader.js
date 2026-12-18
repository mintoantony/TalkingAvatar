import {dictionary} from 'cmu-pronouncing-dictionary';
(()=>{if(customElements.get('talking-robot'))return;
class TalkingRobot extends HTMLElement {
connectedCallback(){if(this._cleanup)return;const host=this;const root=this.shadowRoot||this.attachShadow({mode:'open'});root.innerHTML=`<style> :host{display:block;width:var(--robot-width,240px);max-width:100%;font:14px system-ui;color:#edf2fa;z-index:1000} :host([floating]){position:fixed;right:16px;bottom:16px;width:min(var(--robot-width,240px),calc(100vw - 32px))} .panel{background:#1c293c;border:1px solid #52627a;border-radius:16px;overflow:hidden;box-shadow:0 8px 28px #0003} svg{display:block;width:100%;background:radial-gradient(ellipse,#51667b,#233348)} .controls{padding:10px} button{background:#83f0d7;color:#102b29;border:0;border-radius:7px;padding:9px;font:inherit;cursor:pointer;margin:2px} select,input{width:100%;box-sizing:border-box} label{display:block;margin:8px 0} details[open]{max-height: min(48vh,420px);overflow:auto} #saved{display:block;margin:6px 0} summary{cursor:pointer;margin:8px 0} #status{margin-top:6px} #head{transform-origin:200px 220px;animation:sway 6s ease-in-out infinite}.eye{transform-box:fill-box;transform-origin:center;animation:blink 5.7s infinite}@keyframes blink{0%,45%,49%,100%{transform:scaleY(1)}47%{transform:scaleY(.06)}}@keyframes sway{0%,100%{transform:rotate(-.7deg)}50%{transform:rotate(.7deg)}}@media(prefers-reduced-motion:reduce){#head,.eye{animation:none}} .panel{background:transparent;border:0;box-shadow:none;overflow:visible} svg{background:transparent;cursor:grab;touch-action:none} .controls{padding:0;text-align:center} .toolbar{display:inline-flex;background:#182638e8;border-radius:12px;padding:3px;gap:2px;align-items:center} .toolbar button{width:34px;height:34px;padding:0;margin:0;background:transparent;color:white;font-size:19px} .toolbar button:hover{background:#ffffff26} #drag{cursor:grab;touch-action:none;color:white;padding:6px} #status,#caption{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)} dialog{color:#edf2fa;background:#1c293c;border:1px solid #52627a;border-radius:16px;width:min(340px,85vw);max-height:85vh;overflow:auto;padding:20px;text-align:left} dialog::backdrop{background:#0005} dialog select{font:inherit;padding:6px} dialog h2{margin:0 0 12px} .minimized svg{display:none} :host([closed]){display:none} </style><div class="panel"><svg viewBox="0 -35 400 465" role="img" aria-label="Animated friendly robot with orange sunburst hair"><defs><linearGradient id="shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f8f3e8"/><stop offset=".55" stop-color="#c8d2d6"/><stop offset="1" stop-color="#8195a6"/></linearGradient><linearGradient id="body" x2="1" y2="1"><stop stop-color="#aebfc9"/><stop offset="1" stop-color="#526b80"/></linearGradient><radialGradient id="screen"><stop stop-color="#294957"/><stop offset="1" stop-color="#111f2b"/></radialGradient></defs><path d="M45 430 L55 390 Q65 350 148 337 L252 337 Q335 350 345 390 L355 430Z" fill="url(#body)" stroke="#34495d" stroke-width="4"/><path d="M170 303 H230 V350 H170Z" fill="#62788b" stroke="#25394a" stroke-width="4"/><path d="M174 319 H226 M174 330 H226" stroke="#a6b9c5" stroke-width="4"/><g id="head"><g id="hair" transform="translate(200 65) scale(1.45) translate(-200 -65)"><path d="M200 65 L250.2 78.5" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L242.4 107.4" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L212.4 111.4" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L183.4 126.8" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L164.6 100.4" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L144.0 80.0" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L152.7 52.3" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L156.2 21.2" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L186.5 14.8" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L215.3 8.0" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L232.5 32.5" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><path d="M200 65 L259.9 49.0" stroke="#dc7954" stroke-width="10" stroke-linecap="round"/><circle cx="200" cy="65" r="15" fill="#dc7954"/></g><rect x="94" y="171" width="30" height="73" rx="13" fill="#748b9b" stroke="#34495d" stroke-width="4"/><rect x="276" y="171" width="30" height="73" rx="13" fill="#748b9b" stroke="#34495d" stroke-width="4"/><path d="M105 190 H115 M105 202 H115 M285 190 H295 M285 202 H295" stroke="#e99a72" stroke-width="4" stroke-linecap="round"/><rect id="faceShell" x="114" y="100" width="172" height="218" rx="56" fill="url(#shell)" stroke="#526b80" stroke-width="4"/><path d="M135 142 Q148 119 179 119" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="5" stroke-linecap="round"/><rect id="visor" x="127" y="151" width="146" height="76" rx="28" fill="url(#screen)" stroke="#607989" stroke-width="3"/><g class="eye"><rect x="142" y="174" width="34" height="27" rx="13" fill="#83f0d7"/><circle cx="159" cy="187" r="5" fill="#e0fff5"/></g><g class="eye"><rect x="224" y="174" width="34" height="27" rx="13" fill="#83f0d7"/><circle cx="241" cy="187" r="5" fill="#e0fff5"/></g><path d="M190 213 H210" stroke="#597887" stroke-width="3" stroke-linecap="round"/><rect x="158" y="231" width="84" height="49" rx="21" fill="#8c9da7" stroke="#637887" stroke-width="2"/><ellipse id="lip" cx="200" cy="254" rx="27" ry="5" fill="#415765"/><ellipse id="mouth" cx="200" cy="254" rx="24" ry="1" fill="#101d28"/><path id="teeth" d="M181 250 Q200 247 219 250 L216 255 Q200 258 184 255Z" fill="#e6fff7" opacity="0"/><ellipse id="tongue" cx="200" cy="259" rx="8" ry="3" fill="#e99a72" opacity="0"/><path d="M184 294 H216" stroke="#728a99" stroke-width="3" stroke-linecap="round"/><circle cx="139" cy="241" r="3" fill="#dc7954"/><circle cx="261" cy="241" r="3" fill="#dc7954"/></g><rect x="160" y="367" width="80" height="44" rx="14" fill="#233c4b"/><path d="M175 389 H185 L191 379 L201 399 L209 383 L216 389 H225" fill="none" stroke="#83f0d7" stroke-width="3" stroke-linejoin="round"/></svg><div class="controls"><div class="toolbar"><span id="drag" title="Drag avatar" aria-hidden="true">⠿</span><button id="speak" title="Read page" aria-label="Read page">▶</button><button id="stop" title="Stop reading" aria-label="Stop reading">■</button><button id="settings" title="Settings" aria-label="Settings">⚙</button><button id="min" title="Minimise" aria-label="Minimise">−</button><button id="close" title="Close avatar" aria-label="Close avatar">×</button></div><dialog id="settingsDialog"><h2>Avatar & voice settings</h2><label>Avatar<select id="avatar"><option value="classic">Sunburst robot</option><option value="nova">Nova – space robot</option><option value="pixel">Pixel – retro robot</option><option value="mint">Mint – friendly robot</option><option value="male">Alex – human male</option><option value="female">Maya – human female</option></select></label><label>Voice<select id="voice"></select></label><div style="background:#102034;padding:10px;border-radius:8px;color:#92edd9"><b>Automatic lip sync</b><br><small id="timing"></small></div><label>Speed <output id="rv">1.0</output>×<input id="rate" type="range" min="0.6" max="1.5" step="0.1" value="1"></label><label>Pitch <output id="pv">1.0</output><input id="pitch" type="range" min="0.5" max="1.5" step="0.1" value="1"></label><label>Lip delay <output id="dv">150</output> ms<input id="delay" type="range" min="0" max="600" step="10" value="150"></label><label>Volume <output id="vv">100</output>%<input id="volume" type="range" min="0" max="1" step="0.05" value="1"></label><label><input id="auto" type="checkbox" style="width:auto"> Read automatically</label><button id="preview">Test & learn</button><button id="save">Save settings</button><button id="defaults">Reset</button><small id="saved" role="status"></small><button id="done">Done</button></dialog><div id="status" role="status">Ready</div><small id="caption"></small><span hidden id="viseme"></span><span hidden id="sync"></span></div></div>`;
const $=id=>root.getElementById(id),synth=window.speechSynthesis;let watchdog;
const key='talking-robot.preferences.v1'+(host.hasAttribute('storage-key')?':'+host.getAttribute('storage-key'):'');
const defaults={avatar:'classic',voice:'',rate:1,pitch:1,delay:150,volume:1,auto:host.hasAttribute('autoplay')};
let prefs={...defaults};try{const stored=JSON.parse(localStorage.getItem(key)||'null');if(stored&&typeof stored==='object')prefs={...defaults,...stored};}catch{}
const svg=root.querySelector('svg'),robotMarkup=svg.innerHTML;
const stage=document.createElement('div');stage.style.cssText='position:relative;cursor:grab;touch-action:none';svg.before(stage);stage.append(svg);
const style=document.createElement('style');style.textContent='.minimized .panel-stage{display:none}';root.append(style);stage.className='panel-stage';
let disposed=false;
function humanMarkup(female){const skin=female?'#d9a17f':'#c78f6b',hair=female?'#38251f':'#30251f';return `<defs><linearGradient id="skin" x2="1" y2="1"><stop stop-color="#f2c6a3"/><stop offset="1" stop-color="${skin}"/></linearGradient></defs><path d="M48 430 Q55 365 150 343 L250 343 Q345 365 352 430Z" fill="${female?'#794c80':'#385d78'}"/><path d="M171 291 H229 V354 Q200 378 171 354Z" fill="${skin}"/><g id="head">${female?`<path d="M108 165 Q92 64 200 65 Q307 64 295 175 L310 337 Q270 360 242 323 H158 Q115 360 91 337Z" fill="${hair}"/>`:''}<ellipse cx="113" cy="213" rx="17" ry="26" fill="${skin}"/><ellipse cx="287" cy="213" rx="17" ry="26" fill="${skin}"/><path d="M119 151 Q120 89 200 89 Q280 89 281 151 L278 230 Q269 295 200 326 Q131 295 122 230Z" fill="url(#skin)"/><path d="${female?'M112 186 Q90 80 190 76 Q296 67 291 183 Q257 155 234 112 Q183 158 120 161Z':'M117 175 Q99 102 139 85 Q174 51 235 77 Q291 77 287 170 L267 133 Q205 145 164 112 Q139 133 117 175Z'}" fill="${hair}"/><path d="M140 168 Q159 158 178 169 M222 169 Q241 158 260 168" fill="none" stroke="${hair}" stroke-width="6" stroke-linecap="round"/>${[159,241].map(x=>`<g class="eye"><ellipse cx="${x}" cy="188" rx="21" ry="11" fill="#fff8ef"/><circle cx="${x}" cy="188" r="9" fill="#73563d"/><circle cx="${x}" cy="188" r="4" fill="#201b18"/><circle cx="${x-2}" cy="185" r="2" fill="white"/></g>`).join('')}<path d="M200 185 L188 224 Q200 232 212 224" fill="none" stroke="#a76d50" stroke-width="3" stroke-linecap="round"/><ellipse id="lip" cx="200" cy="254" rx="27" ry="5" fill="${female?'#a44f59':'#a9685c'}"/><ellipse id="mouth" cx="200" cy="254" rx="24" ry="1" fill="#48232b"/><path id="teeth" d="M181 250 Q200 247 219 250 L216 255 Q200 258 184 255Z" fill="#fff8ef" opacity="0"/><ellipse id="tongue" cx="200" cy="259" rx="8" ry="3" fill="#d77b83" opacity="0"/></g>`;}
const originalHair=$('hair').innerHTML;
const designs={classic:{shell:['#f8f3e8','#c8d2d6','#8195a6'],eye:'#83f0d7',radius:56,visor:28,hair:originalHair},nova:{shell:['#e9e4ff','#a69bd8','#635b98'],eye:'#d9b7ff',radius:68,visor:36,hair:'<path d="M170 91 L200 18 L230 91" fill="none" stroke="#b7a4ff" stroke-width="8"/><circle cx="200" cy="18" r="12" fill="#f5d5ff"/>'},pixel:{shell:['#f9dca6','#d0a66b','#92734b'],eye:'#ffce65',radius:12,visor:8,hair:'<path d="M165 90 V48 H180 V32 H195 V48 H210 V22 H225 V48 H240 V90Z" fill="#d9a34b" stroke="#705232" stroke-width="3"/>'},mint:{shell:['#e4fff2','#9bd8c1','#568c83'],eye:'#a5ffbd',radius:80,visor:35,hair:'<path d="M200 94 Q135 35 153 21 Q190 14 200 72 Q213 8 249 28 Q260 52 200 94" fill="#6ecfa4" stroke="#397d65" stroke-width="4"/>'}};
function appearance(){const choice=$('avatar').value;
if(choice==='male'||choice==='female'){svg.innerHTML=humanMarkup(choice==='female');svg.setAttribute('aria-label',choice==='male'?'Alex, human male':'Maya, human female');return;}svg.innerHTML=robotMarkup;const d=designs[$('avatar').value]||designs.classic;$('hair').innerHTML=d.hair;root.querySelectorAll('#shell stop').forEach((n,i)=>n.setAttribute('stop-color',d.shell[i]));root.querySelectorAll('.eye rect').forEach(n=>n.setAttribute('fill',d.eye));$('faceShell').setAttribute('rx',d.radius);$('visor').setAttribute('rx',d.visor);root.querySelector('svg').setAttribute('aria-label',$('avatar').selectedOptions[0].text);}
function labels(){$('rv').value=Number($('rate').value).toFixed(1);$('pv').value=Number($('pitch').value).toFixed(1);$('dv').value=$('delay').value;$('vv').value=Math.round(Number($('volume').value)*100);}
function apply(){ $('avatar').value=(Object.hasOwn(designs,prefs.avatar)||['male','female'].includes(prefs.avatar))?prefs.avatar:'classic';for(const id of ['rate','pitch','delay','volume']){const n=Number(prefs[id]);$(id).value=Number.isFinite(n)?n:defaults[id];}$('auto').checked=prefs.auto===true;appearance();labels();}
function save(){prefs={avatar:$('avatar').value,voice:$('voice').value,rate:Number($('rate').value),pitch:Number($('pitch').value),delay:Number($('delay').value),volume:Number($('volume').value),auto:$('auto').checked};try{localStorage.setItem(key,JSON.stringify(prefs));$('saved').textContent='Preferences saved on this browser.';}catch{$('saved').textContent='Browser storage unavailable; settings apply for this visit.';}}
apply();$('avatar').onchange=appearance;
this.selectAvatar=id=>{
 if(!Array.from($('avatar').options).some(o=>o.value===id))return false;
 $('avatar').value=id;appearance();return true;
};
this.showSettings=()=>{this.open();$('settings').click()};for(const id of ['rate','pitch','delay','volume'])$(id).oninput=labels;$('save').onclick=save;$('defaults').onclick=()=>{prefs={...defaults};apply();if(synth)load(false);save();};
const shapes={REST:[24,1,0,0],MBP:[23,0,0,0],FV:[22,3,1,0],TH:[23,5,.65,1],EE:[29,5,.8,0],AH:[22,15,.25,.35],OH:[14,13,0,0],OO:[9,7,0,0],SH:[17,6,.55,0],NN:[22,5,.6,.42],TD:[23,6,.65,.5],KG:[22,8,.25,0],R:[16,7,.2,0],SS:[26,3,.9,0],UH:[19,9,.25,0]};
const rules=[['tion','SH UH TD'],['ough','OH'],['igh','AH EE'],['ch','SH'],['sh','SH'],['th','TH'],['ph','FV'],['ng','KG'],['oo','OO'],['ee','EE'],['ea','EE'],['ou','AH OO'],['ow','OH OO'],['oi','OH EE'],['oy','OH EE'],['ai','EE'],['ay','EE'],['oa','OH'],['au','OH'],['qu','KG OO']];
const letters={a:'AH',e:'EE',i:'EE',o:'OH',u:'UH',b:'MBP',m:'MBP',p:'MBP',f:'FV',v:'FV',t:'TD',d:'TD',n:'TD',l:'TD',s:'SS',z:'SS',c:'KG',k:'KG',g:'KG',q:'KG',x:'KG SS',j:'SH',r:'R',w:'OO',y:'EE',h:'AH'};
const exceptions={hello:'AH TD OH',world:'OO R TD',the:'TH UH',this:'TH EE SS',you:'EE OO',are:'AH R',one:'OO UH TD',two:'TD OO',three:'TH R EE',four:'FV OH R',five:'FV AH EE FV',eight:'EE TD',love:'TD UH FV',have:'AH FV',of:'UH FV',to:'TD OO',a:'UH',i:'AH EE',my:'MBP AH EE'};

const phones={
 AA:'AH',AE:'AH',AH:'UH',AO:'OH',AW:'AH OO',AY:'AH EE',B:'MBP',CH:'SH',D:'TD',DH:'TH',
 EH:'UH',ER:'R',EY:'UH EE',F:'FV',G:'KG',HH:'',IH:'EE',IY:'EE',JH:'SH',K:'KG',L:'NN',
 M:'MBP',N:'NN',NG:'KG',OW:'OH OO',OY:'OH EE',P:'MBP',R:'R',S:'SS',SH:'SH',T:'TD',
 TH:'TH',UH:'OO',UW:'OO',V:'FV',W:'OO',Y:'EE',Z:'SS',ZH:'SH'
};
function phonemes(w){
 const key=w.toLowerCase().replace(/’/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,'');
 if(Object.hasOwn(dictionary,key)){
   const seq=dictionary[key].replace(/[012]/g,'').split(' ').flatMap(p=>(phones[p]||'').split(' ')).filter(Boolean);
   if(seq.length)return seq;
 }
w=w.toLowerCase().replace(/[^a-z]/g,'');if(Object.hasOwn(exceptions,w))return exceptions[w].split(' ');let out=[];for(let i=0;i<w.length;){if(i===w.length-1&&w[i]==='e'&&w.length>2)break;let r=rules.find(([k])=>w.startsWith(k,i));if(r){out.push(...r[1].split(' '));i+=r[0].length;}else{if(letters[w[i]])out.push(...letters[w[i]].split(' '));i++;}}return out.length?out:['REST'];}
let voices=[],active=null,raf=0,origin=0,anchor=0,anchorTime=0,lastBoundary=-1,tokens=[],total=0,rate=1,demo=false,current=[24,1,0,0],last=0,boundaries=[],pace=1;
// Store timing only. Rate is also included because engines scale speed differently.
const cache=new Map();
const readValue=k=>{try{return localStorage.getItem(k)}catch{return null}};
function remember(k,n){cache.set(k,n);try{localStorage.setItem(k,String(n))}catch{}}
function voiceKey(){
 const v=voices.find(v=>v.voiceURI===$('voice').value)||voices.find(v=>v.default);
 return key+'.sync2d.'+JSON.stringify(v?[v.voiceURI,v.lang,v.name]:['default']);
}
const paceKey=()=>voiceKey()+'.rate.'+$('rate').value;
function learned(k){
 const n=Number(cache.get(k)??readValue(k));
 return n>=.25&&n<=4?n:0;
}
function report(){
 const n=learned(paceKey());
 $('timing').textContent=n?'Learned pace · '+n.toFixed(2)+'×':'Learning starts with speech';
}
const initialDelay=prefs.delay;
function switchProfile(){
 const k=voiceKey()+'.delay';
 $('delay').value=cache.get(k)??readValue(k)??($('voice').value===initialVoice?initialDelay:150);
 labels();report();
}
const initialVoice=prefs.voice;
$('rate').addEventListener('input',report);
$('save').onclick=()=>{remember(voiceKey()+'.delay',+$('delay').value);save()};
$('defaults').onclick=()=>{
 remember(paceKey(),0);remember(voiceKey()+'.delay',150);
 prefs={...defaults};apply();if(synth)load(false);$('delay').value=150;labels();save();report();
};
function load(preserve=true){let old=preserve&&$('voice').options.length?($('voice').value||prefs.voice):prefs.voice;voices=synth.getVoices();$('voice').replaceChildren(new Option('System default',''),...voices.map(v=>new Option(v.name+' ('+v.lang+')'+(v.localService?' · local':''),v.voiceURI)));$('voice').onchange=()=>{prefs.voice=$('voice').value;switchProfile();};$('voice').value=voices.some(v=>v.voiceURI===old)?old:'';if(old&&!voices.some(v=>v.voiceURI===old))prefs.voice=old;switchProfile();}
function build(text){let time=0;tokens=[...text.matchAll(/\S+/g)].map(m=>{let seq=phonemes(m[0]);let sum=0;
const ends=seq.map(shape=>sum+=({AH:116,EE:100,OO:100,OH:112,UH:96,TD:50,KG:53,NN:62,MBP:74}[shape]||72));
const duration=Math.max(155,sum)/rate;let pause=/[.!?]$/.test(m[0])?220/rate:/[,;:]$/.test(m[0])?130/rate:35/rate;let t={word:m[0],index:m.index,seq,ends,sum,start:time,duration,pause};time+=duration+pause;return t;});total=time;}
function paint(name,dt){let target=shapes[name]||shapes.REST;let blend=1-Math.exp(-dt/(name==="MBP"?12:name==="REST"?21:26));current=current.map((v,i)=>v+(target[i]-v)*blend);let [x,y,teeth,tongue]=current;
for(let [id,rx,ry] of [['mouth',x,y],['lip',x+3,y+3]]){$(id).setAttribute('rx',rx);$(id).setAttribute('ry',ry);} $('teeth').setAttribute('opacity',teeth);$('teeth').setAttribute('transform',`translate(200 254) scale(${Math.min(1,x/22)} ${Math.min(1,y/5)}) translate(-200 -254)`);$('tongue').setAttribute('opacity',tongue);$('tongue').setAttribute('cy',254+Math.min(5,y/2));$('viseme').textContent=name;}
function reset(){cancelAnimationFrame(raf);paint('REST',1000);$('sync').textContent='Idle';}

// Each boundary anchors the visual clock to the actual spoken word.
// Briefly buffer events to interpolate across the configured audio delay.
// Per-run replay data never enters localStorage.
let historyKey='',prior=[],seen=[],lastVisual=0,reliable=false,tailTimer=0;
function tick(now){
 if(!active)return;
 const dt=Math.max(1,Math.min(100,now-last));last=now;
 const clock=now-activeDelay();
 while(boundaries.length>1&&boundaries[1].at<=clock)boundaries.shift();
 const [b,next]=boundaries;
 let elapsed=-1;
 if(b&&clock>=b.at){
   const age=clock-b.at;
   if(b.index!==tick.word||tick.base!==b.at){lastVisual=b.start;tick.word=b.index;tick.base=b.at}
   const token=tokens[b.index];
   const predicted=token.duration/b.pace;
   const interval=next?.index===b.index+1?next.at-b.at:prior[b.index];
   if(reliable){
     // Never stretch a final vowel across a pause or start the next word speculatively.
     const duration=interval?Math.min(predicted*1.34,interval*token.duration/(token.duration+token.pause)):predicted;
     elapsed=age<duration?b.start+age*token.duration/duration:b.start+token.duration+.001;
     if(!next&&lastBoundary===0&&age>Math.max(1250,predicted*3)&&b.index+1<tokens.length&&token.pause<100/rate){
       reliable=false;elapsed=b.start+age*b.pace;
     }
   }else elapsed=b.start+age*b.pace;
   // A look-ahead callback can refine a duration but should never replay a syllable.
   elapsed=Math.max(lastVisual,elapsed);lastVisual=elapsed;
 }
 const w=tokens.find(t=>elapsed>=t.start&&elapsed<t.start+t.duration+t.pause);
 let shape='REST';
 if(w&&elapsed-w.start<w.duration)shape=w.seq[w.ends.findIndex(end=>end>(elapsed-w.start)*w.sum/w.duration)]||'REST';
 if($('caption').textContent!==(w?.word||''))$('caption').textContent=w?.word||'';
 paint(shape,dt);raf=requestAnimationFrame(tick);
}
let activeDelay=()=>150;
function stop(){
 waiting=false;clearTimeout(tailTimer);clearTimeout(watchdog);const owned=active;active=null;
 if(synth&&owned)synth.cancel();
 reset();$('caption').textContent='';$('status').textContent='Ready to speak';
}
function passages(text){
 const parts=[];let part='';
 for(const word of text.split(/\s+/)){
   if(part&&part.length+word.length>165){parts.push(part);part=''}
   part+=(part?' ':'')+word;
   if(part.length>=58&&/[.!?;。！？]["”']?$/.test(word)){parts.push(part);part=''}
 }
 if(part)parts.push(part);
 return parts;
}
function speak(text){
 stop();text=String(text||'').trim();if(!text)return;
 const parts=passages(text), k=paceKey(), vk=voiceKey(), delay=+$('delay').value;
 const voice=voices.find(v=>v.voiceURI===$('voice').value);
 const speed=+$('rate').value,pitch=+$('pitch').value,volume=+$('volume').value;
 activeDelay=()=>voiceKey()===vk?+$('delay').value:delay;
 let index=0;
 function play(){
   const phrase=parts[index++],u=new SpeechSynthesisUtterance(phrase);
   active=u;if(voice){u.voice=voice;u.lang=voice.lang}
   rate=u.rate=speed;u.pitch=pitch;u.volume=volume;
   build(phrase);lastBoundary=-1;boundaries=[];pace=learned(k)||1;
   const signature=JSON.stringify([k,pitch,phrase]);
   if(signature!==historyKey)prior=[];
   seen=[];lastVisual=0;reliable=false;
   let first=null,previous=null,started=false,windowStart=null;
   const display=msg=>{if(k===paceKey())$('timing').textContent=msg};
   u.onstart=()=>{
     if(active!==u||started)return;
     started=true;clearTimeout(watchdog);origin=last=performance.now();
     boundaries=[{at:origin,start:0,index:0,pace}];
     $('status').textContent='Speaking…';display('Estimating · '+pace.toFixed(2)+'×');
     raf=requestAnimationFrame(tick);
   };
   u.onboundary=e=>{
     if(active!==u||!started||e.name==='sentence')return;
     const i=tokens.findIndex(t=>e.charIndex>=t.index&&e.charIndex<t.index+t.word.length);
     if(i<=lastBoundary)return;
     const wall=performance.now(),stamp=origin+1000*Number(e.elapsedTime);
     const at=e.elapsedTime>0&&stamp<=wall+15&&stamp>=wall-240&&(!previous||stamp>previous.at+24)?Math.min(wall,stamp):wall;
     const start=tokens[i].start;
     if(previous&&at-previous.at<25)return;
     if(previous&&i===lastBoundary+1)seen[lastBoundary]=at-previous.at;
     reliable=true;
     if(!first)first=windowStart={at,start};
     const span=at-windowStart.at;
     if(span>=430){
       const ratio=(start-windowStart.start)/span;
       if(ratio>=.25&&ratio<=4)pace=.45*pace+.55*ratio;
       windowStart={at,start};
     }
     previous={at,start};lastBoundary=i;
     if(!i){boundaries=[];lastVisual=0}
     if(boundaries.length&&at<=boundaries.at(-1).at)return;
     boundaries.push({at,start,index:i,pace});
     display('Following words · '+pace.toFixed(2)+'×');
   };
   u.onend=()=>{
     if(active!==u)return;
     clearTimeout(watchdog);
     // Learn only from completed passages. Ignore startup time and short samples.
     if(started&&tokens.length>=3){
       const useWords=first&&previous.at-first.at>=800&&previous.start-first.start>=total*.45;
       const ms=useWords?previous.at-first.at:performance.now()-origin;
       const weight=useWords?previous.start-first.start:total-tokens.at(-1).pause;
       const sample=weight/ms,old=learned(k);
       if(ms>=650&&sample>=.25&&sample<=4){
         remember(k,old ? .65*old+.35*sample:sample);
       }
     }
     if(started){
       historyKey=signature;prior=seen;
       if(lastBoundary===tokens.length-1&&previous){
         const tailLength=performance.now()-previous.at;
         if(tailLength>60)prior[lastBoundary]=tailLength+tokens[lastBoundary].pause/pace;
       }
     }
     const finish=()=>{
       if(active!==u)return;
       active=null;reset();$('caption').textContent='';
       if(index<parts.length){play();return}
       $('status').textContent='Finished speaking';report();
     };
     // Only drain the pending visual delay when the final sound would be clipped.
     const mark=boundaries.at(-1);
     const remaining=mark?mark.at+activeDelay()+(total-mark.start-tokens.at(-1).pause)/mark.pace-performance.now():0;
     const tail=Math.min(activeDelay(),Math.max(0,remaining));
     if(tail>12)tailTimer=setTimeout(finish,tail);else finish();
   };
   u.onerror=e=>{
     if(active!==u)return;
     clearTimeout(watchdog);active=null;reset();$('caption').textContent='';
     $('status').textContent='Speech error: '+e.error;display(e.error==='not-allowed'?'Press Play to begin':'Speech error · '+e.error);
   };
   $('status').textContent='Starting speech…';
   watchdog=setTimeout(()=>{if(active===u&&!started){stop();display('Press Play to start audio')}},8000);
   synth.speak(u);
 }
 play();
}
function readPage(){let target;try{target=host.hasAttribute('target')?document.querySelector(host.getAttribute('target')):document.querySelector('main, [role="main"], article')||document.body;}catch{ $('status').textContent='Invalid target selector';return;}if(!target){$('status').textContent='Reading target not found';return;}const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT);let parts=[];while(walker.nextNode()){let n=walker.currentNode,e=n.parentElement;if(!e||e.closest('talking-robot,script,style,noscript,nav,footer,button,input,textarea,select,[hidden],[aria-hidden="true"],[data-no-read]'))continue;if(!e.getClientRects().length||getComputedStyle(e).visibility==='hidden')continue;let t=n.textContent.trim();if(t)parts.push(t);}const text=parts.join(' ');if(!text){$('status').textContent='No readable text found';return;}speak(text);}
const panel=root.querySelector('.panel'),dialog=$('settingsDialog');
$('settings').onclick=()=>{if(!dialog.open)dialog.showModal();};$('done').onclick=()=>dialog.close();
$('min').onclick=()=>{const m=panel.classList.toggle('minimized');$('min').textContent=m?'□':'−';$('min').title=$('min').ariaLabel=m?'Maximise':'Minimise';clampPosition();};
$('close').onclick=()=>{stop();host.setAttribute('closed','');};this.open=()=>host.removeAttribute('closed');
let drag=null;function clampPosition(){if(!host.hasAttribute('floating')||!host.style.left)return;const r=host.getBoundingClientRect();host.style.left=Math.max(0,Math.min(r.left,innerWidth-r.width))+'px';host.style.top=Math.max(0,Math.min(r.top,innerHeight-r.height))+'px';}
for(const handle of [stage,$('drag')]){handle.addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=host.getBoundingClientRect();host.setAttribute('floating','');host.style.right='auto';host.style.bottom='auto';host.style.left=r.left+'px';host.style.top=r.top+'px';drag={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top};handle.setPointerCapture(e.pointerId);e.preventDefault();});handle.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;host.style.left=e.clientX-drag.x+'px';host.style.top=e.clientY-drag.y+'px';clampPosition();});for(const type of ['pointerup','pointercancel','lostpointercapture'])handle.addEventListener(type,()=>{drag=null;});}window.addEventListener('resize',clampPosition);
let waiting=false;
function autoRead(){if(!waiting)return;waiting=false;clearTimeout(watchdog);if(host.isConnected&&!host.hasAttribute('closed')&&!active)readPage()}
function delayedLoad(){load();if(waiting&&$('voice').value)autoRead()}
const ready=()=>{if(!disposed&&!host.hasAttribute('closed')&&host.isConnected&&$('auto').checked&&!active){
 waiting=true;if(prefs.voice&&!$('voice').value)watchdog=setTimeout(autoRead,1600);else autoRead()
}};
if(synth){load();synth.addEventListener('voiceschanged',delayedLoad);$('speak').onclick=readPage;$('stop').onclick=()=>{clearTimeout(watchdog);stop();};$('preview').onclick=()=>{dialog.close();speak('Hello, this is my speaking voice. Watch my lips as I say blue moon, five, and beautiful flowers.')};this.speak=speak;this.readPage=readPage;this.stop=stop;if(document.readyState==='complete')setTimeout(ready,0);else window.addEventListener('load',ready,{once:true});}else{$('speak').disabled=true;$('preview').disabled=true;$('status').textContent='Speech synthesis unavailable';}
this._cleanup=()=>{disposed=true;window.removeEventListener('resize',clampPosition);clearTimeout(watchdog);stop();synth?.removeEventListener('voiceschanged',delayedLoad);window.removeEventListener('load',ready);};}
disconnectedCallback(){this._cleanup?.();this._cleanup=null;}
}customElements.define('talking-robot',TalkingRobot);})();