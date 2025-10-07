
        
let stackMain = document.querySelector(".stack");

        // Create parent container


let addBtn = document.querySelector(".addBtn");
let stack = document.querySelector(".cards");
let createBtn = document.querySelector(".create-btn");
let closeBtn = document.querySelector(".close-btn");

 let upBtn = document.querySelector(".upBtn");
 let downBtn = document.querySelector(".downBtn");

const form = document.querySelector("form");

const imageUrlInput = form.querySelector(
  "input[placeholder='https://example.com/photo.jpg']"
);

const fullNameInput = form.querySelector(
  "input[placeholder='Enter full name']"
);

const homeTownInput = form.querySelector(
  "input[placeholder='e.g., Sans Francisco']"
);

const purposeInput = form.querySelector(
  "input[placeholder='e.g., Quick appointment note']"
);

const categoryRadios = form.querySelectorAll("input[name='category']");

const createButton = form.querySelector(".create-btn");

let tasks ;

let saveToLocalStorage = (obj)=>{
    if(localStorage.getItem("tasks") === null){
        let oldTasks = [];
        oldTasks.push(obj);
        localStorage.setItem("tasks", JSON.stringify(oldTasks));
    }
    else{
        let oldTasks = localStorage.getItem("tasks");
      oldTasks =  JSON.parse(oldTasks);
      oldTasks.push(obj);
       localStorage.setItem("tasks", JSON.stringify(oldTasks));
    }

}


addBtn.addEventListener("click", ()=>{
    form.style.display = "initial";
    

});
closeBtn.addEventListener("click", ()=>{
    form.style.display = "none";
    

});

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    
    const imageUrl = imageUrlInput.value.trim();
    const fullName = fullNameInput.value.trim();
    const homeTown = homeTownInput.value.trim();
    const purpose = purposeInput.value.trim();

   let selected =false;
   categoryRadios.forEach(cat=>{
    if(cat.checked){
    selected = cat.value;
     }
   });


    if(imageUrl === ""){
        alert("please enter image URL");
        return;
    }
    if(fullName === ""){
        alert("please enter name");
        return;
    }
    if(homeTown === ""){
        alert("please enter hometown");
        return;
    }
    if(purpose === ""){
        alert("please enter purpose");
        return;
    }
    if(!selected){
        alert("please select category");
        return;
    }
    saveToLocalStorage({
        imageUrl,
        fullName,
        homeTown,
        purpose,
        selected,
        
    });
    form.reset();
     form.style.display = "none";
    showCards();
});

 let showCards=(()=>{
    let allTasks = JSON.parse(localStorage.getItem("tasks"));
    allTasks.forEach((task)=>{

// 1. Card container
let card = document.createElement("div");
card.classList.add("card");

// 2. Avatar
let avatar= document.createElement("img");

  avatar.setAttribute("src", task.imageUrl); 
    
    avatar.classList.add("avatar");
    


// 3. Name
let name = document.createElement("div");
name.classList.add("name");
name.textContent = task.fullName;

// 4. Info row 1
let info1 = document.createElement("div");
info1.classList.add("info");

let span1a = document.createElement("span");
span1a.textContent = "Home town";

let span1b = document.createElement("span");
span1b.textContent = task.homeTown;

info1.append(span1a, span1b);

// 5. Info row 2
let info2 = document.createElement("div");
info2.classList.add("info");

let span2a = document.createElement("span");
span2a.textContent = "Purpose";

let span2b = document.createElement("span");
span2b.textContent = task.purpose;

info2.append(span2a, span2b);



// 6. Buttons
let buttons = document.createElement("div");
buttons.classList.add("buttons");

let btnCall = document.createElement("button");
btnCall.classList.add("btn");
btnCall.textContent = "📞 Call";

let btnMsg = document.createElement("button");
btnMsg.classList.add("btn");
btnMsg.textContent = "Message";

buttons.append(btnCall, btnMsg);

// 7. Put everything together
card.append(avatar, name, info1, info2, buttons);

// 8. Finally, add the card to the document
stack.append(card);
 


    });
 });

 showCards();

 let updateStack = (()=>{
    const cards = document.querySelectorAll(".stack .card");
        for( let i = 0; i<=3; i++){
             
        cards.style.zIndex = 3 - i;
        cards.style.top = `${i * 10}px`;
        cards.style.opacity = `${1-i * 0.02}px`;
   
        }
   
 });

upBtn.addEventListener("click", ()=>{
    let lastChild = stack.lastElementChild;
    if(lastChild){
        stack.insertBefore(lastChild, stack.firstElementChild);
    }
    updateStack();
});
downBtn.addEventListener("click", ()=>{
    let firstChild = stack.firstElementChild;
    if(firstChild){
        stack.appendChild(firstChild);
    }
   
});


 updateStack();




showCards();