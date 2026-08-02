// Mobile Menu

const menu=document.querySelector(".menu-toggle");

const links=document.querySelector(".nav-links");

menu.onclick=()=>{

links.classList.toggle("show");

};

// Counter Animation

const counters=document.querySelectorAll("[data-count]");

let started=false;

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero-stats");

if(!started && hero.getBoundingClientRect().top<window.innerHeight){

started=true;

counters.forEach(counter=>{

let target=+counter.dataset.count;

let count=0;

let speed=target/80;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count);

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

};

update();

});

}

});

// Scroll Progress

window.addEventListener("scroll",()=>{

let scroll=document.documentElement.scrollTop;

let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

document.getElementById("progressBar").style.width=(scroll/height)*100+"%";

});