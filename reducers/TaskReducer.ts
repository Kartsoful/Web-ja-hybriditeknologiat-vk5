export interface Task {
  id: number;
  text: string;
  completed: number;
}

export interface TasksState {
  tasks: Task[];
}

export type TaskAction =
  | { type: "LOAD_TASKS"; payload: Task[] }
  | { type: "ADD_TASK"; payload: Task }
  | { type: "HANDLE_PRESS"; payload: Task[] }
  | { type: "DELETE_TASK"; payload: Task[] };

export const initialTasksState: TasksState = {
  tasks: [],
};

export function taskReducer(state: TasksState, action: TaskAction): TasksState {
  switch (action.type) {
    case "LOAD_TASKS":
      console.log("Loading tasks in reducer");
      return { ...state, tasks: action.payload };
    case "ADD_TASK":
      console.log("Adding task in reducer");
      return { ...state, tasks: [...state.tasks, action.payload] };
    case "HANDLE_PRESS":
      console.log("Toggling task completion in reducer");
      return { ...state, tasks: action.payload };
    case "DELETE_TASK":
      console.log("Deleting task in reducer");
      return { ...state, tasks: action.payload };
    default:
      return state;
  }
}
