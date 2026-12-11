let day = document.querySelector(".day");
let inp = document.querySelector("#inp");
let add_btn = document.querySelector("#btn");
let main_task = document.querySelector(".task-container");
let all = document.querySelector(".all");
let done_head = document.querySelector(".done_head");
let pending = document.querySelector(".tick-2");
let done = document.querySelector(".tick-3");
let All_task = document.querySelector(".tick-1")
let clear = document.querySelector(".tick-4");
let impoort = document.querySelector(".tick-5");
let errMessage = document.querySelector(".err-message");
let errMessage_2 = document.querySelector(".container-2");
let err_btn_cancel = document.querySelector(".err-btn-container-1");
let err_btn_ok = document.querySelector(".err-btn-container-2");
let err_btn_deleAll = document.querySelector(".err-btn-container-3");

let overlay = document.querySelector(".overlay");
let errMessage_3 = document.querySelector(".err-message-3");
let all_categary = document.querySelector(".c1-all");
let personal = document.querySelector(".personal");
let home = document.querySelector(".home");
let study = document.querySelector(".study");

let today = new Date;
day.innerText = today.toLocaleDateString("en-US", {
    weekday: "long"
})


add_btn.addEventListener("click", () => {
    gettask();
    updatetask();
});

window.addEventListener("load", () => {
    loadtask();
    updatetask();
});

function gettask() {
    let inp_val = inp.value;
    if (inp_val.trim() === "") {
        showError();
        return;
    }

    inp.value = "";
    createTask(inp_val, false);
}

function createTask(text, isDone) {
    let div = document.createElement("div");
    div.setAttribute("class", "iamTask");

    let input = document.createElement("input");
    input.setAttribute("type", "checkbox");
    input.setAttribute("class", "task");

    input.addEventListener("click", () => {
        updatetask();
    });

    let label = document.createElement("label");
    label.setAttribute("for", "task");

    input.addEventListener("change", () => {
        if (input.checked) {
            label.style.color = "gray";
            label.style.textDecoration = "line-through";
            label.style.textDecorationColor = "#6B6258";
            label.style.textDecorationThickness = "2px";
        } else {
            label.style.color = "";
            label.style.textDecoration = "none";
        }
    });

    let button = document.createElement("button");
    button.setAttribute("class", "delete");
    button.innerHTML = '<i class="fa-solid fa-trash"></i>';

    label.innerText = text;
    div.append(input, label, button);
    main_task.append(div);

    button.addEventListener("click", (e) => {
        e.target.closest(".iamTask").remove();
        updatetask();
    });

    input.checked = isDone;
    input.dispatchEvent(new Event("change"));
}


function updatetask() {
    let one = document.querySelectorAll(".iamTask").length;
    all.innerText = one;

    let doneTotal = document.querySelectorAll(".iamTask input:checked").length;
    done_head.innerText = doneTotal;
    savetask();
};

function all_btn() {
    document.querySelectorAll(".iamTask").forEach(element => {
        element.style.display = "";
    });

}

function getpending() {
    document.querySelectorAll(".iamTask").forEach(element => {
        let checkbox = element.querySelector("input");

        if (checkbox.checked) {
            element.style.display = "none";
        } else {
            element.style.display = "";

        }
    });

}

function done_btn() {
    document.querySelectorAll(".iamTask").forEach(element => {
        let checkbox = element.querySelector("input");

        if (!checkbox.checked) {
            element.style.display = "none";

        } else {
            element.style.display = "";

        }
    });
}

function delete_all() {
    document.querySelectorAll(".iamTask").forEach(element => {
        let checkbox = element.querySelector("input");

        if (checkbox.checked) {
            element.remove();

        } else {
            element.style.display = "";

        }

    });
}

All_task.addEventListener("click", () => {
    all_btn();
})


pending.addEventListener("click", () => {
    getpending();
})

done.addEventListener("click", () => {
    done_btn();
})

clear.addEventListener("click", () => {
    let length = document.querySelectorAll(".iamTask").length;

    if (length === 0) {
        showError_3();
    } else {
        showError_2();

    }

})


function showError() {
    errMessage.style.display = "flex";

    setTimeout(() => {
        errMessage.style.display = "none";

    }, 2000);
}

function showError_2() {
    errMessage_2.style.display = "flex";
    overlay.style.display = "block";

}

err_btn_ok.addEventListener("click", () => {
    delete_all();
    updatetask();
    errMessage_2.style.display = "none";
    overlay.style.display = "none";

})

err_btn_cancel.addEventListener("click", () => {
     errMessage_2.style.display = "none";
    overlay.style.display = "none";

})

function showError_3() {
    errMessage_3.style.display = "flex";

    setTimeout(() => {
        errMessage_3.style.display = "none";
    }, 2000);
}

let url = "https://jsonplaceholder.typicode.com/todos?_limit=5";

async function import_func() {
    try {
        let reponse = await fetch(url);
        if (!reponse.ok) {
            throw new Error("Couldn't import tasks. Try again.")
        }
        let data = await reponse.json();
        data.forEach(data => {
            createTask(data.title, data.completed)
        });
        updatetask();

    } catch (error) {
        console.log("Please check your internet", error);
    }
}

impoort.addEventListener("click", () => {
    import_func();
})

function deleteEverytig() {
    document.querySelectorAll(".iamTask").forEach(element => {
        element.remove();
    });
}

err_btn_deleAll.addEventListener("click", () => {
    deleteEverytig();
    updatetask();
    errMessage_2.style.display = "none";
    overlay.style.display = "none";

});

function savetask() {
    let list = [];
    document.querySelectorAll(".iamTask").forEach(element => {
        list.push({
            text: element.querySelector("label").innerText,
            done: element.querySelector("input").checked

        })
    });
    localStorage.setItem("tasks", JSON.stringify(list));

}

function loadtask() {
    let saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach(item => {
        createTask(item.text, item.done);
    });
}

