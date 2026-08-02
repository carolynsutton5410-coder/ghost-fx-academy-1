//========================
// Mobile Menu
//========================

const menu=document.querySelector(".menu-toggle");

const nav=document.querySelector(".nav-links");

menu.onclick=()=>{

nav.classList.toggle("show");

};

//========================
// Counter
//========================

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

let update=()=>{

const target=+counter.dataset.target;

const current=+counter.innerText;

const increment=target/80;

if(current<target){

counter.innerText=Math.ceil(current+increment);

setTimeout(update,30);

}else{

counter.innerText=target+"+";

}

};

update();

});

//========================
// FAQ
//========================

const questions=document.querySelectorAll(".faq-question");

questions.forEach(question=>{

question.onclick=()=>{

const answer=question.nextElementSibling;

answer.style.display=
answer.style.display==="block"
?"none"
:"block";

};

});
//=========================
// Back To Top
//=========================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("preloader").style.display="none";

},1500);

});

