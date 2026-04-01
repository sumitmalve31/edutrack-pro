const BASE = "http://localhost:8091";

// SESSION CHECK
function checkAuth(){
  if(!localStorage.getItem("user")){
    window.location = "login.html";
  }
}

// LOGIN
function login(){
  fetch(BASE + "/user/login-user", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  })
  .then(res => {
    if(res.status === 401) throw "error";
    return res.json();
  })
  .then(data => {
    localStorage.setItem("user", JSON.stringify(data));
    window.location = "dashboard.html";
  })
  .catch(()=>alert("Invalid login"));
}

// LOGOUT
function logout(){
  localStorage.clear();
  window.location="login.html";
}

// STUDENTS
function loadStudents(){
  fetch(BASE + "/student/get-all-students")
  .then(res=>res.json())
  .then(data=>{
    let html="";
    data.forEach(s=>{
      html += `<tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.course}</td>
      </tr>`;
    });
    studentTable.innerHTML=html;
  });
}

function addStudent(){
  fetch(BASE + "/student/add-student",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      name:name.value,
      course:course.value
    })
  }).then(loadStudents);
}

// SUBJECT
function loadSubjects(){
  fetch(BASE + "/subject/get-all-subjects")
  .then(res=>res.json())
  .then(data=>{
    subjectList.innerHTML=data.map(s=>`<li>${s.name}</li>`).join("");
  });
}

function addSubject(){
  fetch(BASE + "/subject/add-subject",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      name:subName.value,
      code:code.value
    })
  }).then(loadSubjects);
}

// ATTENDANCE
function loadStudentsForAttendance(){
  fetch(BASE + "/student/get-all-students")
  .then(res=>res.json())
  .then(data=>{
    studentCheckbox.innerHTML=data.map(s=>
      `<input type="checkbox" value="${s.id}"> ${s.name}<br>`
    ).join("");
  });
}

function submitAttendance(){
  let user = JSON.parse(localStorage.getItem("user"));

  let checked=document.querySelectorAll("input[type=checkbox]:checked");
  let students=[];

  checked.forEach(c=>{
    students.push({id:parseInt(c.value)});
  });

  fetch(BASE + "/attendance/take-attendance",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      username:user.username,
      subjectId:parseInt(subjectId.value),
      date:date.value,
      time:"10:00",
      students:students
    })
  }).then(()=>alert("Attendance Saved"));
}