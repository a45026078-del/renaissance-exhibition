const chapters=[
 {n:'01',title:'눈을 뜨다',sub:'점이 없는 방에서 나와, 처음으로 앞뒤를 갖다.',works:[
  ['05','유스티니아누스 황제와 수행자들','작자 미상 · 547','평면적 구성과 위계적 비례. 금색 배경은 현실이 아닌 종교적 공간을 만듭니다.','#평면 #위계 #공간감의 부재'],
  ['06','산타 트리니타의 마에스타','치마부에 · 1290–1300','겹친 후광과 계단식 옥좌의 사선이 제한적인 깊이를 암시합니다.','#겹침 #사선 #과도기'],
  ['07','애도','조토 · 1304–1306','전경의 인물과 바위 능선이 앞뒤 공간을 만들고 감정이 화면에 등장합니다.','#대각선 #양감 #감정'] ]},
 {n:'02',title:'한 점에 모이다',sub:'선들이 한 곳으로 모이기 시작한다.',works:[
  ['09','성 삼위일체','마사초 · 1425–1428','관람자의 눈높이에 놓인 소실점과 격자 천장이 벽을 실제 공간처럼 엽니다.','#소실점 #1점투시 #수학'],
  ['10','성전세','마사초 · 1425–1427','건축의 투시선과 인물 배치가 예수의 머리를 중심으로 정렬됩니다.','#투시선 #공기원근법'],
  ['11','이상적인 도시','작자 미상 · 1480–1490','광장과 건축이 하나의 점으로 수렴하며 공간 자체가 주인공이 됩니다.','#기하학 #대칭 #통일'],
  ['12','죽은 그리스도에 대한 애도','안드레아 만테냐 · 1480–1483','극단적인 단축법이 관람자를 침상 발치에 세우고 슬픔의 거리를 만듭니다.','#단축법 #전후 공간감'] ]},
 {n:'03',title:'인간의 방',sub:'화가가 방을 만든다면, 그 방은 우리를 어디로 데려가는가.',works:[
  ['14','최후의 만찬','레오나르도 다빈치 · 1495–1498','모든 투시선이 예수의 머리로 향해 소실점이 곧 서사의 중심이 됩니다.','#서사 #착시 #균형'],
  ['15','아테네 학당','라파엘로 · 1509–1511','연속 아치와 바닥 격자가 두 철학자 사이에 소실점을 형성합니다.','#건축 #대칭 #소실점'],
  ['16','모나리자','레오나르도 다빈치 · 1503–1519','스푸마토와 공기원근법으로 선 없이도 부드러운 거리감을 만듭니다.','#스푸마토 #대기 #거리감'] ]}
];
const gallery=document.querySelector('.chapters');
gallery.innerHTML=chapters.map(c=>`<section class="chapter"><div class="chapterHead"><div class="chapterNum">${c.n}</div><div><h2>${c.title}</h2><p>${c.sub}</p></div></div><div class="works">${c.works.map(w=>`<article class="work"><img loading="lazy" src="assets/page-${w[0]}.webp" alt="${w[1]} 전시 패널"><div class="workInfo"><small>${w[2]}</small><h3>${w[1]}</h3><p>${w[3]}</p><div class="tags">${w[4]}</div></div></article>`).join('')}</div></section>`).join('');
const game=document.getElementById('game'),canvas=document.getElementById('canvas'),ctx=canvas.getContext('2d'),score=document.getElementById('score'),hint=document.getElementById('hint');
function size(){canvas.width=game.clientWidth*devicePixelRatio;canvas.height=game.clientHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)} addEventListener('resize',size);size();
function reset(){ctx.clearRect(0,0,canvas.width,canvas.height);score.textContent='--';hint.textContent='그림을 클릭해 소실점을 선택하세요'}
document.getElementById('reset').addEventListener('click',reset);
canvas.addEventListener('click',e=>{const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,target={x:r.width*.50,y:r.height*.43};const d=Math.hypot(x-target.x,y-target.y),max=Math.hypot(r.width,r.height)*.42,p=Math.max(0,Math.round(100*(1-d/max)));ctx.clearRect(0,0,r.width,r.height);ctx.strokeStyle='#df8f3a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,14,0,Math.PI*2);ctx.stroke();ctx.fillStyle='#df8f3a';ctx.beginPath();ctx.arc(target.x,target.y,6,0,Math.PI*2);ctx.fill();ctx.setLineDash([6,7]);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(target.x,target.y);ctx.stroke();ctx.setLineDash([]);score.textContent=p+'%';hint.textContent=p>88?'정확합니다! 모든 선이 이곳으로 모입니다.':p>65?'아주 가까워요. 조금 더 중앙을 관찰해보세요.':'아치와 바닥 격자의 연장선을 따라가 보세요.'});
const sound=document.getElementById('sound');let audio;sound.addEventListener('click',()=>{if(!audio){audio=new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=174;g.gain.value=.018;o.connect(g).connect(audio.destination);o.start();sound.textContent='소리 끄기';sound.setAttribute('aria-pressed','true')}else{audio.close();audio=null;sound.textContent='소리 켜기';sound.setAttribute('aria-pressed','false')}});
