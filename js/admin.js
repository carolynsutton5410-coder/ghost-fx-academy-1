// ======================================================
// GHOST FX ACADEMY
// FILE: admin.js
// PURPOSE: Admin Dashboard Logic
// VERSION: 1.0
// ======================================================

// ======================================================
// STUDENT DATABASE
// Stores students temporarily.
// Later this will come from Google Apps Script.
// ======================================================

let students = [];

// ======================================================
// LOAD SAVED STUDENTS
// ======================================================

const savedStudents = localStorage.getItem("students");

if(savedStudents){

    students = JSON.parse(savedStudents);

}
// ======================================================
// ADD STUDENT
// Adds a new student to the table.
// ======================================================

function addStudent(){

    const name =
    document.getElementById("studentName").value.trim();

    const email =
    document.getElementById("studentEmail").value.trim();

    if(name === "" || email === ""){

        alert("Please complete all fields.");

        return;

    }

    students.push({

        name:name,

        email:email

    });
    localStorage.setItem(

    "students",

    JSON.stringify(students)

);

    renderStudents();

    document.getElementById("studentName").value="";

    document.getElementById("studentEmail").value="";

}

// ======================================================
// RENDER STUDENTS
// Displays students inside the table.
// ======================================================

function renderStudents(){

    const table =
    document.getElementById("studentTable");
    const count =
document.getElementById("studentCount");

    table.innerHTML="";
    if(count){

    count.innerHTML = students.length;

}

    students.forEach((student,index)=>{

        table.innerHTML += `

        <tr>

            <td>${student.name}</td>

            <td>${student.email}</td>

            <td>Active</td>

            <td>

            <button onclick="deleteStudent(${index})">

            Delete

            </button>

            </td>

        </tr>

        `;

    });

}

// ======================================================
// DELETE STUDENT
// ======================================================

function deleteStudent(index){

    students.splice(index,1);

    localStorage.setItem(

        "students",

        JSON.stringify(students)

    );

    renderStudents();

}
// ======================================================
// PAGE STARTUP
// ======================================================

renderStudents();