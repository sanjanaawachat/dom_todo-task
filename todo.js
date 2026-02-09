
const todocontainer = document.getElementById('todocontainer');
const todoform = document.getElementById('todoform');
const todoItemControl = document.getElementById('todoItem');
const addtodobtn = document.getElementById('addbtn');
const updatetodobtn = document.getElementById('updatebtn');
const removetodobtn = document.getElementById('removebtn');
const emptyMsg = document.getElementById('emptyMsg');
const todoList = document.getElementById('todoList');
let todoArr = [
    // {
    //     todoItem: 'CSS',
    //     todoId: uuid(),
    // },
    // {
    //     todoItem: 'JS AND ES6',
    //     todoId: uuid(),
    // }
];

function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'
        .replace(/[xy]/g, function (c) {
            const r = Math.random() * 16 | 0,
                v = c == 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });

}
function checkEmptyTodo() {
    if (todoArr.length === 0) {
        emptyMsg.style.display = 'block';

        // remove UL if exists
        const ul = document.querySelector('#todocontainer ul');
        if (ul) ul.remove();

    } else {
        emptyMsg.style.display = 'none';
    }
}


function createLists(arr) {
    // Remove old UL if exists
    const oldUl = document.querySelector('#todocontainer ul');
    if (oldUl) oldUl.remove();

    // If no todos, just show the empty message
    if (arr.length === 0) {
        checkEmptyTodo(); // makes emptyMsg visible
        return;
    }

    // Otherwise, hide empty message and create UL
    emptyMsg.style.display = 'none';
    let ul = document.createElement('ul');
    ul.id = 'todoList';
    ul.className = 'list-group';

    arr.forEach(ele => {
        let li = document.createElement('li');
        li.id = ele.todoId;
        li.className = 'list-group-item d-flex justify-content-between';
        li.innerHTML = `
            <strong>${ele.todoItem}</strong>
            <div>
         
                    <i onclick="onedit(this)" class="fa-solid fa-pen-to-square fa-2x text-success"></i>
       
               
                    <i onclick="onremovebtn(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
            
            </div>
        `;
        ul.appendChild(li);
    });

    todocontainer.appendChild(ul);
}


function ontodosubmit(eve) {
    eve.preventDefault();

    let todoobj = {
        todoItem: todoItemControl.value,
        todoId: uuid()
    };

    todoform.reset();

    // Add new todo to array
    todoArr.unshift(todoobj);

    // Show success alert
    swal({
        title: "Added!",
        text: `${todoobj.todoItem} added successfully`,
        icon: "success",
        timer: 1500,
        buttons: false
    });

    // Re-render the list (handles empty message automatically)
    createLists(todoArr);
}

function onedit(ele) {
    editid = ele.closest('li').id;
    // console.log(editid);
    let editobj = todoArr.find(t => t.todoId === editid)
    console.log(editobj);
    todoItemControl.value = editobj.todoItem;
    addtodobtn.classList.add('d-none');
    updatetodobtn.classList.remove('d-none');
}

function onupdatebtn() {
    let updatedtodoobj = {
        todoItem: todoItemControl.value,
        todoId: editid
    }

    // console.log(updatedtodoobj);
    let getindex = todoArr.findIndex(t => {
        return t.todoId === editid
    })
    todoArr[getindex] = updatedtodoobj;
    updatetodobtn.classList.add('d-none');
    addtodobtn.classList.remove('d-none');

    todoform.reset();

    let li = document.getElementById(editid).firstElementChild;
    li.innerHTML = updatedtodoobj.todoItem;
    swal({
        title: "update!",
        text: `${updatedtodoobj.todoItem} updated successfully`,
        icon: "success",
        timer: 1500,
        buttons: false
    });
}

function onremovebtn(ele) {
    let getconfirm = confirm('Are you sure you want to remove this todoitem')

    if (getconfirm) {
        let removeID = ele.closest('li').id;
        let getIndex = todoArr.findIndex(li => li.todoId === removeID);
        let todo = todoArr.splice(getIndex, 1);
        console.log(todo[0]);

        swal({
            title: "Removed!",
            text: `todoitem is removed successfully`,
            icon: "success",
            timer: 1500,
            buttons: false
        });

        ele.closest('li').remove();
        checkEmptyTodo();
        // 👈 REQUIRED
    }


}

todoform.addEventListener('submit', ontodosubmit);

updatetodobtn.addEventListener('click', onupdatebtn);
removetodobtn.addEventListener('click', onremovebtn);