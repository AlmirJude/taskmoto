import { useEffect, useState } from "react";
import ShowListCompleted from "../components/ShowListCompleted"


const Done = () => {
    const [tasks, setTasks] = useState(null);

    useEffect(() => {
        const fetchTasks = async () => {
            const response = await fetch('/api/tasks');
            const json = await response.json();

            if (response.ok) {
                setTasks(json);
            }
        };

        fetchTasks();
    }, []);

    return (
        <div className="home-completed">
            <div className="tasks">
                {tasks && <ShowListCompleted tasks={tasks} setTasks={setTasks} />}
            </div>

        </div>
    );

}

export default Done;