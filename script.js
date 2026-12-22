const todoForm =document.querySelector("#todo-form");
const todoInput =document.querySelector("#todo-input");
const todoList = document.querySelector("#todoList")
const editBtn = document.querySelector("#edit-btn")
const taskCount = document.querySelector("#task-count")
const completedCount = document.querySelector("#complete-count")
const cancelBtn = document.querySelector("#cancelEdit");



let isEdit = null;


let todos= JSON.parse(localStorage.getItem("todos")) || []

todoForm.addEventListener("submit",(e)=>{
  e.preventDefault();


  let todoValue = todoInput.value.trim();
   

  if(!todoValue){
    return;
  }

  if(isEdit){
    todos = todos.map((todo)=>{
      if(todo.id === Number(isEdit) ){
        return{
          ...todo,
          title: todoValue
        }
       
      } return todo;
    })
   editBtn.textContent = "Add";
   isEdit = null;

   localStorage.setItem("todos",JSON.stringify(todos))

  }
  else{
 let newTodo={
    id: Date.now(),
  title:todoValue,
  isCompleted: false,
  }

  todos.push(newTodo)
   localStorage.setItem("todos",JSON.stringify(todos))}

 
   renderTodo()
   todoInput.value =""
  // addTodo(newTodo)
})


function renderTodo(){
  todoList.innerHTML=""
 
todos.forEach(function (todo){
  const li = document.createElement("li")
  li.className = `flex gap-2 border border-slate-300 p-4 rounded-lg`
  li.dataset.id= todo.id
  li.innerHTML=` 
  
      <input type="checkbox" data-action="toggle" data-id="${todo.id}" ${todo.isCompleted===true ? 'checked' :"" } name="" id="">
      <p class="flex-1 ${todo.isCompleted ? "line-through text-red-800 " : "" }">${todo.title}</p>
      <div class="flex gap-2">
      <button data-action="edit" class="bg-yellow-200 px-3 rounded-lg  text-amber-600" data-id="${todo.id}">Edit</button>
      <button data-action="delete" class="bg-orange-200 px-3 rounded-lg text-red-800" data-id="${todo.id}">Delete</button></div>`

  todoList.append(li)

}) 
taskCount.textContent = `TASKS (${todos.length})`
completedCount.textContent =`COMPLETE (${todos.filter((todo)=> todo.isCompleted ).length })`

}
renderTodo()




todoList.addEventListener("click",(e)=>{

  let li = e.target.closest('li')
  let btn = e.target.closest('button');
  let action = e.target.dataset.action;
  let id = li?.dataset.id;
  let checkbox = e.target.closest('input[type="checkbox"]')// ye css selector hai

  
  if(action === "edit"){
    console.log("editing...");
    editTodo(id)

   
  }
  if(action === "delete"){
    console.log("deleting...");
    deleteTodo(e,id)

  }
  
  if(action === "toggle"){
    // let id = checkbox.dataset.id;
    console.log(action);
  //   if(checkbox){
    todos = todos.map((todo)=>{
      if(todo.id === Number(id)){
        
        return{
          ...todo,
          isCompleted : !todo.isCompleted
        }
      }

      return todo;
    }) 
    localStorage.setItem("todos",JSON.stringify(todos))
    console.log(todos);
  }
    
  
  renderTodo();


})






function deleteTodo(e,id){
  e.target.closest('li').remove()
  todos =todos.filter((todo)=>{
    if(todo.id != Number(id)){
      return todo
    }
  }
  
  )
  console.log(todos);
  localStorage.setItem("todos",JSON.stringify(todos))
}

function editTodo(id){
  isEdit=id;
   let currentTodos = todos.find((todo)=>{
      if(todo.id === Number(id)){
        console.log(todo);
        return todo;
      }

     
})

todoInput.value = currentTodos.title;
editBtn.innerText = "Update";
cancelBtn.classList.remove("hidden")
// editBtn.className= "bg-yellow-400 rounded-lg px-5";
console.log({ isEditId : isEdit, value: todoInput.value} );
     
    }


    cancelBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    isEdit = null;

    todoInput.value = "";

    cancelBtn.classList.add("hidden");
    editBtn.innerText = "Add";
    
});







