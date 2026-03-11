document.addEventListener("DOMContentLoaded", function(){

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

window.addTask = function(){

if(taskInput.value.trim() === "") return;

// cria item da lista
const li = document.createElement("li");

// texto da tarefa
const span = document.createElement("span");
span.textContent = taskInput.value;

// botão limpar
const btn = document.createElement("button");
btn.textContent = "Limpar";
btn.classList.add("delete-btn");

// remover tarefa
btn.onclick = function(){
li.remove();
};

// adiciona elementos
li.appendChild(span);
li.appendChild(btn);

taskList.appendChild(li);

taskInput.value = "";

}

// adicionar com ENTER
taskInput.addEventListener("keydown", function(e){

if(e.key === "Enter"){
addTask();
}

});

});