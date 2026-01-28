# 任务管理系统后端API文档

## 项目概述

这是一个基于Spring Boot的任务管理系统后端API，提供完整的任务CRUD操作、状态管理和搜索功能。

### 技术栈
- **框架**: Spring Boot 4.0.2
- **数据库**: MySQL 8.0
- **ORM**: Spring Data JPA + Hibernate
- **验证**: Jakarta Validation
- **Java版本**: 17

### 服务器配置
- **端口**: 8080 (默认)
- **基础URL**: `http://localhost:8080`
- **API前缀**: `/api`

## 数据模型

### Task 实体

```json
{
  "id": 1,
  "title": "任务标题",
  "description": "任务描述",
  "status": "PENDING",
  "createdAt": "2026-01-28T11:00:00",
  "updatedAt": "2026-01-28T11:00:00"
}
```

### 字段说明

| 字段 | 类型 | 必填 | 约束 | 说明 |
|------|------|------|------|------|
| id | Long | 否 | 自增主键 | 任务唯一标识 |
| title | String | 是 | 最大100字符 | 任务标题 |
| description | String | 否 | 最大500字符 | 任务描述 |
| status | Enum | 否 | 枚举值 | 任务状态 |
| createdAt | LocalDateTime | 否 | 自动生成 | 创建时间 |
| updatedAt | LocalDateTime | 否 | 自动更新 | 更新时间 |

### 任务状态枚举

| 状态值 | 说明 |
|--------|------|
| PENDING | 待处理 |
| IN_PROGRESS | 进行中 |
| COMPLETED | 已完成 |

## API接口

### 1. 获取所有任务

**GET** `/api/tasks`

**响应示例**:
```json
[
  {
    "id": 1,
    "title": "完成项目文档",
    "description": "编写API文档",
    "status": "IN_PROGRESS",
    "createdAt": "2026-01-28T10:00:00",
    "updatedAt": "2026-01-28T11:00:00"
  }
]
```

**状态码**: 200 OK

---

### 2. 根据ID获取任务

**GET** `/api/tasks/{id}`

**路径参数**:
- `id` (Long): 任务ID

**响应示例**:
```json
{
  "id": 1,
  "title": "完成项目文档",
  "description": "编写API文档",
  "status": "IN_PROGRESS",
  "createdAt": "2026-01-28T10:00:00",
  "updatedAt": "2026-01-28T11:00:00"
}
```

**状态码**: 
- 200 OK - 成功
- 404 Not Found - 任务不存在

---

### 3. 创建任务

**POST** `/api/tasks`

**请求体**:
```json
{
  "title": "新任务标题",
  "description": "任务描述",
  "status": "PENDING"
}
```

**验证规则**:
- `title`: 必填，最大100字符
- `description`: 可选，最大500字符
- `status`: 可选，默认为PENDING

**响应示例**:
```json
{
  "id": 2,
  "title": "新任务标题",
  "description": "任务描述",
  "status": "PENDING",
  "createdAt": "2026-01-28T12:00:00",
  "updatedAt": "2026-01-28T12:00:00"
}
```

**状态码**: 
- 201 Created - 创建成功
- 400 Bad Request - 验证失败

---

### 4. 更新任务

**PUT** `/api/tasks/{id}`

**路径参数**:
- `id` (Long): 任务ID

**请求体**:
```json
{
  "title": "更新后的标题",
  "description": "更新后的描述",
  "status": "COMPLETED"
}
```

**验证规则**:
- `title`: 可选，最大100字符
- `description`: 可选，最大500字符
- `status`: 可选

**响应示例**:
```json
{
  "id": 1,
  "title": "更新后的标题",
  "description": "更新后的描述",
  "status": "COMPLETED",
  "createdAt": "2026-01-28T10:00:00",
  "updatedAt": "2026-01-28T13:00:00"
}
```

**状态码**: 
- 200 OK - 更新成功
- 404 Not Found - 任务不存在
- 400 Bad Request - 验证失败

---

### 5. 删除任务

**DELETE** `/api/tasks/{id}`

**路径参数**:
- `id` (Long): 任务ID

**响应**: 无内容

**状态码**: 
- 204 No Content - 删除成功
- 404 Not Found - 任务不存在

---

### 6. 根据状态获取任务

**GET** `/api/tasks/status/{status}`

**路径参数**:
- `status` (String): 任务状态 (PENDING, IN_PROGRESS, COMPLETED)

**响应示例**:
```json
[
  {
    "id": 1,
    "title": "进行中的任务",
    "description": "任务描述",
    "status": "IN_PROGRESS",
    "createdAt": "2026-01-28T10:00:00",
    "updatedAt": "2026-01-28T11:00:00"
  }
]
```

