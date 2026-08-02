const WEB_APP_URL =
"https://script.google.com/macros/s/AKfycbym8BxiJtYX7aRVz9k4aaal29lAoX7aHvPzpv402qrwMlwO7ibZFjpL89CkceznDhB2ug/exec";

document
.getElementById("registrationForm")
.addEventListener("submit", registerStudent);

async function registerStudent(e){

    e.preventDefault();

    const firstName =
    document.getElementById("firstname").value.trim();

    const lastName =
    document.getElementById("lastname").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const phone =
    document.getElementById("phone").value.trim();

    const password =
    document.getElementById("password").value;

    const confirmPassword =
    document.getElementById("confirmPassword").value;

    const experience =
    document.getElementById("experience").value;

    const course =
    document.getElementById("course").value;

    if(password !== confirmPassword){

        alert("Passwords do not match.");

        return;

    }

    try{

        const response = await fetch(WEB_APP_URL,{
    method:"POST",

    body:JSON.stringify({

                action:"registerStudent",

                data:{

                    fullName:firstName+" "+lastName,

                    email,

                    password,

                    phone,

                    experience,

                    course

                }

            })

        });

        const result = await response.json();

        if(result.success){

            localStorage.setItem("studentEmail",email);

            alert("Registration Successful!");

            window.location.href="payment.html";

        }else{

            alert(result.message);

        }

    }

    catch(error){

        console.error(error);

        alert("Unable to connect to server.");

    }

}