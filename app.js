let  inputBox = document.getElementById("input-box");
let  listContainer = document.getElementById("list-container");

function addTask() {
   if(inputBox.value === ''){
       alert("You must write something!");
   }
     else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.append(li);
        let span = document.createElement('span');
        span.innerHTML = "\u00d7";
        li.appendChild(span);
     }
     inputBox.value = '';
     saveData();
}

listContainer.addEventListener("click", function(e){
    if(e.target.tegName === "LI") {
        e.target.classList.toggle("checked");
    }
    else if (e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
    }
}, false);

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}


// firebase.database().ref("cart").push({
//     document.getElementById("aaaTark");
//     select.remove(select.selectedIndex)
// })