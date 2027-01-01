let todoInput = document.getElementById("todoInput");
let todoForm = document.getElementById("todoForm");
let todoItemsContainer = document.getElementById("todoItemsContainer");
let searchInput = document.getElementById("searchInput");
let emptyMessage = document.getElementById("emptyMessage");
let clearButton = document.getElementById("clearButton");
let message = document.getElementById("message");

let priorities = [
  { id: "low", label: "Low", color: "#e7dfc9" },
  { id: "normal", label: "Normal", color: "#cfe0ff" },
  { id: "urgent", label: "🔥 Urgent!", color: "#ff4d00" }
];

let categories = [
  { id: "padhai", label: "📖 Study", color: "#cfe0ff" },
  { id: "kaam", label: "💼 Work", color: "#ffe08a" },
  { id: "ghar", label: "🏠 Home", color: "#ffd3e2" },
  { id: "personal", label: "✨ Personal", color: "#c9f0dc" }
];

let selectedPriority = "normal";
let selectedCategory = "padhai";
let selectedFilter = "all";

let todoList = JSON.parse(localStorage.getItem("todoList")) || [];

document.getElementById("todayDate").textContent =
  new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

function saveTodos() {
  localStorage.setItem("todoList", JSON.stringify(todoList));
}

function showMessage(text) {
  message.textContent = text;
  message.classList.remove("hidden");

  setTimeout(function () {
    message.classList.add("hidden");
  }, 2000);
}

function makeChoiceButtons(containerId, items, selectedId, onSelect) {
  let container = document.getElementById(containerId);
  container.innerHTML = "";

  items.forEach(function (item) {
    let button = document.createElement("button");
    button.type = "button";
    button.textContent = item.label;
    button.className = "choice-button";

    if (item.id === selectedId) {
      button.classList.add("selected");
      button.style.background = item.color;

      if (item.id === "urgent") {
        button.style.color = "white";
      }
    }

    button.onclick = function () {
      onSelect(item.id);
    };

    container.appendChild(button);
  });
}

function renderChoiceButtons() {
  makeChoiceButtons(
    "priorityButtons",
    priorities,
    selectedPriority,
    function (id) {
      selectedPriority = id;
      renderChoiceButtons();
    }
  );

  makeChoiceButtons(
    "categoryButtons",
    categories,
    selectedCategory,
    function (id) {
      selectedCategory = id;
      renderChoiceButtons();
    }
  );
}

function sortTodos() {
  let priorityOrder = {
    urgent: 0,
    normal: 1,
    low: 2
  };

  todoList.sort(function (a, b) {
    if (a.done !== b.done) {
      if (a.done) {
        return 1;
      } else {
        return -1;
      }
    }

    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }

    return b.id - a.id;
  });
}

