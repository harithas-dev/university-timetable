function generateTimetable(){

const department =
document.getElementById("department").value;

const faculty =
document.getElementById("faculty").value;

const academicYear =
document.getElementById("academicYear").value;

const yearSemester =
document.getElementById("yearSemester").value;

document.getElementById("deptTitle").innerHTML =
"Department of " + department;

document.getElementById("facultyTitle").innerHTML =
faculty;

document.getElementById("yearTitle").innerHTML =
academicYear + " | " + yearSemester;
}

function addSubject(){

const subject =
document.getElementById("subject").value;

const day =
document.getElementById("day").value;

const time =
document.getElementById("time").value;

const hall =
document.getElementById("hall").value;

const cell =
document.getElementById(
day + "-" + time.substring(0,2)
);

if(cell.innerHTML !== ""){

alert("Time Clash Detected!");

return;
}

cell.innerHTML =
`
<strong>${subject}</strong><br>
${hall}
`;
}

function deleteSubject(){

const subject =
document.getElementById("subject").value;

document.querySelectorAll("td").forEach(cell=>{

if(cell.innerHTML.includes(subject)){

cell.innerHTML="";

}

});

}

function printTimetable(){

window.print();

}

async function downloadPDF(){

const { jsPDF } = window.jspdf;

const timetable =
document.getElementById("timetableArea");

const canvas =
await html2canvas(timetable);

const imgData =
canvas.toDataURL("image/png");

const pdf =
new jsPDF("landscape");

pdf.addImage(
imgData,
"PNG",
10,
10,
270,
120
);

pdf.save("University-Timetable.pdf");

}