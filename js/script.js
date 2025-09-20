const todoInput = document.getElementById("todo");
const dateInput = document.getElementById("date");
const addBtn = document.getElementById("addBtn");
const filterBtn = document.getElementById("filterBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const todoList = document.getElementById("todoList");

function formatDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year.slice(-2)}`; 
}
addBtn.addEventListener("click", function () {
  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (task === "" || date === "") {
    alert("Isi dulu To Do dan Date!");
    return;
  }

  const row = document.createElement("tr");

  const taskCell = document.createElement("td");
  taskCell.textContent = task;
  taskCell.className = "px-4 py-2 border";

  const dateCell = document.createElement("td");
dateCell.textContent = formatDate(date); 
dateCell.className = "px-4 py-2 border";


  const statusCell = document.createElement("td");
  statusCell.textContent = "Pending";
  statusCell.className = "px-4 py-2 border text-yellow-600 font-medium";

  const actionCell = document.createElement("td");
  actionCell.className = "px-4 py-2 border";

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.className =
    "bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded-md mr-2";
  doneBtn.addEventListener("click", function () {
    statusCell.textContent = "Done";
    statusCell.className =
      "px-4 py-2 border text-green-600 font-bold line-through";
  });

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.className =
    "bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-md";
  delBtn.addEventListener("click", function () {
    row.remove();
    checkEmptyState();
  });

  actionCell.appendChild(doneBtn);
  actionCell.appendChild(delBtn);

  row.appendChild(taskCell);
  row.appendChild(dateCell);
  row.appendChild(statusCell);
  row.appendChild(actionCell);

  todoList.appendChild(row);

  todoInput.value = "";
  dateInput.value = "";
  checkEmptyState();
});


filterBtn.addEventListener("click", function () {
  const keyword = prompt("Masukkan kata kunci untuk filter:")?.toLowerCase();
  if (!keyword) return;

  const rows = todoList.getElementsByTagName("tr");
  for (let i = 0; i < rows.length; i++) {
    const taskText = rows[i].cells[0].textContent.toLowerCase();
    rows[i].style.display = taskText.includes(keyword) ? "" : "none";
     checkEmptyState();
  }
 
});

deleteAllBtn.addEventListener("click", function () {
  if (confirm("Yakin ingin menghapus semua To Do?")) {
    todoList.innerHTML = "";
    checkEmptyState();
  }
});

tailwind.config = {
      theme: {
        extend: {
          colors: {
            primary: '#6366f1',
            secondary: '#8b5cf6',
            accent: '#ec4899',
          }
        }
      }
    }

function checkEmptyState() {
  const todoList = document.getElementById("todoList");
  const emptyState = document.getElementById("emptyState");

  const taskRows = [...todoList.children].filter(
    row => row.id !== "emptyState"
  );

  if (taskRows.length > 0) {
    emptyState.style.display = "none"; 
  } else {
    emptyState.style.display = "table-row"; 
  }
}

