const Task = require('../model/taskModel')
const mongoose = require('mongoose')

//get all task
const getTasks = async (req, res) => {
    const tasks = await Task.find({}).sort({ createdAt: -1 })

    res.status(200).json(tasks)
}


//get a single task
const getTask = async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'no Such task' })
    }

    const task = await Task.findById(id)

    if (!task) {
        return res.status(404).json({ error: 'No such kind of Task' })
    }

    res.status(200).json(task)
}




//create a new task
const createTask = async (req, res) => {
    const { title, status = 'Pending', dueDate } = req.body

    //add to db
    try {
        const task = await Task.create({ title, status, dueDate })
        res.status(200).json(task)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}


//delete a task
const deleteTask = async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'no Such task' })
    }

    const task = await Task.findOneAndDelete({ _id: id })

    if (!task) {
        return res.status(404).json({ error: 'No such kind of Task' })
    }

    res.status(200).json(task)

}



//update a task
const updateTask = async (req, res) => {
    const { id } = req.params

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ error: 'no Such task' })
    }

    const task = await Task.findOneAndUpdate({ _id: id }, {
        ...req.body
    })

    if (!task) {
        return res.status(404).json({ error: 'No such kind of Task' })
    }

    res.status(200).json(task)
}

module.exports = {
    createTask,
    getTasks,
    getTask,
    deleteTask,
    updateTask
}