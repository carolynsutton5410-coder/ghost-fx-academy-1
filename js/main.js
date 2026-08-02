// ======================================
// GHOST FX ACADEMY MAIN JS
// ======================================


// ============================
// STUDENT COUNTER
// ============================

const counter = document.getElementById("studentsCounter");

let count = 0;

const target = 20;

const speed = 80;

function updateCounter(){

if(count < target){

count++;

counter.innerText = count;

setTimeout(updateCounter,speed);

}

}

updateCounter();


// ============================
// NAVBAR ON SCROLL
// ============================

window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".navbar");

if(window.scrollY>60){

navbar.style.background="#000";

navbar.style.boxShadow="0 5px 20px rgba(0,0,0,.5)";

}else{

navbar.style.background="rgba(0,0,0,.45)";

navbar.style.boxShadow="none";

}

});


// ============================
// HERO FLOAT EFFECT
// ============================

const hero=document.querySelector(".hero");

window.addEventListener("mousemove",(e)=>{

const x=(window.innerWidth/2-e.pageX)/70;

const y=(window.innerHeight/2-e.pageY)/70;

hero.style.backgroundPosition=`calc(50% + ${x}px) calc(50% + ${y}px)`;

});


// ============================
// SCROLL REVEAL
// ============================

const reveals=document.querySelectorAll(".card,.stat,.curriculum li");

function reveal(){

const trigger=window.innerHeight-120;

reveals.forEach(item=>{

const top=item.getBoundingClientRect().top;

if(top<trigger){

item.style.opacity="1";

item.style.transform="translateY(0px)";

}

});

}

reveals.forEach(item=>{

item.style.opacity="0";

item.style.transform="translateY(60px)";

item.style.transition=".8s";

});

window.addEventListener("scroll",reveal);

reveal();


// ============================
// COUNTDOWN
// ============================

// August 24, 2026

const launchDate=new Date("August 24, 2026 09:00:00").getTime();

setInterval(()=>{

const now=new Date().getTime();

const gap=launchDate-now;

const days=Math.floor(gap/(1000*60*60*24));

const hours=Math.floor((gap%(1000*60*60*24))/(1000*60*60));

const minutes=Math.floor((gap%(1000*60*60))/(1000*60));

const seconds=Math.floor((gap%(1000*60))/1000);

const countdown=document.getElementById("countdown");

if(countdown){

countdown.innerHTML=

`${days} Days ${hours} Hrs ${minutes} Min ${seconds} Sec`;

}

},1000);


// ============================
// BUTTON GLOW
// ============================

const buttons=document.querySelectorAll(".btn-primary,.join-btn");

buttons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.boxShadow="0 0 45px gold";

});

btn.addEventListener("mouseleave",()=>{

btn.style.boxShadow="0 0 20px gold";

});

});


// ============================
// SMOOTH PAGE LOAD
// ============================

window.onload=()=>{

document.body.style.opacity="1";

};

//==============================
// TYPING EFFECT
//==============================

const text="Trade Like The Banks.";

let i=0;

function typing(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(typing,80);

}

}

typing();