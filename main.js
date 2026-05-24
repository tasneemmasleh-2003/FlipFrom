let container = document.getElementById("container");
let SignUp=document.querySelector(".signup");
let Signin=document.querySelector(".signIn");

SignUp.addEventListener("click",()=>{
container.classList.add("right-panel-active");
})

Signin.addEventListener("click",()=>{
container.classList.remove("right-panel-active");
})
