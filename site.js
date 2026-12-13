'use strict';
const $=id=>document.getElementById(id),all=selector=>Array.from(document.querySelectorAll(selector));
const G='assets/gallery/',D='assets/diagrams/',number=n=>String(n).padStart(2,'0');
const url=(i,j,full=false)=>G+number(i)+'-'+j+(full?'.jpg':'.webp');
const icon=name=>'<svg class="icon" aria-hidden="true"><use href="#'+name+'"/></svg>';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const subjects=['Frog traveler','Owl','Water bottle','Steam train','Polar bear','Forest guardian','Carved mask','Squirrel','Star'];
const textSubjects=[
 ['Pirate captain','Court jester','Desert nomad','Chameleon','White rabbit','Leather backpack','Ceramic teapot'],
 ['Alarm clock','Bedside cabinet','Two-seat sofa','Vintage bicycle','Hot air balloon','Croissant','Hamburger'],
 ['Ice cream cone','Pineapple','Sushi roll','Laptop','Laptop','Headphones','Game controller'],
 ['Baby dragon','Dragon hatchling','Barbecue grill','Astronaut','Songbird','Blue motorcycle','Bumblebee'],
 ['Guinea pig','Cat in a lion costume','Ballet dog','Soccer player','Border collie','Covered wagon','Crab'],
 ['Frog','Deck chair','Garden tractor','Pig-shaped bench','Otter','Llama','Fox sculpture'],
 ['Peacock chair','Pig playing drums','Pug in a costume','Toy dinosaur','Rotary telephone','Snail','Squirrel'],
 ['Karate tiger','Record player','Wizard cat','Ice cream sundae','Grand piano','Vintage car','Ukulele'],
 ['Potted cactus','Bulldozer','Pool toy','Toy motorcycle','Baby elephant','Figure with outstretched arms','Lion statue']
];
const names=[
 ['Faceted paper','Folk embroidery','Woven tapestry','Starry impasto','Stained glass','Coffee watercolor','Woodcut'],
 ['Graffiti','Decorative red','White paper','Starry impasto','Stained glass','Orange jelly','Gold filigree'],
 ['Violet neon','Dark metal','Sepia drawing','Graphite','Pastel chrome','Sand sculpture','Flat color'],
 ['Paper cutting','Pastel diorama','Amber resin','Geometric print','Impressionism','Mosaic tiles','Jade carving'],
 ['Felt miniature','Folk embroidery','Starry impasto','Sand sculpture','Fantasy art','Painted gold','Woodcut'],
 ['Jade carving','Painterly dusk','Neon lights','Handmade clay','Stained glass','Ink wash','Woodcut'],
 ['Dark metal','Pastel diorama','Faceted silver','Blue enamel','Engraving','Painterly dusk','Pastel chrome'],
 ['Neon linework','Paper cutting','Sepia drawing','Colorful impasto','Graphite','Graffiti','Flat illustration'],
 ['Paper craft','Lava','Warm glow','Amber resin','Sand sculpture','Iridescent glass','Orange jelly']
];
const pressed=(el,flag)=>el.setAttribute('aria-pressed',String(flag));
function group(id,callback,selected=0){
 const children=Array.from($(id).querySelectorAll('button'));
 const select=i=>{children.forEach((b,n)=>pressed(b,i===n));callback(i)};
 children.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
 select(selected);
}
function options(el,items){el.replaceChildren(...items.map((s,i)=>new Option(s,String(i))))}
function appear(el){
 if(!reduce.matches&&el.animate)el.animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:310,easing:'ease-out'});
}
const modal=$('viewer'),vp=$('viewport'),large=$('large');
let seen=null, scale=1,drag=null,panDist=0;
function zoomFit(){
 if(!large.naturalWidth||!modal.open)return;
 const max=Math.min(vp.clientWidth-22,(innerHeight*.91-134)*large.naturalWidth/large.naturalHeight);
 large.style.width=Math.max(1,max*scale)+'px';
 vp.classList.toggle('zoomed',scale>1);
 $('zMinus').disabled=scale<=1;$('zPlus').disabled=scale>=6;
}
function adjust(z){
 let x=(vp.scrollLeft+vp.clientWidth/2)/Math.max(1,vp.scrollWidth),y=(vp.scrollTop+vp.clientHeight/2)/Math.max(1,vp.scrollHeight);
 scale=Math.min(6,Math.max(1,z));zoomFit();
 vp.scrollLeft=x*vp.scrollWidth-vp.clientWidth/2;vp.scrollTop=y*vp.scrollHeight-vp.clientHeight/2;
}
large.onload=()=>{zoomFit();vp.scrollLeft=0;vp.scrollTop=0};
large.draggable=false;
large.onclick=()=>{if(panDist<6)adjust(scale===1?2:1)};
large.onpointerdown=e=>{panDist=0;if(scale===1||e.pointerType==='touch'||e.button!==0)return;large.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,vp.scrollLeft,vp.scrollTop];vp.classList.add('drag')};
large.onpointermove=e=>{if(!drag)return;panDist=Math.abs(drag[0]-e.clientX)+Math.abs(drag[1]-e.clientY);vp.scrollLeft=drag[2]+drag[0]-e.clientX;vp.scrollTop=drag[3]+drag[1]-e.clientY};
large.onlostpointercapture=()=>{drag=null;vp.classList.remove('drag')};
function openZoom(path,caption,entry=null){
 seen=entry;scale=1;
 $('viewTitle').textContent=caption;$('viewFoot').hidden=!entry;
 $('original').href=path;large.alt=caption;
 if(!modal.open){modal.showModal();scheduleSlide()}
 large.style.width='100%';large.src=path;
 if(large.complete)zoomFit();
}
function itemName(i,j){return i<=9?subjects[i-1]+' · '+names[i-1][j]:textSubjects[i-10][j]+' · Text-guided'}
function viewRow(i,j){openZoom(url(i,j,true),itemName(i,j),[i,j]);$('imageNumber').textContent='Example '+((i-1)*7+j+1)+' / 126'}
function shiftExample(step){if(!seen)return;const n=((seen[0]-1)*7+seen[1]+126+step)%126;viewRow(1+Math.floor(n/7),n%7)}
$('lastExample').onclick=()=>shiftExample(-1);$('nextExample').onclick=()=>shiftExample(1);
$('zMinus').onclick=()=>adjust(scale/1.6);$('zPlus').onclick=()=>adjust(scale*1.6);$('dismiss').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onkeydown=e=>{if(e.key==='ArrowLeft')shiftExample(-1);if(e.key==='ArrowRight')shiftExample(1);if(e.key==='+')adjust(scale*1.6);if(e.key==='-')adjust(scale/1.6)};
window.addEventListener('resize',zoomFit);
for(const btn of all('.zoom'))btn.onclick=()=>openZoom(btn.dataset.image,btn.querySelector('img').alt);
$('angleDiagram').onclick=e=>{e.preventDefault();openZoom($('angleDiagram').href,'Camera layout · Eight azimuths at two elevations')};
let item=1, style=3, running=true, onScreen=true, showTimer, heroVersion=0, ready=false;
const order=[3,1,5,4,0,6,2];
const heroButtons=Array.from({length:6},(_,i)=>{
 const button=document.createElement('button');button.className='tile';button.style.setProperty('--i',i);
 const pic=document.createElement('img');pic.alt='';pic.draggable=false;button.append(pic);
 button.onclick=()=>viewRow(item,style);
 $(i===0?'art':i===1?'subject':'generated').append(button);
 return button;
});
const slideDelay=3200;
const canPlay=()=>running&&onScreen&&!document.hidden&&!modal.open;
const progress=$('slideProgress');
function scheduleSlide(){
 clearTimeout(showTimer);
 progress.style.transition='none';
 progress.style.transform='scaleX(0)';
 if(!ready||!canPlay())return;
 if(!reduce.matches){
  progress.getBoundingClientRect();
  progress.style.transition='transform '+slideDelay+'ms linear';
  progress.style.transform='scaleX(1)';
 }
 showTimer=setTimeout(()=>{
  if(!canPlay())return;
  const next=(order.indexOf(style)+1)%order.length;
  display(next===0?item%subjects.length+1:item,order[next],true);
 },slideDelay);
}
function playState(){
 const btn=$('autoplay'),label=running?'Pause':'Play';
 btn.title=label+' slideshow';
 btn.setAttribute('aria-label',btn.title);
 btn.innerHTML=icon(running?'pause':'play')+'<span>'+label+'</span>';
 scheduleSlide();
}
function display(i,j,automatic=false){
 clearTimeout(showTimer);
 const token=++heroVersion;
 const pic=new Image();
 function commit(src){
  if(token!==heroVersion||(automatic&&!canPlay()))return;
  const objectChanged=item!==i;
  item=i;style=j;ready=true;$('objects').value=String(i-1);
  heroButtons.forEach((b,k)=>{
   b.setAttribute('aria-label','Enlarge '+(k===0?names[i-1][j]:k===1?subjects[i-1]:subjects[i-1]+' view '+(k-1)));
   b.firstChild.src=src;
   if(k!==1||objectChanged)appear(b);
  });
  names[i-1].forEach((label,k)=>{
   let b=$('swatches').children[k];
   if(!b){
    b=document.createElement('button');b.className='thumb';b.dataset.style=k;
    const im=document.createElement('img');im.alt='';b.append(im);
    b.onclick=()=>display(item,k);
    $('swatches').append(b);
   }
   b.title=label;b.setAttribute('aria-label',label);pressed(b,k===style);
   if(objectChanged||!b.firstChild.hasAttribute('src'))b.firstChild.src=G+number(i)+'-'+k+'-style.webp';
  });
  $('showcase').setAttribute('aria-label',itemName(i,j));
  scheduleSlide();
 }
 const base=url(i,j,true);
 pic.onload=()=>commit(base);
 pic.onerror=()=>commit(url(i,j));
 pic.src=base;
 if(pic.complete&&pic.naturalWidth){pic.onload=null;commit(base)}
}
document.addEventListener('visibilitychange',scheduleSlide);
modal.addEventListener('close',scheduleSlide);
options($('objects'),subjects);
$('objects').onchange=e=>display(Number(e.target.value)+1,style);
$('prevObject').onclick=()=>display((item+7)%9+1,style);
$('nextObject').onclick=()=>display(item%9+1,style);
$('autoplay').onclick=()=>{
 running=!running;
 if(!running&&ready)++heroVersion; // Ignore pending image loads after Pause.
 playState();
};
$('zoomHero').onclick=()=>viewRow(item,style);
playState();display(item,style);
const stages=[
 ['steps.webp','Paired supervision.','A 2 × 2 render grid fixes the four viewpoints. The style exemplar specifies the appearance. We retain the raw grid, stylized target, style image and caption as a training example.','From rendered objects and style exemplars to StyleMV-300K'],
 ['filter.jpg','Four distinct views.','Two sides of a symmetric object can look nearly identical. A learned scorer uses global attention over DINOv3 features from all four panels to judge whether the set covers the expected viewpoints.','StyleMV-Filter viewpoint scorer with a shared attention block'],
 ['model.webp','Structure during training.','A multimodal diffusion transformer predicts the entire grid. A DINOv3 loss compares features of the predicted grid and the raw renders, encouraging the model to preserve object structure while learning the target style. At inference, the model only needs a caption, a style exemplar and optionally a single content image.','Training StyleMV with flow matching and perceptual supervision']
];
group('stageTabs',i=>{
 const [file,label,body,alt]=stages[i],img=$('diagram');
 img.dataset.idx=i;img.removeAttribute('width');img.removeAttribute('height');img.src=D+file;img.alt=alt;
 $('stageZoom').dataset.image=D+file;$('stageTitle').textContent=label;$('stageText').textContent=body;appear(img);
});
const families=[
 ['Painting & drawing','Academic Charcoal Study','80,729','a figurine'],
 ['Illustration & graphics','Cubist Graffiti Illustration','77,646','a drill'],
 ['Decorative arts','Islamic Geometric Ornament','46,119','a lantern'],
 ['Textile, paper & fiber','Pastel Plush 3D Rendering','45,899','a coffee cup'],
 ['Sculpture & materials','Inflatable Balloon Sculpture','35,552','a bear'],
 ['Digital & geometric','Voxel Art','17,631','a carved mask']
];
families.forEach(([name],i)=>{
 const b=document.createElement('button');b.className='family';
 const im=document.createElement('img');im.alt='';im.loading='lazy';im.src=D+'chip-'+i+'.png';b.append(im,name);$('families').append(b);
});
group('families',i=>{
 const [,style,count,subject]=families[i];
 $('pairImage').src=D+'pair-'+i+'.webp';$('pairImage').alt='StyleMV-300K · Six families of paired training examples';
 $('pairImage').setAttribute('aria-label',style+' applied to '+subject);$('pairZoom').setAttribute('aria-label','Enlarge examples from all six families');
 $('category').textContent=style;$('count').textContent=count+' grids in this family';appear($('pairImage'));
},1);
let mode=0, set=0;
const textGroups=['Characters & objects','Everyday objects','Food & technology','Creatures & vehicles','Animals & characters','Objects & animals','Characters & toys','Music & motion','Objects & figures'];
let phase=3,syncing=!reduce.matches,visibleSync=false;
function syncDraw(){
 Array.from($('syncAngles').children).forEach((b,i)=>pressed(b,i===phase));
 for(const b of $('syncViews').children){
  const img=b.firstChild;
  img.style.left=(-100*(phase+2))+'%';
 }
 $('syncPlay').innerHTML=icon(syncing?'pause':'play');
 $('syncPlay').setAttribute('aria-label',syncing?'Pause views':'Play views');
}
function syncGroup(i){
 $('syncBox').hidden=i>9;
 if(i>9)return;
 const tiles=names[i-1].map((title,j)=>{
  const b=document.createElement('button');b.className='tile';b.title=title;b.setAttribute('aria-label','See all four views in '+title);
  const img=document.createElement('img');img.alt='';img.loading='lazy';img.src=url(i,j);
  const ref=document.createElement('img');ref.src=G+number(i)+'-'+j+'-style.webp';ref.alt='';ref.loading='lazy';
  b.append(img,ref);b.onclick=()=>viewRow(i,j);return b
 });
 $('syncViews').replaceChildren(...tiles);syncDraw()
}
$('syncPlay').onclick=()=>{syncing=!syncing;syncDraw()};
Array.from($('syncAngles').children).forEach((b,i)=>b.onclick=()=>{syncing=false;phase=i;syncDraw()});
if('IntersectionObserver' in window)new IntersectionObserver(es=>{visibleSync=es[0].isIntersecting}).observe($('syncBox'));
else visibleSync=true;
setInterval(()=>{if(visibleSync&&syncing&&!mode&&!document.hidden&&!modal.open){phase=(phase+1)%4;syncDraw()}},1300);
function showSet(n){
 set=(n+9)%9;const i=mode*9+set+1;
 syncGroup(i);$('sets').value=String(set);
 $('galleryLabels').innerHTML=mode?'<span>Style + prompt</span><span>Generated views</span>':'<span>Style</span><span>Content</span><span>Generated views</span>';
 $('galleryLabels').style.gridTemplateColumns=mode?'1fr 4fr':'1fr 1fr 4fr';
 const rows=Array.from({length:7},(_,j)=>{
  const b=document.createElement('button');b.className='gRow';b.setAttribute('aria-label','Enlarge '+itemName(i,j));
  const pic=document.createElement('img');
  pic.alt=itemName(i,j)+' and four generated views';pic.width=mode?2016:2416;pic.height=408;pic.decoding='async';pic.loading='lazy';
  pic.srcset=url(i,j)+' '+(mode?1000:1200)+'w, '+url(i,j,true)+' '+pic.width+'w';
  pic.sizes='(max-width: 1260px) 90vw, 1112px';pic.src=url(i,j);
  b.append(pic);b.onclick=()=>viewRow(i,j);return b;
 });
 $('rows').replaceChildren(...rows);appear($('rows'));
 $('position').textContent='Set '+(set+1)+' of 9   ·   Examples '+(set*7+1)+'–'+(set*7+7)+' of 63';
}
group('modes',i=>{
 mode=i;const groups=mode?textGroups:subjects;
 options($('sets'),groups.map((v,k)=>number(k+1)+'   '+v));showSet(i?0:1)
});
$('sets').onchange=e=>showSet(+e.target.value);$('pageBack').onclick=()=>showSet(set-1);$('pageForward').onclick=()=>showSet(set+1);
$('nextSet').onclick=()=>{showSet(set+1);document.querySelector('.galleryControl').scrollIntoView({block:'center'})};
let level=0,angle=1, spin=!reduce.matches, inFrame=false;
const car=$('car');
function rotate(n){
 angle=(n+8)%8;car.src=D+'view-'+level+'-'+angle+'.webp';$('angle').value=angle;
 $('degrees').textContent=angle*45+'°';car.alt='Knitted race car · '+angle*45+'° azimuth, '+level*30+'° elevation';
}
function spinState(v){spin=v;$('spin').innerHTML=icon(v?'pause':'play');$('spin').setAttribute('aria-label',v?'Pause rotation':'Play rotation')}
group('levels',i=>{level=i;rotate(angle)});
$('spin').onclick=()=>spinState(!spin);spinState(spin);
$('angle').oninput=e=>{spinState(false);rotate(+e.target.value)};
$('rotateBack').onclick=()=>{spinState(false);rotate(angle-1)};$('rotateNext').onclick=()=>{spinState(false);rotate(angle+1)};
car.onpointerdown=e=>{spinState(false);car.setPointerCapture(e.pointerId);const start=e.clientX,initial=angle;car.onpointermove=ev=>rotate(initial+Math.round((ev.clientX-start)/30))};
car.onlostpointercapture=()=>{car.onpointermove=null};
setInterval(()=>{if(spin&&inFrame&&!document.hidden&&!modal.open)rotate(angle+1)},660);
if('IntersectionObserver' in window){
 const ob=new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.target.id==='explore'&&onScreen!==e.isIntersecting){onScreen=e.isIntersecting;scheduleSlide()}
   if(e.target.id==='views'){inFrame=e.isIntersecting;if(inFrame&&!car.dataset.ready){car.dataset.ready='1';for(let j=0;j<16;j++)new Image().src=D+'view-'+(j>>3)+'-'+j%8+'.webp'}}
 }),{rootMargin:'90px'});
 ob.observe($('explore'));ob.observe($('views'));
}else inFrame=true;
let resetCopy;
$('copy').onclick=async()=>{
 const el=$('bib'),text=$('copy').querySelector('span');let done=false;
 try{await navigator.clipboard.writeText(el.textContent);done=true}catch{
  const range=document.createRange();range.selectNodeContents(el);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
  try{done=document.execCommand('copy')}catch{}if(done)sel.removeAllRanges();
 }
 text.textContent=done?'Copied!':'Text selected';clearTimeout(resetCopy);resetCopy=setTimeout(()=>text.textContent='Copy BibTeX',2200);
};
const nav=all('.links a');
function track(){
 let active=-1;nav.forEach((a,i)=>{if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight*.33)active=i});
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)active=nav.length-1;
 nav.forEach((a,i)=>{if(i===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',track,{passive:true});track();