**状态码**: 200 OK

---

### 7. 搜索任务

**GET** `/api/tasks/search?keyword={keyword}`

**查询参数**:
- `keyword` (String): 搜索关键词，会在标题和描述中搜索

**响应示例**:
```json
[
  {
    "id": 1,
    "title": "包含关键词的任务",
    "description": "描述中也包含关键词",
    "status": "PENDING",
    "createdAt": "2026-01-28T10:00:00",
    "updatedAt": "2026-01-28T11:00:00"
  }
]
```

**状态码**: 200 OK

## 错误处理

### 错误响应格式

```json
{
  "timestamp": "2026-01-28T11:00:00",
  "status": 404,
  "error": "Resource Not Found",
  "message": "Task not found with id: 999"
}
```

### 常见错误类型

| 状态码 | 错误类型 | 说明 |
|--------|----------|------|
| 400 | Validation Error | 请求参数验证失败 |
| 404 | Resource Not Found | 资源不存在 |
| 500 | Internal Server Error | 服务器内部错误 |

### 验证错误示例

```json
{
  "timestamp": "2026-01-28T11:00:00",
  "status": 400,
  "error": "Validation Error",
  "errors": {
    "title": "标题不能为空",
    "description": "描述长度不能超过500个字符"
  }
}
```

## 前端集成指南

### 1. 基础配置

```javascript
const API_BASE_URL = 'http://localhost:8080/api';

// 请求头配置
const headers = {
  'Content-Type': 'application/json'
};
```

### 2. 示例代码

#### 获取所有任务
```javascript
async function getAllTasks() {
  try {
    const response = await fetch(`${API_BASE_URL}/tasks`);
    const tasks = await response.json();
    return tasks;
  } catch (error) {
    console.error('获取任务失败:', error);
  }
}
```

#### 创建任务
```javascript
async function createTask(taskData) {
  try {
    const response = await fetch(`${API_BASE_URL}/tasks`, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(taskData)
    });
    const newTask = await response.json();
    return newTask;
  } catch (error) {
    console.error('创建任务失败:', error);
  }
}
```

#### 更新任务
```javascript
async function updateTask(id, taskData) {
  try {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: headers,
      body: JSON.stringify(taskData)
    });
    const updatedTask = await response.json();
    return updatedTask;
  } catch (error) {
    console.error('更新任务失败:', error);
  }
}
```

#### 删除任务
```javascript
async function deleteTask(id) {
  try {
    await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'DELETE'
    });
    return true;
  } catch (error) {
    console.error('删除任务失败:', error);
    return false;
  }
}
```

### 3. 状态管理建议

在前端应用中，建议维护以下状态：

```javascript
const taskState = {
  tasks: [],           // 所有任务
  loading: false,       // 加载状态
  error: null,         // 错误信息
  filters: {
    status: null,      // 状态筛选
    keyword: ''        // 搜索关键词
  }
};
```

### 4. 错误处理建议

```javascript
function handleApiError(error) {
  if (error.status === 400) {
    // 处理验证错误
    console.error('验证错误:', error.errors);
  } else if (error.status === 404) {
    // 处理资源不存在
    console.error('资源不存在:', error.message);
  } else {
    // 处理其他错误
    console.error('服务器错误:', error.message);
  }
}
```

## 开发注意事项

1. **CORS配置**: 如果前端和后端不在同一域名，需要配置CORS
2. **时间格式**: 所有时间字段使用ISO 8601格式
3. **空值处理**: 可选字段在更新时可以传null或省略
4. **分页**: 当前版本未实现分页，大量数据时需要考虑
5. **认证**: 当前版本未实现用户认证，生产环境需要添加

## 测试数据

### 示例任务数据

```json
[
  {
    "id": 1,
    "title": "完成API文档",
    "description": "编写完整的API接口文档",
    "status": "COMPLETED",
    "createdAt": "2026-01-28T09:00:00",
    "updatedAt": "2026-01-28T11:30:00"
  },
  {
    "id": 2,
    "title": "前端界面开发",
    "description": "开发任务管理系统的前端界面",
    "status": "IN_PROGRESS",
    "createdAt": "2026-01-28T10:00:00",
    "updatedAt": "2026-01-28T12:00:00"
  },
  {
    "id": 3,
    "title": "数据库优化",
    "description": "优化数据库查询性能",
    "status": "PENDING",
    "createdAt": "2026-01-28T11:00:00",
    "updatedAt": "2026-01-28T11:00:00"
  }
]
```

## 联系信息

如有问题或需要技术支持，请联系后端开发团队。
