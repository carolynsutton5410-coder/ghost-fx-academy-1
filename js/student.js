// ======================================================
// GHOST FX ACADEMY
// STUDENT DASHBOARD V4
// ======================================================

// ------------------------------------------------------
// YOUR WEB APP URL
// ------------------------------------------------------

const WEB_APP_URL =
"https://script.google.com/macros/s/AKfycbym8BxiJtYX7aRVz9k4aaal29lAoX7aHvPzpv402qrwMlwO7ibZFjpL89CkceznDhB2ug/exec";

// ------------------------------------------------------
// DAILY QUOTES
// ------------------------------------------------------

const quotes=[

"Discipline beats emotion.",

"Protect your capital first.",

"Trade what you see, not what you feel.",

"Consistency creates profitable traders.",

"Risk management is your greatest edge."

];

// ------------------------------------------------------
// PAGE LOAD
// ------------------------------------------------------

window.addEventListener("load",()=>{

    checkLogin();

    loadQuote();

    loadProgress();

});

// ------------------------------------------------------
// CHECK LOGIN
// ------------------------------------------------------

function checkLogin(){

    const session=
    sessionStorage.getItem("student");

    if(!session){

        window.location.href="login.html";

        return;

    }

    const student=
    JSON.parse(session);

    document.getElementById("welcomeStudent").innerHTML=
    student.name;

    document.getElementById("studentName").innerHTML=
    student.name;

    document.getElementById("studentID").innerHTML=
    student.id;

    document.getElementById("studentEmail").innerHTML=
    student.email;

    document.getElementById("studentPhone").innerHTML=
    student.phone;

    document.getElementById("studentCourse").innerHTML=
    student.course;

    document.getElementById("studentStatus").innerHTML=
    student.status;

}

// ------------------------------------------------------
// DAILY QUOTE
// ------------------------------------------------------

function loadQuote(){

    const random=
    Math.floor(Math.random()*quotes.length);

    document.getElementById("dailyQuote").innerHTML=
    quotes[random];

}

// ------------------------------------------------------
// LOAD PROGRESS
// ------------------------------------------------------

function loadProgress(){

    const session=
    JSON.parse(sessionStorage.getItem("student"));

    let progress=
    Number(session.progress);

    updateProgress(progress);

}

// ------------------------------------------------------
// UPDATE PROGRESS BAR
// ------------------------------------------------------

function updateProgress(progress){

    const percentage=
    Math.round((progress/6)*100);

    document.getElementById("progressBar").style.width=
    percentage+"%";

    document.getElementById("progressBar").innerHTML=
    percentage+"%";

    document.getElementById("progressText").innerHTML=
    percentage+"% Completed";

    unlockModules(progress);

}

// ------------------------------------------------------
// MODULE UNLOCK
// ------------------------------------------------------

function unlockModules(progress){

    for(let i=2;i<=6;i++){

        const module=
        document.getElementById("module"+i);

        if(!module) continue;

        if(i<=progress+1){

            module.classList.remove("locked");

            const btn=
            module.querySelector("button");

            btn.disabled=false;

            btn.innerHTML="Start Lesson";

        }

    }

}

// ------------------------------------------------------
// COMPLETE LESSON
// ------------------------------------------------------

async function completeLesson(moduleNumber){

    const student=
    JSON.parse(sessionStorage.getItem("student"));

    if(moduleNumber<=student.progress){

        return;

    }

    student.progress=moduleNumber;

    sessionStorage.setItem(

        "student",

        JSON.stringify(student)

    );

    updateProgress(student.progress);

    try{

        await fetch(WEB_APP_URL,{

            method:"POST",

            body:JSON.stringify({

                action:"updateProgress",

                data:{

                    studentID:student.id,

                    progress:student.progress

                }

            })

        });

    }

    catch(error){

        console.log(error);

    }

    alert("Lesson Completed Successfully!");

}

// ------------------------------------------------------
// LOGOUT
// ------------------------------------------------------

function logout(){

    sessionStorage.removeItem("student");

    window.location.href="login.html";

}