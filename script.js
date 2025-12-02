//Obtener los elementos del HTML 
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');

//Función para agregar tareas
function addTask(){
    //Obtener el texto del input
    const taskText = taskInput.value;

    //Si está vacío, no se hace nada
    if(taskText === ''){
        return;
    }

    //Creamos el elemento de nuestra lista
    const li = document.createElement('li');
    li.className = 'task-item';

    //Crear el texto de la tarea
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = taskText;

    //Crear el botón de eliminar
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.onclick = function(){
        li.remove();
        checkIfEmpty();
    };

    //Agregar todo al li (elemento de la lista)
    //padre.appendChild(hijo);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    //Agregar el li a la lista
    taskList.appendChild(li);

    //Limpiar el input
    taskInput.value = '';

    //Ocultar mensaje de vacío
    emptyState.style.display = 'none';
}

//Función para revisar si nuestra lista está vacía
function checkIfEmpty(){
    if(taskList.children.length === 0){
        emptyState.style.display = 'block';
    }
}

//Cuando hagamos clic en el botón, se añade tarea
addBtn.onclick = addTask;

//Cuando se presione la tecla Enter, se añade una tarea
taskInput.addEventListener('keypress', function(event){
    if(event.key === 'Enter'){
        addTask();
    }
});
