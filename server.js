// 1. IMPORT DEPENDENCIES
// We use 'express' to create the server easily.
const express = require('express');
const app = express();
const PORT = 3000;

// 2. MIDDLEWARE
// This line tells the server to accept JSON data sent in requests.
// Without this, the server wouldn't understand the data you send it.
app.use(express.json());

// 3. THE "DATABASE"
// For simplicity, we are using a simple array variable to store data.
// In a real app, this would be a database like MongoDB or PostgreSQL.
let todoList = [
    { id: 1,
     task: "Buy groceries", 
     completed: false },
    { id: 2, 
    task: "Learn Node.js", completed: false }
];

// Helper variable to generate unique IDs
let currentId = 3; 

// ==========================
// 4. API ROUTES (CRUD)
// ==========================

// --- GET: Read all items ---
// This acts like "Show me the list"
app.get('/todos', (req, res) => {
    // We respond with the current list and a 200 (OK) status
    res.status(200).json(todoList);
});

// --- GET: Read a single item by ID ---
// This acts like "Show me specific details for item #1"
app.get('/todos/:id', (req, res) => {
    // req.params.id gives us the ID from the URL
    const idToFind = parseInt(req.params.id);
    
    // Find the item in our array
    const item = todoList.find(todo => todo.id === idToFind);

    if (item) {
        res.status(200).json(item);
    } else {
        res.status(404).json({ message: "Item not found" });
    }
});

// --- POST: Create a new item ---
// This acts like "Add this new thing to the list"
app.post('/todos', (req, res) => {
    const newData = req.body; // The data sent by the user

    // Basic validation: ensure they sent a 'task'
    if (!newData.task) {
        return res.status(400).json({ message: "Task is required" });
    }

    // Create the new object
    const newItem = {
        id: currentId++, // Assign ID and increment counter
        task: newData.task,
        completed: false
    };

    // Add to our "database"
    todoList.push(newItem);

    // Respond with the created item and a 201 (Created) status
    res.status(201).json(newItem);
});

// --- PATCH: Update an item ---
// This acts like "Change the status of item #1 to completed"
app.patch('/todos/:id', (req, res) => {
    const idToUpdate = parseInt(req.params.id);
    const updates = req.body;

    // Find the item
    const item = todoList.find(todo => todo.id === idToUpdate);

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    // Update only the fields provided
    if (updates.task) item.task = updates.task;
    if (updates.completed !== undefined) item.completed = updates.completed;

    res.status(200).json({ message: "Updated successfully", item: item });
});

// --- DELETE: Remove an item ---
// This acts like "Throw item #1 in the trash"
app.delete('/todos/:id', (req, res) => {
    const idToDelete = parseInt(req.params.id);

    // We keep everything that does NOT match the ID
    const initialLength = todoList.length;
    todoList = todoList.filter(todo => todo.id !== idToDelete);

    if (todoList.length < initialLength) {
        res.status(200).json({ message: "Deleted successfully" });
    } else {
        res.status(404).json({ message: "Item not found" });
    }
});

// 5. START SERVER
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`- GET    http://localhost:${PORT}/todos`);
    console.log(`- POST   http://localhost:${PORT}/todos`);
    console.log(`- PATCH  http://localhost:${PORT}/todos/:id`);
    console.log(`- DELETE http://localhost:${PORT}/todos/:id`);
});