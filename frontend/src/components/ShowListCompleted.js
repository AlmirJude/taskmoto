import React from "react";
import { format } from "date-fns";

const ShowListCompleted = ({ tasks, setTasks }) => {
    // Filter only completed tasks
    const completedTasks = tasks.filter((task) => task.status === "Completed");

    const handleDelete = async (taskId) => {
        try {
            const response = await fetch(`/api/tasks/${taskId}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
            });

            if (response.ok) {
                setTasks((prevTasks) => prevTasks.filter((task) => task._id !== taskId));
            } else {
                console.error("Failed to delete task");
            }
        } catch (err) {
            console.error("Error deleting task:", err);
        }
    };

    // Task Item Component
    const TaskItem = ({ task }) => {
        const formattedCreatedAt = task.createdAt
            ? format(new Date(task.createdAt), "MMMM dd, yyyy")
            : "No Date";
        const formattedDueDate = task.dueDate
            ? format(new Date(task.dueDate), "MMMM dd, yyyy")
            : "No Due Date";
        const formattedDateCompleted = task.dateCompleted
            ? format(new Date(task.dateCompleted), "MMMM dd, yyyy")
            : "No Due Date";

        return (
            <div className="task-details">
                <h4>{task.title}</h4>
                <p>
                    {task.status === "Completed" && (
                        <span className="status-circle-completed"></span>
                    )}
                    {task.status}
                </p>
                <p>
                    <strong>Created At:</strong> {formattedCreatedAt}
                </p>
                <p>
                    <strong>Due Date:</strong> {formattedDueDate}
                </p>
                <p>
                    <strong>Date Completed:</strong> {formattedDateCompleted}
                </p>
                <button onClick={() => handleDelete(task._id)} className="delete-btn">
                    Delete
                </button>
            </div>
        );
    };



    return (
        <div>
            {completedTasks.map((task) => (
                <TaskItem key={task._id} task={task} />
            ))}
        </div>
    );
};

export default ShowListCompleted;
