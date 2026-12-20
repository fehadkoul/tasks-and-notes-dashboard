if (localStorage.getItem("theme") === "dark"){
document.body.classList.add("dark");
}
            //  Start

const lightbtn = document.getElementById("light-btn");
const darkbtn = document.getElementById("dark-btn");
lightbtn?.addEventListener("click", () => {
document.body.classList.remove("dark");
localStorage.setItem("theme", "light");
});



darkbtn?.addEventListener("click", () => {
document.body.classList.add("dark");
localStorage.setItem("theme", "dark");
});

const taskInput = document.getElementById("task-input");
const addTaskbtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");


let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
function saveTasks() {
localStorage.setItem("tasks",JSON.stringify(tasks));
}
function renderTasks(){
taskList.innerHTML="";
tasks.forEach((task, index) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = task.text;
    li.prepend(span);
    if(task.done) li.classList.add("done");

    li.addEventListener("click",() =>{
        tasks[index].done = !tasks[index].done;
        saveTasks();
        renderTasks();
    });
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", (e) =>{
    e.stopPropagation();
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
    });
    li.appendChild(delBtn);
    taskList.appendChild(li);
});
}

addTaskbtn?.addEventListener("click", () =>
{const text = taskInput.value.trim();
if(!text) return;

    tasks.push({ text, done: false });
        saveTasks();
        renderTasks();
        taskInput.value = "";
    });
taskInput?.addEventListener("keydown",  (e) => {
if(e.key === "Enter") addTaskbtn.click();
});
renderTasks();

            // Samelogic was applied as tasks section here for
            //  remberance Notes section starts from here
            //        2.Notes Section



const noteInput = document.getElementById("note-input");
const addNotebtn = document.getElementById("add-note-btn");
const noteList = document.getElementById("note-list");

let notes = JSON.parse(localStorage.getItem("notes") || "[]");
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}
function renderNotes() {
    noteList.innerHTML = "";
    notes.forEach((note, index) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = note;
        li.prepend(span);

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            notes.splice(index, 1);
            saveNotes();
            renderNotes();
        });

        li.appendChild(delBtn);
        noteList.appendChild(li);
    });
}
addNotebtn?.addEventListener("click", () => {
    const text = noteInput.value.trim();
    if (!text) return;

    notes.push(text);
    saveNotes();
    renderNotes();
    noteInput.value = "";
});
noteInput?.addEventListener("keydown", (e) => {
if (e.key === "Enter") addNotebtn.click();
});
renderNotes();
 const wallpaperInput = document.getElementById("wallpaper-input");
 const wallpaperBtn = document.getElementById("wallpaper-btn");
 wallpaperBtn?.addEventListener("click", () => wallpaperInput?.click());

const savedWallpaper = localStorage.getItem("dashboardWallpaper");

function applyWallpaper(url) {
  document.body.style.backgroundImage = `url(${url})`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundAttachment = window.matchMedia("(min-width: 769px)").matches
  ? "fixed"
  : "scroll";
  document.body.classList.add("has-wallpaper");
}

if (savedWallpaper) applyWallpaper(savedWallpaper);
wallpaperInput.addEventListener("change", (event) => {
const file = event.target.files[0];
if (!file) return;

const reader = new FileReader();
reader.onload = () => {
applyWallpaper(reader.result);
try {
localStorage.setItem("dashboardWallpaper", reader.result);
} catch {}
};
reader.readAsDataURL(file);
});  

const removeWallpaperBtn = document.getElementById("remove-wallpaper-btn");

function removeWallpaper() {
document.body.style.backgroundImage = "";
document.body.style.backgroundAttachment = "";
document.body.classList.remove("has-wallpaper");
wallpaperInput.value = "";
try {
localStorage.removeItem("dashboardWallpaper");
} catch {}
}

removeWallpaperBtn?.addEventListener("click", removeWallpaper);
















