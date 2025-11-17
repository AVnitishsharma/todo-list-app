let input = document.getElementById("input");
let add = document.getElementById("add");
let list = document.getElementById("list");

add.addEventListener("click", addTask);
input.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

function addTask() {
  if (input.value === "") {
    alert("Please enter a task");
    return;
  }
  else {
    let li = document.createElement("li");
    li.innerHTML =`<span class="check"><i class="bx bx-circle"></i></span> ${input.value} <span class="delete"><i class="bx bx-trash"></i></span>` ;
    list.prepend(li);
    input.value = "";

    // delete btn ----------------------------
    li.querySelector(".delete").addEventListener("click", remove);
    function remove () {
      list.removeChild(li);
    }

    // check btn ----------------------------
    li.querySelector(".check").addEventListener("click", replace);
    function replace() {
      const icon = li.querySelector("i");

      // Check if task is already completed------------
      if (icon.classList.contains("bx-circle")) {
        icon.classList.replace("bx-circle", "bx-check-circle");
        li.style.textDecoration = "line-through";
        li.style.opacity = "0.6";
      // Uncheck if task is not completed------------
      } else {
        icon.classList.replace("bx-check-circle", "bx-circle");
        li.style.textDecoration = "none";
        li.style.opacity = "1";
      }
    }
  }
};




