import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { Task, TaskState, TaskStatus, CreateTaskRequest, UpdateTaskRequest } from '../types/task';
import { taskService } from '../services/taskService';

type TaskAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: number }
  | { type: 'SET_FILTER_STATUS'; payload: TaskStatus | null }
  | { type: 'SET_FILTER_KEYWORD'; payload: string }
  | { type: 'CLEAR_FILTERS' };

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
  filters: {
    status: null,
    keyword: '',
  },
};

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'SET_TASKS':
      return { ...state, tasks: action.payload, loading: false, error: null };
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload], loading: false };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id ? action.payload : task
        ),
        loading: false,
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        loading: false,
      };
    case 'SET_FILTER_STATUS':
      return { ...state, filters: { ...state.filters, status: action.payload } };
    case 'SET_FILTER_KEYWORD':
      return { ...state, filters: { ...state.filters, keyword: action.payload } };
    case 'CLEAR_FILTERS':
      return { ...state, filters: { status: null, keyword: '' } };
    default:
      return state;
  }
}

interface TaskContextType {
  state: TaskState;
  fetchTasks: () => Promise<void>;
  createTask: (taskData: CreateTaskRequest) => Promise<void>;
  updateTask: (id: number, taskData: UpdateTaskRequest) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
  searchTasks: (keyword: string) => Promise<void>;
  filterByStatus: (status: TaskStatus | null) => Promise<void>;
  clearFilters: () => void;
  setFilterStatus: (status: TaskStatus | null) => void;
  setFilterKeyword: (keyword: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  const fetchTasks = async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const tasks = await taskService.getAllTasks();
      dispatch({ type: 'SET_TASKS', payload: tasks });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as any).message || '获取任务失败' });
    }
  };

  const createTask = async (taskData: CreateTaskRequest) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const newTask = await taskService.createTask(taskData);
      dispatch({ type: 'ADD_TASK', payload: newTask });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as any).message || '创建任务失败' });
      throw error;
    }
  };

  const updateTask = async (id: number, taskData: UpdateTaskRequest) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const updatedTask = await taskService.updateTask(id, taskData);
      dispatch({ type: 'UPDATE_TASK', payload: updatedTask });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as any).message || '更新任务失败' });
      throw error;
    }
  };

  const deleteTask = async (id: number) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      await taskService.deleteTask(id);
      dispatch({ type: 'DELETE_TASK', payload: id });
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as any).message || '删除任务失败' });
      throw error;
    }
  };

  const searchTasks = async (keyword: string) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      if (keyword.trim()) {
        const tasks = await taskService.searchTasks(keyword);
        dispatch({ type: 'SET_TASKS', payload: tasks });
      } else {
        await fetchTasks();
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as any).message || '搜索任务失败' });
    }
  };

  const filterByStatus = async (status: TaskStatus | null) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      if (status) {
        const tasks = await taskService.getTasksByStatus(status);
        dispatch({ type: 'SET_TASKS', payload: tasks });
      } else {
        await fetchTasks();
      }
    } catch (error) {
      dispatch({ type: 'SET_ERROR', payload: (error as any).message || '筛选任务失败' });
    }
  };

  const clearFilters = () => {
    dispatch({ type: 'CLEAR_FILTERS' });
    fetchTasks();
  };

  const setFilterStatus = (status: TaskStatus | null) => {
    dispatch({ type: 'SET_FILTER_STATUS', payload: status });
  };

  const setFilterKeyword = (keyword: string) => {
    dispatch({ type: 'SET_FILTER_KEYWORD', payload: keyword });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const value: TaskContextType = {
    state,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    searchTasks,
    filterByStatus,
    clearFilters,
    setFilterStatus,
    setFilterKeyword,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTask() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
}
