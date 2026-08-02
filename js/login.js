// ======================================================
// GHOST FX ACADEMY
// LOGIN PAGE
// VERSION 1.0
// ======================================================

// Your Apps Script Web App URL
const WEB_APP_URL =
"https://script.google.com/macros/s/AKfycbym8BxiJtYX7aRVz9k4aaal29lAoX7aHvPzpv402qrwMlwO7ibZFjpL89CkceznDhB2ug/exec";

// Listen for form submission
document
.getElementById("loginForm")
.addEventListener("submit", loginStudent);

// ======================================================
// LOGIN
// ======================================================

async function loginStudent(e){

    e.preventDefault();

    const email =
    document.getElementById("email").value.trim();

    const password =
    document.getElementById("password").value;

    const message =
    document.getElementById("message");

    const button =
    document.getElementById("loginButton");

    message.innerHTML = "";

    button.disabled = true;
    button.innerHTML = "Logging in...";

    try{

        const response = await fetch(WEB_APP_URL,{

            method:"POST",

            body:JSON.stringify({

                action:"loginStudent",

                data:{

                    email,

                    password

                }

            })

        });

        const result = await response.json();

        if(result.success){

            // Save logged-in student
            sessionStorage.setItem(
                "student",
                JSON.stringify(result.student)
            );

            message.className = "success";
            message.innerHTML =

            "Login Successful! Redirecting...";

            setTimeout(()=>{

                window.location.href="dashboard.html";

            },1500);

        }

        else{

            message.className="error";
            message.innerHTML=result.message;

        }

    }

    catch(error){

        console.error(error);

        message.className="error";
        message.innerHTML=
        "Unable to connect to server.";

    }

    button.disabled=false;
    button.innerHTML="Login";

}