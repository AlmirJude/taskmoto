const express = require('express')
const taskRoutes = require('./routes/tasks')
const mongoose = require('mongoose')
const dbURI = "mongodb+srv://lacorteajl:admin@cluster0.91ach.mongodb.net/Test"

//connect to database
mongoose.connect(dbURI)
    .then(() => {

        //listen for request
        app.listen(4000, () => {
            console.log(`connected to DB; listening on port 4000!`);
        })

    })
    .catch((error) => {
        console.log(error)
    })


//express app
const app = express();


//middleware
app.use(express.json())
app.use((req, res, next) => {
    console.log(req.path, req.method)
    next();
})


//routes
app.use('/api/tasks', taskRoutes)


