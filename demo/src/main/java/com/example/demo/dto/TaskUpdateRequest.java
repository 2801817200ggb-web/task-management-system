package com.example.demo.dto;

import com.example.demo.entity.Task;
import jakarta.validation.constraints.Size;

public class TaskUpdateRequest {
    
    @Size(max = 100, message = "标题长度不能超过100个字符")
    private String title;
    
    @Size(max = 500, message = "描述长度不能超过500个字符")
    private String description;
    
    private Task.TaskStatus status;
    
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public Task.TaskStatus getStatus() {
        return status;
    }
    
    public void setStatus(Task.TaskStatus status) {
        this.status = status;
    }
    
    public void updateTask(Task task) {
        if (this.title != null) {
            task.setTitle(this.title);
        }
        if (this.description != null) {
            task.setDescription(this.description);
        }
        if (this.status != null) {
            task.setStatus(this.status);
        }
    }
}
