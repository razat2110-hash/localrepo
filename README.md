# Todo Application 
# HTML
<!DOCTYPE html> : This is an HTML file.
<html lang="en"> : Page language is English.
<head> : Hidden information. User will not see this part.
<meta charset="UTF-8"> : All English letters will work correctly.
<meta name="viewport"...> : Website will look good on mobile also.
<title>Todo Application</title> : Name on browser tab.
<link rel="stylesheet" href="style.css"> : Connect CSS file. Without this line, no design.
<body> : Visible part starts here. User will see this.
<div class="container"> : One big box. Everything is inside this box.
<h1>My Todo List</h1> : Big heading.
<p class="subtitle"> : Small line below heading.
<div class="input-box"> : Small box for input and button.
<input type="text" id="todoInput"> : Box where user types task. id is its unique name. JavaScript will find it by this name.
placeholder="Enter your task" : Light grey text inside box.
<button id="addTodoButton">Add</button> : Add button. Its unique name is addTodoButton.
<ul id="todoItemsContainer"></ul> : Empty list. JavaScript will put tasks inside this list.
<p id="emptyMessage"> : Message when list is empty.
<script src="script.js"></script> : Connect JavaScript file. Without this line, button will not work.