// Active nav link
(function(){
  const path=window.location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.nav-links a').forEach(a=>{if(a.getAttribute('href')===path)a.classList.add('active')});
})();

function toggleMenu(){document.getElementById('mobileMenu')?.classList.toggle('open')}

// Floating gold tiles background
function buildBgTiles(id){
  const el=document.getElementById(id);if(!el)return;
  const words = ['PAROLE','SON','ARTICULATE','BIBLE','TIDINGS','FORMULATE','SCRIPTURE','DISCUSSION','LOGOS','PASSWORD','NEWS','INTELLIGENCE','PHRASE','COUNTERSIGN','WATCHWORD'];
  for(let i=0;i<28;i++){
    const t=document.createElement('div');t.className='bg-tile';
    t.textContent=words[Math.floor(Math.random()*words.length)];
    t.style.left=Math.random()*100+'%';
    t.style.animationDuration=(8+Math.random()*12)+'s';
    t.style.animationDelay=(-Math.random()*15)+'s';
    const s=(2+Math.random()*2)+'rem';
    t.style.width='auto';
    t.style.height=s;
    t.style.padding = '0.4rem 0.9rem';
    t.style.whiteSpace = 'nowrap';
    t.style.fontSize=(0.5+Math.random()*0.5)+'rem';
    el.appendChild(t);
  }
}
buildBgTiles('bgTiles');buildBgTiles('ctaTiles');

// Mini board
(function(){
  const board=document.getElementById('miniBoard');if(!board)return;
  const rows=[
    [{l:'C',s:'absent'},{l:'R',s:'absent'},{l:'A',s:'present'},{l:'N',s:'absent'},{l:'E',s:'absent'}],
    [{l:'S',s:'absent'},{l:'T',s:'absent'},{l:'O',s:'correct'},{l:'R',s:'absent'},{l:'M',s:'absent'}],
    [{l:'F',s:'absent'},{l:'L',s:'present'},{l:'O',s:'correct'},{l:'A',s:'present'},{l:'T',s:'absent'}],
    [{l:'G',s:'correct'},{l:'L',s:'correct'},{l:'O',s:'correct'},{l:'W',s:'absent'},{l:'S',s:'absent'}],
    [{l:'G',s:'correct'},{l:'L',s:'correct'},{l:'O',s:'correct'},{l:'B',s:'correct'},{l:'E',s:'correct'}],
    [{l:'',s:'empty'},{l:'',s:'empty'},{l:'',s:'empty'},{l:'',s:'empty'},{l:'',s:'empty'}],
  ];
  rows.forEach(row=>{
    row.forEach(cell=>{
      const t=document.createElement('div');t.className='mb-tile '+cell.s;t.textContent=cell.l;board.appendChild(t);
    });
  });
})();

// Example board
(function(){
  const board=document.getElementById('exampleBoard');if(!board)return;
  const rows=[
    [{l:'P',s:'absent'},{l:'I',s:'absent'},{l:'A',s:'absent'},{l:'N',s:'absent'},{l:'O',s:'absent'}],
    [{l:'S',s:'absent'},{l:'H',s:'absent'},{l:'A',s:'present'},{l:'R',s:'absent'},{l:'K',s:'absent'}],
    [{l:'B',s:'correct'},{l:'R',s:'correct'},{l:'A',s:'correct'},{l:'V',s:'correct'},{l:'E',s:'correct'}],
  ];
  rows.forEach(row=>row.forEach(cell=>{
    const t=document.createElement('div');t.className='ex-tile '+cell.s;t.textContent=cell.l;board.appendChild(t);
  }));
  for(let i=0;i<15;i++){const t=document.createElement('div');t.className='ex-tile empty';board.appendChild(t);}
})();

// FAQ
document.querySelectorAll('.faq-q').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const item=btn.closest('.faq-item');
    const wasOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
    if(!wasOpen)item.classList.add('open');
  });
});

// Contact form
const cf=document.getElementById('contactForm');
if(cf){cf.addEventListener('submit',e=>{
  e.preventDefault();
  const btn=cf.querySelector('button[type="submit"]');
  btn.textContent='✓ Message Sent!';btn.disabled=true;
  setTimeout(()=>{btn.textContent='Send Message';btn.disabled=false;cf.reset();},3000);
});}

// LB tabs
document.querySelectorAll('.lb-tab').forEach(tab=>{
  tab.addEventListener('click',()=>{
    document.querySelectorAll('.lb-tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');
  });
});
