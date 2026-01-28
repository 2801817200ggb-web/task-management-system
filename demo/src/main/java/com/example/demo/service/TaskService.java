package com.example.demo.service;

import com.example.demo.entity.Task;
import java.util.List;
import java.util.Optional;

public interface TaskService {
    
    List<Task> getAllTasks();
    
    Optional<Task> getTaskById(Long id);
    
    Task createTask(Task task);
    
    Task updateTask(Long id, Task task);
    
    void deleteTask(Long id);
    
    List<Task> getTasksByStatus(Task.TaskStatus status);
    
    List<Task> searchTasks(String keyword);
}
