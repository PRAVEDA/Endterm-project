# Smart Task Planner

## Project Title & Description
**Smart Task Planner** is a web-based task management application built using HTML, CSS, and JavaScript.  
It allows users to add tasks with priorities and deadlines, track completion progress, and visually celebrate when all tasks are completed. Tasks are stored using browser LocalStorage so they persist even after refreshing the page.

---

## Problem Statement
Students and professionals often forget deadlines or lose track of priorities.  
This project solves the problem by providing:
- A simple interface to manage tasks
- Priority-based sorting
- Deadline awareness
- Visual progress tracking

---

## Features Implemented
- Add tasks with:
  - Task name  
  - Priority (High, Medium, Low)  
  - Deadline  
- Automatic sorting based on priority  
- Checkbox to mark tasks as completed  
- Delete tasks  
- Progress bar showing completion percentage  
- Celebration popup when all tasks are completed  
- LocalStorage support (data persistence)  
- Deadline status indicator (time left / overdue)  
- Blur background effect during celebration  

---

## DOM Concepts Used
- `getElementById()` for accessing elements  
- `createElement()` for dynamic task creation  
- `appendChild()` / `append()` to insert elements  
- `innerHTML` for updating task content  
- Event handling:
  - `onclick`
  - `onchange`
- Class manipulation using:
  - `classList.add()`
  - `classList.remove()`
- Style manipulation through JavaScript  
- LocalStorage:
  - `localStorage.setItem()`
  - `localStorage.getItem()`

---

## Steps to Run the Project
1. Download or clone the project files:
   - `index.html`
   - `style.css`
   - `script.js`
2. Keep all files in the same folder.
3. Open `index.html` in any modern web browser (Chrome, Edge, Firefox).
4. Start adding tasks and managing them.

No server or installation required.

---

## Known Limitations
- No user authentication (single-user only)
- Tasks cannot be edited after creation (only delete & re-add)
- No backend database (uses browser LocalStorage only)
- No drag-and-drop reordering
- UI is desktop-optimized (not fully responsive for small screens)

---

This project demonstrates practical usage of DOM manipulation, events, and browser storage in a real-world productivity application.
