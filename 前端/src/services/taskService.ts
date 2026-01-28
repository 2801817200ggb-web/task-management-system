import axios, { AxiosInstance, AxiosError } from 'axios';
import { Task, CreateTaskRequest, UpdateTaskRequest, ApiError } from '../types/task';

const API_BASE_URL = '/api';

class TaskService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });

    // 请求拦截器
    this.api.interceptors.request.use(
      (config) => {
        console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // 响应拦截器
    this.api.interceptors.response.use(
      (response) => {
        return response;
      },
      (error: AxiosError<ApiError>) => {
        const apiError = error.response?.data;
        if (apiError) {
          console.error('API Error:', apiError);
          return Promise.reject(apiError);
        }
        console.error('Network Error:', error.message);
        return Promise.reject({
          timestamp: new Date().toISOString(),
          status: 0,
          error: 'Network Error',
          message: '无法连接到服务器，请检查网络连接',
        });
      }
    );
  }

  async getAllTasks(): Promise<Task[]> {
    const response = await this.api.get<Task[]>('/tasks');
    return response.data;
  }

  async getTaskById(id: number): Promise<Task> {
    const response = await this.api.get<Task>(`/tasks/${id}`);
    return response.data;
  }

  async createTask(taskData: CreateTaskRequest): Promise<Task> {
    const response = await this.api.post<Task>('/tasks', taskData);
    return response.data;
  }

  async updateTask(id: number, taskData: UpdateTaskRequest): Promise<Task> {
    const response = await this.api.put<Task>(`/tasks/${id}`, taskData);
    return response.data;
  }

  async deleteTask(id: number): Promise<void> {
    await this.api.delete(`/tasks/${id}`);
  }

  async getTasksByStatus(status: string): Promise<Task[]> {
    const response = await this.api.get<Task[]>(`/tasks/status/${status}`);
    return response.data;
  }

  async searchTasks(keyword: string): Promise<Task[]> {
    const response = await this.api.get<Task[]>('/tasks/search', {
      params: { keyword },
    });
    return response.data;
  }
}

export const taskService = new TaskService();
