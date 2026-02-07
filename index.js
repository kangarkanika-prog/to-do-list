const form= document.querySelector("form");
const input = document.querySelector("input[type='text']");
const tasklist= document.querySelector("ul");
const submit = document.querySelector("button[type='button']");

submit.addEventListener("click", function(){
    const text=input.value;
    const li=document.createElement("li");
    li.innerText=text;
   
    const checkbox=document.createElement("input")
    checkbox.type="checkbox";
  
    checkbox.addEventListener("change",function(){
    li.classList.toggle("completed");
   });
  
   li.appendChild(checkbox);
    tasklist.appendChild(li);
    input.value="";
})
input.addEventListener("keydown",function(e){
    if(e.key==="Enter"){
        e.preventDefault();
        submit.click();
    }
   });
