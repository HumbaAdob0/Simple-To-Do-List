
console.log('Script loaded!');

const task_list = document.getElementById('task_list');
const new_task_input = document.getElementById('new_task_input');
const save = document.getElementById('save');
const clear = document.getElementById('clear')

console.log('Elements found:', task_list, new_task_input, save, clear);

save.addEventListener('click',function(){

    console.log('Save button clicked!');

    const new_task = new_task_input.value.trim();

    if(new_task.length > 0){

        const task = document.createElement('li');

        task.innerHTML = new_task+'<button>Delete</button>';

        task_list.appendChild(task);

        new_task_input.value = '';

        console.log('Task added successfully!');

    }
});

clear.addEventListener('click', function(){
    new_task_input.value = '';
    console.log('Input cleared!');
});


task_list.addEventListener('click', function(delete_event){
    if(delete_event.target.tagName === 'BUTTON'){
        delete_event.target.parentElement.remove();
        console.log('Task deleted!');
    }
});