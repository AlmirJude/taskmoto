import { TaskContext } from "../context/TaskContext";
import { useContext } from "react";

export const useTaskContext = () => {
    const context = useContext(TaskContext)

    if (!context) {
        throw Error('useTask context muis be used in side an taskcontextprovider')
    }

    return context
}