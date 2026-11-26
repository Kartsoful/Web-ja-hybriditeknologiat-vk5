import { useEffect, useReducer, useState } from "react";
import { taskReducer, initialTasksState } from "../reducers/TaskReducer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Task } from "../types/Task";

export type UseTaskResult = {
  taskListFromUseTask: Task[];
  addTodo: (text: string) => void;
  handlePress: (item: Task) => void;
  deleteTodo: (item: Task) => void;
};

export function useTask(): UseTaskResult {
  const [taskState, changeTaskState] = useReducer(
    taskReducer,
    initialTasksState,
  );

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const initList = async () => {
      const storedTasks = await AsyncStorage.getItem("tasks");

      if (storedTasks) {
        changeTaskState({
          type: "LOAD_TASKS",
          payload: JSON.parse(storedTasks),
        });
      }

      setIsLoaded(true);
    };
    initList();
  }, []);

  const addTodo = async (text: string) => {
    if (!text.trim() || !taskState.tasks || !isLoaded) return;

    const newTask: Task = {
      id:
        taskState.tasks.length > 0
          ? taskState.tasks[taskState.tasks.length - 1].id + 1
          : 1,
      text: text.trim(),
      completed: 0,
    };

    const updatedTaskList = [...taskState.tasks, newTask];
    await AsyncStorage.setItem("tasks", JSON.stringify(updatedTaskList));

    changeTaskState({ type: "ADD_TASK", payload: newTask });
  };

  //   console.log("Taskstate.tasks in useTask hook:", taskState.tasks);

  const handlePress = async (item: Task) => {
    if (!isLoaded) return;
    const status = item.completed === 0 ? 1 : 0;
    const updatedTaskList = taskState.tasks.map((task) => {
      if (task.id === item.id) {
        return { ...task, completed: status };
      }
      return task;
    });
    await AsyncStorage.setItem("tasks", JSON.stringify(updatedTaskList));
    // console.log("Toggled task: ", item);
    changeTaskState({ type: "HANDLE_PRESS", payload: updatedTaskList });
  };

  const deleteTodo = async (item: Task) => {
    if (!isLoaded) return;
    const updatedTaskList = taskState.tasks.filter(
      (task) => task.id !== item.id,
    );
    await AsyncStorage.setItem("tasks", JSON.stringify(updatedTaskList));
    changeTaskState({ type: "DELETE_TASK", payload: updatedTaskList });
  };

  return {
    taskListFromUseTask: taskState.tasks,
    addTodo,
    handlePress,
    deleteTodo,
  };
}

/*
  const addTodo = async () => {
    if (!input.trim() || !taskListInUseTask) return;

    // console.log("Adding new task with input:", input);

    const newTask: Task = {
      id: taskListInUseTask.length > 0 ? taskListInUseTask[taskListInUseTask.length - 1].id + 1 : 1,
      text: input.trim(),
      completed: 0,
    };

    // console.log("New task created:", newTask);

    const updatedTaskList = [...taskListInUseTask, newTask];
    setTaskList(updatedTaskList);
    await AsyncStorage.setItem("tasks", JSON.stringify(updatedTaskList));
    setInput("");
  };
  */

/*
  console.log(
    "useTask hook initialized. Current task list in useTask.ts:",
    taskListFromUseTask,
  );
    */
