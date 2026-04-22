import React from "react";
import { format } from "date-fns";
import { useTaskContext } from "../hooks/useTaskContext";

const ShowList = ({ tasks }) => {
    const { dispatch } = useTaskContext();

    // task delete
    const handleDelete = async (taskId) => {
        try {
            const response = await fetch(`/api/tasks/${taskId}`, {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
            });

            if (response.ok) {
                const deletedTask = await response.json();
                dispatch({ type: "DELETE_TASK", payload: deletedTask });
            } else {
                console.error("Failed to delete task");
            }
        } catch (err) {
            console.error("Error deleting task:", err);
        }
    };

    // status change
    const onStatusChange = async (taskId) => {
        try {
            const dateCompleted = new Date().toISOString(); // Store the current date as the completion date
            const response = await fetch(`/api/tasks/${taskId}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ status: "Completed", dateCompleted }),
            });

            if (response.ok) {
                const updatedTask = await response.json();
                dispatch({ type: "UPDATE_TASK", payload: updatedTask });
            } else {
                console.error("Failed to update task status.");
            }
        } catch (err) {
            console.error("Error updating task status:", err);
        }
    };

    // Filter pending tasks
    const pendingTasks = tasks.filter((task) => task.status !== "Completed");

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
            : "Not Completed Yet";

        return (
            <div className="task-details">
                <h4>{task.title}</h4>
                <p>
                    {task.status === "Pending" && <span className="status-circle"></span>}
                    {task.status}
                </p>
                <p>
                    <strong>Created At:</strong> {formattedCreatedAt}
                </p>
                <p>
                    <strong>Due Date:</strong> {formattedDueDate}
                </p>
                {task.status === "Completed" && (
                    <p>
                        <strong>Date Completed:</strong> {formattedDateCompleted}
                    </p>
                )}

                {/* Mark as Completed Button */}
                {task.status !== "Completed" && (
                    <button onClick={() => onStatusChange(task._id)} className="complete-btn">
                        Mark as Completed
                    </button>
                )}

                {/* Delete Button */}
                <button onClick={() => handleDelete(task._id)} className="delete-btn">
                    Delete
                </button>
            </div>
        );
    };

    return (
        <div>
            {pendingTasks.map((task) => (
                <TaskItem key={task._id} task={task} />
            ))}
        </div>
    );
};

export default ShowList;
