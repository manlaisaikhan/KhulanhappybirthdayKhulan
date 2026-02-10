// ===== I LOVE YOU BACKGROUND (scrolling down non-stop) =====
(function(){
    const bg = document.getElementById('loveBg');
    const phrases = ['I love you','Хайртай','사랑해','Je t\'aime','Ti amo','❤️','Love','💜','I love you Khulan'];
    const cols = Math.ceil(window.innerWidth / 90);
    for(let c=0;c<cols;c++){
        const col = document.createElement('div');
        col.className = 'love-col';
        col.style.left = c*90+'px';
        let h='';
        for(let i=0;i<50;i++) h+=`<span>${phrases[Math.floor(Math.random()*phrases.length)]}</span>`;
        col.innerHTML = h+h;
        col.style.animationDuration = (12+Math.random()*8)+'s';
        bg.appendChild(col);
    }
})();

// ===== PARTICLES =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];
function resize(){ canvas.width=innerWidth; canvas.height=innerHeight; }
resize(); addEventListener('resize',resize);

class P {
    constructor(){ this.x=Math.random()*canvas.width; this.y=Math.random()*canvas.height; this.s=Math.random()*2+.5; this.sx=(Math.random()-.5)*.5; this.sy=(Math.random()-.5)*.5; this.ts=Math.random()*.02+.005; this.to=Math.random()*Math.PI*2; this.c=['#9b59b6','#e91e8c','#f1c40f','#ff6b9d','#c39bd3'][Math.floor(Math.random()*5)]; }
    update(){ this.x+=this.sx; this.y+=this.sy; if(this.x<0||this.x>canvas.width)this.sx*=-1; if(this.y<0||this.y>canvas.height)this.sy*=-1; }
    draw(){ ctx.beginPath(); ctx.arc(this.x,this.y,this.s,0,Math.PI*2); ctx.fillStyle=this.c; ctx.globalAlpha=Math.max(0,.3+Math.sin(Date.now()*this.ts+this.to)*.4); ctx.fill(); ctx.globalAlpha=1; }
}
for(let i=0;i<50;i++) particles.push(new P());
(function anim(){ ctx.clearRect(0,0,canvas.width,canvas.height); particles.forEach(p=>{p.update();p.draw()}); requestAnimationFrame(anim); })();

// ===== FLOATING HEARTS =====
const hc = document.getElementById('floatingHearts');
const he = ['💜','💗','✨','🌟','💫','💕','🦋'];
setInterval(()=>{
    const h=document.createElement('div'); h.className='float-heart';
    h.textContent=he[Math.floor(Math.random()*he.length)];
    h.style.left=Math.random()*100+'%'; h.style.fontSize=(Math.random()*15+12)+'px';
    h.style.animationDuration=(Math.random()*8+6)+'s'; hc.appendChild(h);
    setTimeout(()=>h.remove(),14000);
},1000);

// ===== FLOW =====
// Step1: Countdown 3..2..1
// Step2: Happy Birthday Khulan
// Step3: GIF/Gift box
// Step4: Book (cover->pages->end)
// Step5: Final celebration

const steps = {
    countdown: document.getElementById('stepCountdown'),
    title: document.getElementById('stepTitle'),
    gif: document.getElementById('stepGif'),
    book: document.getElementById('stepBook'),
    final: document.getElementById('stepFinal')
};
const countNum = document.getElementById('countNum');
const bookCover = document.getElementById('bookCover');
const pages = document.querySelectorAll('.page');
let currentPage = 0;
let bookOpen = false;
let typewriterDone = false;
let currentStep = 'countdown';

function goTo(step){
    Object.values(steps).forEach(s=>s.classList.remove('active'));
    steps[step].classList.add('active');
    currentStep = step;
}

// Countdown: 3..2..1
let countVal = 3;
function doCountdown(){
    if(countVal > 0){
        countNum.textContent = countVal;
        countNum.style.animation = 'none';
        void countNum.offsetWidth;
        countNum.style.animation = 'countPop .8s ease both';
        countVal--;
        setTimeout(doCountdown, 1000);
    } else {
        // Go to title
        goTo('title');
        playMusic();
        // Title shows for 3 sec then auto to GIF
        setTimeout(()=> goTo('gif'), 3000);
        // GIF shows for 3 sec then auto to book
        setTimeout(()=> goTo('book'), 6000);
    }
}
setTimeout(doCountdown, 500);

