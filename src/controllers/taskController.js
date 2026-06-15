const store =
require("../utils/taskStore");

function getTasks(req,res){

    res.status(200).json(
        store.tasks
    );

}

function createTask(req,res){

    const { text } = req.body;

    const newTask = {

        id: Date.now(),

        text,

        completed:false

    };

    store.tasks.push(
        newTask
    );

    res.status(201).json(
        newTask
    );

}

function updateTask(req,res){

    const id =
    Number(req.params.id);

    const task =
    store.tasks.find(function(task){

        return task.id === id;

    });

    if(!task){

        return res.status(404).json({

            message:"Task not found"

        });

    }

    task.completed =
    req.body.completed;

    res.status(200).json(task);

}

function deleteTask(req,res){

    const id =
    Number(req.params.id);

    const index =
    store.tasks.findIndex(function(task){

        return task.id === id;

    });

    if(index === -1){

        return res.status(404).json({

            message:"Task not found"

        });

    }

    store.tasks.splice(
        index,
        1
    );

    res.status(200).json({

        message:"Task deleted"

    });

}

module.exports = {

    getTasks,

    createTask,

    updateTask,

    deleteTask

};