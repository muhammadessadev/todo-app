const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Controllers
const signup = require("./functions/signup");
const login = require("./functions/login");
const welcome = require("./functions/welcome");
const addTask = require("./functions/tasks/addTask");
const getCategories = require('./functions/categories/getCategories');
const getTask = require('./functions/tasks/getTask')
const addCategory = require('./functions/categories/addCategory');
app.post('/addCategory', addCategory);


app.get("/", welcome);
app.post("/signup", signup);
app.post("/login", login);
app.post("/tasks", addTask);
app.get('/getCategories', getCategories);
app.get('/tasks/:userId', getTask)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});