// Click/tap to interact with book
document.addEventListener('click', (e)=>{
    if(e.target.closest('.music-btn')) return;

    if(currentStep === 'book'){
        if(!bookOpen){
            bookCover.classList.add('open');
            bookOpen = true;
            setTimeout(()=> showPage(0), 800);
            return;
        }
        if(currentPage < pages.length-1){
            showPage(currentPage+1);
        } else {
            goTo('final');
            launchFireworks();
            launchConfetti();
        }
    }

    // Sparkle
    for(let i=0;i<5;i++){
        const s=document.createElement('div');
        s.style.cssText=`position:fixed;pointer-events:none;width:6px;height:6px;border-radius:50%;background:${['#9b59b6','#e91e8c','#f1c40f','#ff6b9d'][Math.floor(Math.random()*4)]};left:${e.clientX}px;top:${e.clientY}px;z-index:9999;`;
        document.body.appendChild(s);
        const a=Math.random()*Math.PI*2, v=25+Math.random()*25;
        s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v}px) scale(0)`,opacity:0}],{duration:500,easing:'ease-out',fill:'forwards'});
        setTimeout(()=>s.remove(),600);
    }
});

function showPage(i){
    pages.forEach(p=>p.classList.remove('active'));
    pages[i].classList.add('active');
    currentPage = i;
    if(i===1) startTypewriter();
    if(i===2) setTimeout(launchConfetti,500);
}

// ===== TYPEWRITER =====
const msg = `Чамтай уулзсан тэр өдрөөс хойш миний амьдрал бүрэн өөрчлөгдсөн. Чи бол миний хамгийн гоё мөрөөдөл, хамгийн дулаахан инээмсэглэл.

Чиний нүд рүү харах болгонд энэ дэлхий дээр хамгийн аз жаргалтай хүн байгаагаа мэдэрдэг.

Өнөөдөр чиний өдөр. Энэ дэлхий дээрх хамгийн онцгой, хамгийн үзэсгэлэнтэй хүн чамд хайртай гэдгээ хэлмээр байна.

Чамд хүссэн бүхэн чинь биелэг, аз жаргал чамайг үргэлж дагаг, инээмсэглэл чинь хэзээ ч арилахгүй байг.

Төрсөн өдрийн мэнд хүргэе, миний хайрт Хулан 💜`;

function startTypewriter(){
    if(typewriterDone) return;
    typewriterDone=true;
    const el=document.getElementById('typewriter');
    el.innerHTML='<span class="typewriter-cursor"></span>';
    let i=0;
    (function type(){
        if(i<msg.length){
            const cur=el.querySelector('.typewriter-cursor');
            msg[i]==='\n'? cur.insertAdjacentHTML('beforebegin','<br>') : cur.insertAdjacentText('beforebegin',msg[i]);
            i++; setTimeout(type,25);
        } else {
            const cur=el.querySelector('.typewriter-cursor');
            if(cur) setTimeout(()=>cur.remove(),2000);
        }
    })();
}

// ===== CONFETTI =====
function launchConfetti(){
    const colors=['#9b59b6','#e91e8c','#f1c40f','#ff6b9d','#c39bd3','#fff'];
    for(let i=0;i<50;i++) setTimeout(()=>{
        const c=document.createElement('div'); c.className='confetti-piece';
        c.style.left=Math.random()*100+'%'; c.style.background=colors[Math.floor(Math.random()*colors.length)];
        c.style.width=(Math.random()*8+5)+'px'; c.style.height=(Math.random()*8+5)+'px';
        c.style.borderRadius=Math.random()>.5?'50%':'0'; c.style.animationDuration=(Math.random()*2+2)+'s';
        document.body.appendChild(c); setTimeout(()=>c.remove(),4000);
    },i*30);
}

// ===== FIREWORKS =====
function launchFireworks(){
    const colors=['#9b59b6','#e91e8c','#f1c40f','#ff6b9d','#fff'];
    for(let f=0;f<5;f++) setTimeout(()=>{
        const cx=Math.random()*innerWidth, cy=Math.random()*innerHeight*.5;
        for(let i=0;i<25;i++){
            const p=document.createElement('div'); p.className='firework-particle';
            p.style.left=cx+'px'; p.style.top=cy+'px'; p.style.background=colors[Math.floor(Math.random()*colors.length)];
            document.body.appendChild(p);
            const a=(Math.PI*2/25)*i, v=60+Math.random()*50;
            p.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*v}px,${Math.sin(a)*v}px) scale(0)`,opacity:0}],{duration:1200,easing:'ease-out',fill:'forwards'});
            setTimeout(()=>p.remove(),1500);
        }
    },f*500);
}

// ===== MUSIC =====
const bgMusic=document.getElementById('bgMusic');
const musicBtn=document.getElementById('musicBtn');
let playing=false;
function playMusic(){ if(!playing){ bgMusic.volume=.3; bgMusic.play().then(()=>{playing=true;musicBtn.textContent='🔊'}).catch(()=>{}); } }
musicBtn.addEventListener('click',(e)=>{
    e.stopPropagation();
    if(playing){bgMusic.pause();playing=false;musicBtn.textContent='🔇';}
    else{bgMusic.play().then(()=>{playing=true;musicBtn.textContent='🔊'});}
});
