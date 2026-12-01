const opening = document.getElementById("opening");
const giftButton = document.getElementById("giftButton");
const story = document.getElementById("story");
const videoSection = document.getElementById("videoSection");
const video = document.getElementById("memoryVideo");
const videoError = document.getElementById("videoError");
const originalVideoParent = video.parentElement;
let started = false;

function openGift(){
  if(started)return;
  started=true;
  giftButton.classList.add('opening-now');
  giftButton.disabled=true;
  story.style.display='block';
  story.classList.add('visible');
  videoError.style.display='none';
  video.currentTime=0;
  // Move the real video above the opening so it can visibly emerge from the gift.
  document.body.appendChild(video);
  video.classList.add('opening-reveal');
  const playPromise=video.play();
  requestAnimationFrame(()=>requestAnimationFrame(()=>video.classList.add('reveal-full')));
  if(playPromise&&typeof playPromise.catch==='function'){
    playPromise.catch(()=>{videoError.style.display='flex';});
  }
  window.setTimeout(()=>{
    opening.style.transition='opacity .45s ease';
    opening.style.opacity='0';
  },650);
  window.setTimeout(()=>{opening.style.display='none';},1150);
}
giftButton.addEventListener('click',openGift);
video.addEventListener('ended',()=>{
  // Restore the video to its page section, keeping the final frame visible.
  originalVideoParent.appendChild(video);
  video.classList.remove('opening-reveal','reveal-full');
  videoSection.classList.add('finished');
  window.scrollTo({top:videoSection.offsetTop,behavior:'smooth'});
});
video.addEventListener('error',()=>{
  videoError.style.display='flex';
  videoError.querySelector('small').textContent='Pastikan file memories.mp4 tersedia di folder assets.';
});
document.getElementById('replayButton').addEventListener('click',()=>{
  video.pause();video.currentTime=0;
  originalVideoParent.appendChild(video);
  video.classList.remove('opening-reveal','reveal-full');
  videoSection.classList.remove('finished');
  story.classList.remove('visible');story.style.display='none';
  opening.style.display='block';opening.style.opacity='1';opening.style.transition='';
  giftButton.classList.remove('opening-now');giftButton.disabled=false;started=false;
  window.scrollTo({top:0,behavior:'smooth'});
});
const revealTargets=document.querySelectorAll('.letter-section .kicker,.letter-section h1,.letter-section .divider,.letter-section .letter,.letter-section .signature,.gallery-section .reveal,.closing-section .closing-final,.closing-section .replay-button');
if('IntersectionObserver'in window){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');obs.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});revealTargets.forEach(el=>observer.observe(el));}else{revealTargets.forEach(el=>el.classList.add('is-visible'));}
document.querySelectorAll('.photo-frame img').forEach(img=>{img.addEventListener('load',()=>img.parentElement.classList.add('has-photo'));if(img.complete&&img.naturalWidth>0)img.parentElement.classList.add('has-photo');});
