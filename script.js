let startTime, interval;
const taskInput = document.getElementById("taskInput");
const timerDisplay = document.getElementById("timerDisplay");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const historyBtn = document.getElementById("historyBtn");
const historySection = document.getElementById("historySection");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const taskHistoryBody = document.querySelector("#taskHistory tbody");

startBtn.addEventListener("click", () => {
  if (!taskInput.value.trim()) {
    alert("Please enter a task name!");
    return;
  }

  startTime = new Date();
  interval = setInterval(updateTimer, 1000);

  startBtn.disabled = true;
  stopBtn.disabled = false;
});

stopBtn.addEventListener("click", () => {
  clearInterval(interval);
  stopBtn.disabled = true;
  startBtn.disabled = false;

  const endTime = new Date();
 const diffMs = endTime - startTime;
 const totalSeconds = Math.floor(diffMs / 1000);
 const days = Math.floor(totalSeconds / (24 * 3600));
 const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
 const minutes = Math.floor((totalSeconds % 3600) / 60);
 const seconds = totalSeconds % 60;

const duration = `${String(days).padStart(2, '0')}d : ${String(hours).padStart(2, '0')}h : ${String(minutes).padStart(2, '0')}m : ${String(seconds).padStart(2, '0')}s`;


  const taskData = {
    task: taskInput.value,
    duration,
    date: new Date().toLocaleString()
  };

  saveToHistory(taskData);
  renderHistory();
  taskInput.value = "";
  timerDisplay.textContent = "00d:00h:00m:00s";
});

historyBtn.addEventListener("click", () => {
  const isVisible = historySection.style.display === "block";
  historySection.style.display = isVisible ? "none" : "block";
  if (!isVisible) renderHistory();
});

clearHistoryBtn.addEventListener("click", () => {
  localStorage.removeItem("freelancerTasks");
  renderHistory();
});

function updateTimer() {
  const now = new Date();
  const diff = now - startTime;

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const formattedTime = `${String(days).padStart(2, '0')}d : ${String(hours).padStart(2, '0')}h : ${String(minutes).padStart(2, '0')}m : ${String(seconds).padStart(2, '0')}s`;
  timerDisplay.textContent = formattedTime;
}


function saveToHistory(data) {
  const history = JSON.parse(localStorage.getItem("freelancerTasks") || "[]");
  history.push(data);
  localStorage.setItem("freelancerTasks", JSON.stringify(history));
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("freelancerTasks") || "[]");
  taskHistoryBody.innerHTML = "";

  if (history.length === 0) {
    taskHistoryBody.innerHTML = "<tr><td colspan='4'>No history available</td></tr>";
    return;
  }

  history.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.task}</td>
      <td>${item.duration}</td>
      <td>${item.date}</td>
      <td><button onclick="deleteEntry(${index})">Delete</button></td>
    `;
    taskHistoryBody.appendChild(row);
  });
}

function deleteEntry(index) {
  const history = JSON.parse(localStorage.getItem("freelancerTasks") || "[]");
  history.splice(index, 1);
  localStorage.setItem("freelancerTasks", JSON.stringify(history));
  renderHistory();
}
