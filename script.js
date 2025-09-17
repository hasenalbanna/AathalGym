// Navigation
function showPage(id){
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

// Sounds
function playSound(name){
  let audio = new Audio(`sounds/${name}.mp3`);
  audio.play();
}

// Leaderboard
let students = [];
if(localStorage.getItem("students")) students = JSON.parse(localStorage.getItem("students"));
function updateLeaderboard(){
  let tbody = document.querySelector("#leaderboardTable tbody");
  tbody.innerHTML = "";
  students.sort((a,b)=>b.points-b.points);
  let topScore = students.length > 0 ? Math.max(...students.map(s=>s.points)) : 0;
  students.forEach(s=>{
    let tr = document.createElement("tr");
    tr.innerHTML = `<td>${s.name}</td><td>${s.points}</td>`;
    if(s.points === topScore && topScore > 0) tr.style.background = "linear-gradient(45deg, #ffd700, #ffcc00)";
    tbody.appendChild(tr);
  });
  localStorage.setItem("students", JSON.stringify(students));
}
updateLeaderboard();

// Join Gym
function joinGym(){
  let name = document.getElementById('studentName').value;
  if(!name){ alert("Enter your name!"); return; }
  students.push({name: name, points: 0});
  localStorage.setItem("students", JSON.stringify(students));
  document.getElementById('joinMsg').innerText = `🎉 Welcome ${name}!`;
  playSound('clap');
  updateLeaderboard();
}

// BMI Calculator
function calculateBMI(){
  let h = parseFloat(document.getElementById('height').value);
  let w = parseFloat(document.getElementById('weight').value);
  if(!h||!w){ alert("Enter valid values"); return; }
  let bmi = w/(h*h);
  let cat="";
  if(bmi<18.5) cat="Underweight 😅";
  else if(bmi<25) cat="Normal 😎";
  else if(bmi<30) cat="Overweight 😬";
  else cat="Obese 😱";
  document.getElementById('bmiResult').innerText = `BMI: ${bmi.toFixed(2)} → ${cat}`;
}

// Fun Tips
let tips = ["💪 Take the stairs!","🏃 Run 5 min!","🔥 Drink water before meals!","😂 Laugh more!"];
let currentTip = 0;
function nextTip(){
  currentTip = (currentTip+1)%tips.length;
  document.getElementById('funTip').innerText = tips[currentTip];
  playSound('tip');
}

// -------------------- HAND GRIP CHALLENGE --------------------
let timerInterval;
let score=0;
let challengeTime=180; // 3 minutes
let challengeRunning=false;
let currentPlayer="";

function startChallenge(){
  if(challengeRunning) return;
  currentPlayer = prompt("Enter your name for this challenge:");
  if(!currentPlayer) { alert("Enter a name!"); return; }
  score=0;
  challengeTime=180;
  document.getElementById('challengeScore').innerText = `Score: ${score}`;
  document.getElementById('startBtn').disabled=true;
  challengeRunning=true;
  timerInterval=setInterval(updateTimer,1000);
}

function updateTimer(){
  let min = Math.floor(challengeTime/60);
  let sec = challengeTime%60;
  document.getElementById('timer').innerText = `${min.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
  challengeTime--;
  if(challengeTime<0){
    clearInterval(timerInterval);
    challengeRunning=false;
    document.getElementById('startBtn').disabled=false;
    alert(`Time's up! Your score: ${score}`);
    addScoreToLeaderboard(currentPlayer, score);
    generateCertificate(currentPlayer);
  }
}

function increaseScore(){
  if(challengeRunning) score++;
  document.getElementById('challengeScore').innerText = `Score: ${score}`;
  playSound('cheer');
}

function addScoreToLeaderboard(name, value){
  let student = students.find(s=>s.name===name);
  if(student) student.points += value;
  else students.push({name:name, points:value});
  localStorage.setItem("students", JSON.stringify(students));
  updateLeaderboard();
}

// -------------------- CERTIFICATE GENERATOR --------------------
function generateCertificate(name){
  let canvas = document.getElementById("certificateCanvas");
  let ctx = canvas.getContext("2d");
  let img = new Image();
  img.src="images/certificate.png";
  img.onload = function(){
    ctx.drawImage(img,0,0,canvas.width,canvas.height);
    ctx.fillStyle="#ffd700";
    ctx.font="40px Arial";
    ctx.textAlign="center";
    ctx.fillText(name, canvas.width/2, canvas.height/2);
    let link = document.createElement('a');
    link.download=`AathalGym_Certificate_${name}.png`;
    link.href = canvas.toDataURL();
    link.click();
  }
}
