let input = document.getElementById("inp");
let text = document.querySelector(".text");

function Add(){
    if(input.value == ""){
        alert("Please Enter a Task");
    }
    else{
        let newTask = document.createElement("ul");
        newTask.innerHTML = `${input.value} <i class="fa-solid fa-trash"></i>`;
        text.appendChild(newTask);
        input.value = "";

        newTask.querySelector("i").addEventListener("click" , remove);

        function remove(){
            newTask.remove();
        }
    }
}