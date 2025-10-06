let input = document.querySelector("#input");
let add = document.querySelector("#btn");
let container = document.querySelector("#tasks");




add.addEventListener("click",()=>{
if(input.value ==""){
    alert("Type something to add!");
}else{
    let task = document.createElement("li");
task.classList.add("task");
container.appendChild(task);
    task.innerText = input.value;
    input.value ="";  
  let bin = document.createElement("i");
  bin.classList.add("fa-solid","fa-trash");
  task.appendChild(bin); 
  task.addEventListener("click",()=>{
task.classList.add("checked");
})     
bin.addEventListener("click",()=>{
    task.remove();

})   
}
});