function renderTodos() {
  sortTodos();
  todoItemsContainer.innerHTML = "";

  let searchText = searchInput.value.trim().toLowerCase();

  let visibleTodos = todoList.filter(function (todo) {
    if (selectedFilter === "left" && todo.done) {
      return false;
    }

    if (selectedFilter === "done" && !todo.done) {
      return false;
    }

    if (searchText && !todo.title.toLowerCase().includes(searchText)) {
      return false;
    }

    return true;
  });

  visibleTodos.forEach(function (todo) {
    let priority = priorities.find(function (item) {
      return item.id === todo.priority;
    });

    let category = categories.find(function (item) {
      return item.id === todo.category;
    });

    let item = document.createElement("div");
    item.className = "todo-item";

    if (todo.done) {
      item.classList.add("done");
    }

    let checkButton = document.createElement("button");
    checkButton.className = "check-button";
    checkButton.textContent = todo.done ? "✓" : "";

    checkButton.onclick = function () {
      todo.done = !todo.done;
      saveTodos();
      renderTodos();

      if (todo.done) {
        showMessage("One more finished. Nice!");
      } else {
        showMessage("Moved back to the list.");
      }
    };

    let content = document.createElement("div");
    content.className = "todo-content";

    let title = document.createElement("p");
    title.className = "todo-title";
    title.textContent = todo.title;

    let priorityBadge = document.createElement("span");
    priorityBadge.className = "badge";
    priorityBadge.textContent = priority.label;
    priorityBadge.style.background = priority.color;

    if (priority.id === "urgent") {
      priorityBadge.style.color = "white";
    }

    let categoryBadge = document.createElement("span");
    categoryBadge.className = "badge";
    categoryBadge.textContent = category.label;
    categoryBadge.style.background = category.color;

    content.appendChild(title);
    content.appendChild(priorityBadge);
    content.appendChild(categoryBadge);

    if (todo.done) {
      let doneBadge = document.createElement("span");
      doneBadge.className = "badge";
      doneBadge.textContent = "✓ Done";
      doneBadge.style.background = "#0a9d62";
      doneBadge.style.color = "white";
      content.appendChild(doneBadge);
    }

    let editButton = document.createElement("button");
    editButton.className = "icon-button edit-button";
    editButton.textContent = "✏️";

    editButton.onclick = function () {
      let newTitle = prompt("Edit task:", todo.title);

      if (newTitle === null) {
        return;
      }

      newTitle = newTitle.trim();

      if (newTitle === "") {
        alert("Task name cannot be empty.");
        return;
      }

      todo.title = newTitle;
      saveTodos();
      renderTodos();
      showMessage("Task updated.");
    };

    let deleteButton = document.createElement("button");
    deleteButton.className = "icon-button delete-button";
    deleteButton.textContent = "🗑";

    deleteButton.onclick = function () {
      todoList = todoList.filter(function (item) {
        return item.id !== todo.id;
      });

      saveTodos();
      renderTodos();
      showMessage("Task removed.");
    };

    item.appendChild(checkButton);
    item.appendChild(content);
    item.appendChild(editButton);
    item.appendChild(deleteButton);

    todoItemsContainer.appendChild(item);
  });

  let total = todoList.length;

  let done = todoList.filter(function (todo) {
    return todo.done;
  }).length;

  let left = total - done;

  let percent = 0;

  if (total > 0) {
    percent = Math.round((done / total) * 100);
  }

  document.getElementById("percentText").textContent = percent + "%";
  document.getElementById("leftCount").textContent = left;
  document.getElementById("allCount").textContent = total;
  document.getElementById("leftFilterCount").textContent = left;
  document.getElementById("doneCount").textContent = done;

  if (total === 0) {
    document.getElementById("finishedText").textContent =
      "your list is empty";
  } else {
    document.getElementById("finishedText").textContent =
      done + "/" + total + " finished · " + percent + "%";
  }

  if (visibleTodos.length === 0) {
    emptyMessage.classList.remove("hidden");

    if (total === 0) {
      emptyMessage.innerHTML =
        "Your list is empty.<br>Add your first task and get started.";
    } else if (searchText) {
      emptyMessage.textContent =
        'No task found for "' + searchInput.value + '".';
    } else {
      emptyMessage.textContent = "Nothing here right now.";
    }
  } else {
    emptyMessage.classList.add("hidden");
  }

  if (total > 0 && left === 0) {
    document.getElementById("allDoneMessage")
      .classList.remove("hidden");
  } else {
    document.getElementById("allDoneMessage")
      .classList.add("hidden");
  }

  if (done > 0) {
    clearButton.classList.remove("hidden");
    clearButton.textContent =
      "🗑 Clear finished tasks (" + done + ")";
  } else {
    clearButton.classList.add("hidden");
  }
}

todoForm.onsubmit = function (event) {
  event.preventDefault();

  let title = todoInput.value.trim();

  if (title === "") {
    todoInput.focus();
    return;
  }

  let newTodo = {
    id: Date.now(),
    title: title,
    priority: selectedPriority,
    category: selectedCategory,
    done: false
  };

  todoList.unshift(newTodo);

  todoInput.value = "";
  selectedFilter = "all";
  searchInput.value = "";

  document.querySelectorAll(".filter-button").forEach(function (button) {
    if (button.dataset.filter === "all") {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });

  saveTodos();
  renderTodos();
  showMessage("Added to your list.");
  todoInput.focus();
};

document.querySelectorAll(".filter-button").forEach(function (button) {
  button.onclick = function () {
    selectedFilter = button.dataset.filter;

    document.querySelectorAll(".filter-button").forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    renderTodos();
  };
});

searchInput.oninput = function () {
  renderTodos();
};

clearButton.onclick = function () {
  let sure = confirm("Finished tasks will be removed forever. Sure?");

  if (!sure) {
    return;
  }

  todoList = todoList.filter(function (todo) {
    return !todo.done;
  });

  saveTodos();
  renderTodos();
  showMessage("Finished tasks cleared.");
};

renderChoiceButtons();
renderTodos();