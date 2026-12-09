document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.querySelector(".menu-toggle");
 const nav=document.querySelector(".main-nav");
 if(toggle&&nav){
  toggle.addEventListener("click",()=>{
   const open=nav.classList.toggle("open");
   toggle.setAttribute("aria-expanded",String(open));
   toggle.setAttribute("aria-label",open?"Fechar menu":"Abrir menu");
   const icon=toggle.querySelector("span");
   if(icon) icon.textContent=open?"×":"☰";
  });
  nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
   nav.classList.remove("open");
   toggle.setAttribute("aria-expanded","false");
   toggle.setAttribute("aria-label","Abrir menu");
   const icon=toggle.querySelector("span");
   if(icon) icon.textContent="☰";
  }));
 }
 document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{
  const target=document.querySelector(a.getAttribute("href"));
  if(target){e.preventDefault();target.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}
 }));
 document.querySelectorAll(".faq-question").forEach(button=>button.addEventListener("click",()=>{
  const item=button.closest(".faq-item");
  const answer=item?.querySelector(".faq-answer");
  const willOpen=button.getAttribute("aria-expanded")!=="true";
  document.querySelectorAll(".faq-question").forEach(other=>{
   other.setAttribute("aria-expanded","false");
   const mark=other.querySelector("span");
   if(mark)mark.textContent="+";
   const panel=other.closest(".faq-item")?.querySelector(".faq-answer");
   if(panel)panel.hidden=true;
  });
  if(willOpen&&answer){button.setAttribute("aria-expanded","true");const mark=button.querySelector("span");if(mark)mark.textContent="−";answer.hidden=false;}
 }));
 const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!reduce&&"IntersectionObserver"in window){
  const items=document.querySelectorAll("main section:not(.home-hero):not(.page-hero),.news-feature,.study-list article,.study-highlights article");
  items.forEach(el=>el.classList.add("reveal-on-scroll"));
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add("revealed");observer.unobserve(entry.target);}
  }),{threshold:.08,rootMargin:"0px 0px -25px 0px"});
  items.forEach(el=>observer.observe(el));
 }
});