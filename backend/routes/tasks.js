const express = require('express')
const router = express.Router();
const {
    createTask,
    getTasks,
    getTask,
    deleteTask,
    updateTask,
} = require('../controllers/taskController')


//get all tasks
router.get('/', getTasks)

//get single tasks
router.get('/:id', getTask)

//post a new task
router.post('/', createTask)

//delete a  task
router.delete('/:id', deleteTask)

//update a  task
router.patch('/:id', updateTask)


module.exports = router

