// ======================================================
// GHOST FX ACADEMY
// LESSON ENGINE V1
// ======================================================

// ===========================================
// WEB APP URL
// ===========================================

const WEB_APP_URL =
"https://script.google.com/macros/s/AKfycbym8BxiJtYX7aRVz9k4aaal29lAoX7aHvPzpv402qrwMlwO7ibZFjpL89CkceznDhB2ug/exec";


// ===========================================
// CHECK LOGIN
// ===========================================

window.addEventListener("load",()=>{

    const session =
    sessionStorage.getItem("student");

    if(!session){

        window.location.href="../login.html";

        return;

    }

});


// ===========================================
// COMPLETE LESSON
// ===========================================

async function completeLesson(lessonNumber){

    let student =
    JSON.parse(
        sessionStorage.getItem("student")
    );

    if(lessonNumber > student.progress){

        student.progress = lessonNumber;

        sessionStorage.setItem(

            "student",

            JSON.stringify(student)

        );

    }

    try{

        const response =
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

        const result =
        await response.json();

        if(result.success){

            alert(

                "🎉 Lesson Completed Successfully!"

            );

        }

        else{

            alert(result.message);

        }

    }

    catch(error){

        console.log(error);

        alert("Unable to connect to server.");

    }

}


// ===========================================
// DOWNLOAD PDF
// ===========================================

function downloadPDF(file){

    window.open(file,"_blank");

}


// ===========================================
// NEXT LESSON
// ===========================================

function nextLesson(page){

    window.location.href = page;

}


// ===========================================
// PREVIOUS LESSON
// ===========================================

function previousLesson(page){

    window.location.href = page;

}


// ===========================================
// DASHBOARD
// ===========================================

function dashboard(){

    window.location.href="../student.html";

}


// ===========================================
// LOGOUT
// ===========================================

function logout(){

    sessionStorage.removeItem("student");

    window.location.href="../login.html";

}