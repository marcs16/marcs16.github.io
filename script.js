const items=[...document.querySelectorAll('.reveal')];
if(!('IntersectionObserver' in window)){items.forEach(i=>i.classList.add('visible'));}
else{
 const io=new IntersectionObserver(entries=>{
   entries.forEach(e=>{
     if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}
   });
 },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 items.forEach(i=>io.observe(i));
}
