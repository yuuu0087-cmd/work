const phases=[
{m:4,label:'田間定植',title:'春日定植',desc:'杭菊約在清明前後定植田間，開始一段季節旅程。',source:'農業部・杭菊映秋景',url:'https://www.moa.gov.tw/ws.php?id=2505682'},
{m:5,label:'枝葉生長',title:'枝葉慢慢伸展',desc:'春夏是植株生長期，田間管理會依栽培環境與農事安排調整。',source:'農業部・杭菊栽培資料',url:'https://kmweb.moa.gov.tw/files/document/267389/3b8a655965933545af3540e7691a0ddd_v1.pdf'},
{m:6,label:'枝葉生長',title:'枝葉慢慢伸展',desc:'杭菊春夏生長、秋冬開花；實際田間管理由農友依狀況安排。',source:'農業部・杭菊作物簡介',url:'https://fae.moa.gov.tw/files/topics/1881/A02_1.pdf'},
{m:7,label:'枝葉生長',title:'夏日田間管理',desc:'植株持續生長，農友依田間狀況進行日常栽培管理。',source:'農業部・杭菊栽培資料',url:'https://kmweb.moa.gov.tw/files/document/267389/3b8a655965933545af3540e7691a0ddd_v1.pdf'},
{m:8,label:'生長管理',title:'為秋天累積能量',desc:'夏季仍以植株生長為主；生長節奏會受氣候與栽培管理影響。',source:'農業部・杭菊作物簡介',url:'https://fae.moa.gov.tw/files/topics/1881/A02_1.pdf'},
{m:9,label:'花芽分化',title:'花芽開始醞釀',desc:'約 9 月前後進入花芽分化時期，為接下來的開花做準備。',source:'農業部・杭菊栽培資料',url:'https://kmweb.moa.gov.tw/files/document/267389/3b8a655965933545af3540e7691a0ddd_v1.pdf'},
{m:10,label:'花苞形成',title:'枝頭冒出花苞',desc:'約 10 月前後可見花蕾形成，距離秋冬花季更近一些。',source:'農業部・杭菊栽培資料',url:'https://kmweb.moa.gov.tw/files/document/267389/3b8a655965933545af3540e7691a0ddd_v1.pdf'},
{m:11,label:'開花・採收',title:'白與黃，鋪成花海',desc:'杭菊主要花期落在 11–12 月，花朵也陸續進入採收期。出發賞花前請確認當年花況。',source:'農業部臺灣農產地圖・產期',url:'https://fae.moa.gov.tw/map/food_item.php?id=354&local_id=359&type=AS03'},
{m:12,label:'採收・乾燥',title:'從花田到茶湯',desc:'花朵採收後經乾燥處理，可作為沖泡飲品原料。花期尾聲依年度與天候不同。',source:'農業部臺灣農產地圖・產期',url:'https://fae.moa.gov.tw/map/food_item.php?id=354&local_id=359&type=AS03'}];
const range=document.querySelector('#monthRange');
function updatePhase(){const p=phases.find(x=>x.m===Number(range.value));document.querySelector('#phaseLabel').textContent=p.label;document.querySelector('#monthNumber').textContent=String(p.m).padStart(2,'0');document.querySelector('#phaseIndex').textContent='STAGE '+String(p.m-3).padStart(2,'0')+' / 09';document.querySelector('#phaseTitle').textContent=p.title;document.querySelector('#phaseDesc').textContent=p.desc;const a=document.querySelector('#phaseSource');a.textContent=p.source+' ↗';a.href=p.url;range.style.setProperty('--progress',((p.m-4)/8*100)+'%')}
range.addEventListener('input',updatePhase);updatePhase();
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'關閉選單':'開啟選單');menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
const qa=[
{q:'杭菊大約幾月開花？',answer:'主要花期約在 11–12 月，實際花況每年不同。',target:'#season',source:'農業部產期資料',url:'https://fae.moa.gov.tw/map/food_item.php?id=354&local_id=359&type=AS03'},
{q:'銅鑼杭菊的產地在哪裡？',answer:'銅鑼九湖台地是臺灣杭菊的重要產地。',target:'#story',source:'農業部・杭菊映秋景',url:'https://www.moa.gov.tw/ws.php?id=2505682'},
{q:'杭菊除了泡茶還有什麼用途？',answer:'乾燥杭菊可沖泡，也有茶飲搭配與地方農產加工的呈現。',target:'#story',source:'農糧署・國產杭菊',url:'https://fae.moa.gov.tw/theme_data.php?id=4843&sub_theme=knowledge&theme=topics'},
{q:'怎麼確認今年的活動和接駁？',answer:'每年資訊不同，請以最新官方公告為準。',target:'#visit',source:'農業部活動資訊',url:'https://fae.moa.gov.tw/theme_list.php?sub_theme=event_info&theme=news'}];
const panel=document.querySelector('#helperPanel'),fab=document.querySelector('#helperFab'),answer=document.querySelector('#helperAnswer');document.querySelector('#helperQuestions').innerHTML=qa.map((x,i)=>'<button class="helper-question" data-i="'+i+'">'+x.q+'</button>').join('');
function setPanel(open){panel.hidden=!open;fab.setAttribute('aria-expanded',String(open));if(open)document.querySelector('.helper-question')?.focus()}
fab.addEventListener('click',()=>setPanel(panel.hidden));document.querySelector('#helperClose').addEventListener('click',()=>{setPanel(false);fab.focus()});
document.querySelector('#helperQuestions').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;const x=qa[Number(b.dataset.i)];answer.innerHTML=x.answer+'<br><a href="'+x.target+'">前往詳細內容 ↗</a><a href="'+x.url+'" target="_blank" rel="noreferrer">查看資料來源 ↗</a>'});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){setPanel(false);fab.focus()}});

