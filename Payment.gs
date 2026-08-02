/**
==========================================
MARK STUDENT AS PAID
==========================================
*/

function markStudentPaid(email, reference){

try{

const sheet = SHEETS.STUDENTS;

const data = sheet.getDataRange().getValues();

for(let i=1;i<data.length;i++){

if(
data[i][2].toString().toLowerCase() ==
email.toLowerCase()
){

sheet.getRange(i+1,10).setValue("Yes");      // Paid Column
sheet.getRange(i+1,11).setValue(reference);  // Reference Column
sheet.getRange(i+1,12).setValue(new Date()); // Payment Date

return{

success:true

};

}

}

return{

success:false,

message:"Student not found."

};

}catch(error){

return{

success:false,

message:error.toString()

};

}

}