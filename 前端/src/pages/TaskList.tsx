import { useState, useEffect } from 'react';
import { Task, TaskStatus } from '../types/task';
import { useTask } from '../context/TaskContext';
import { TaskCard } from '../components/TaskCard';
import { TaskForm } from '../components/TaskForm';
import { TaskFilter } from '../components/TaskFilter';
import { Button } from '../components/ui/Button';
import { Loading } from '../components/ui/Loading';
import { Alert } from '../components/ui/Alert';
import { Plus, RefreshCw, ListTodo } from 'lucide-react';

export function TaskList() {
  const {
    state,
    createTask,
    updateTask,
    deleteTask,
    searchTasks,
    filterByStatus,
    clearFilters,
    setFilterKeyword,
    setFilterStatus,
  } = useTask();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // 防抖搜索
  const [searchTimeout, setSearchTimeout] = useState<number | null>(null);

  useEffect(() => {
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }
  }, [searchTimeout]);

  const handleSearch = (keyword: string) => {
    setFilterKeyword(keyword);
    
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    const timeout = setTimeout(() => {
      if (keyword.trim()) {
        searchTasks(keyword);
      } else {
        filterByStatus(state.filters.status);
      }
    }, 300);

    setSearchTimeout(timeout);
  };

  const handleStatusFilter = (status: TaskStatus | null) => {
    setFilterStatus(status);
    if (status) {
      filterByStatus(status);
    } else {
      searchTasks(state.filters.keyword);
    }
  };

  const handleClearFilters = () => {
    clearFilters();
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDeleteTask = async (id: number) => {
    if (window.confirm('确定要删除这个任务吗？此操作不可撤销。')) {
      try {
        await deleteTask(id);
        setAlert({ type: 'success', message: '任务删除成功' });
      } catch (error) {
        setAlert({ type: 'error', message: '删除任务失败' });
      }
    }
  };

  const handleStatusChange = async (id: number, status: TaskStatus) => {
    try {
      await updateTask(id, { status });
      setAlert({ type: 'success', message: '任务状态更新成功' });
    } catch (error) {
      setAlert({ type: 'error', message: '更新任务状态失败' });
    }
  };

  const handleFormSubmit = async (data: any) => {
    try {
      if (editingTask) {
        await updateTask(editingTask.id, data);
        setAlert({ type: 'success', message: '任务更新成功' });
      } else {
        await createTask(data);
        setAlert({ type: 'success', message: '任务创建成功' });
      }
    } catch (error) {
      throw error; // 让TaskForm组件处理错误显示
    }
  };

  const getFilteredTasks = () => {
    return state.tasks;
  };

  const getTaskStats = () => {
    const total = state.tasks.length;
    const pending = state.tasks.filter(task => task.status === 'PENDING').length;
    const inProgress = state.tasks.filter(task => task.status === 'IN_PROGRESS').length;
    const completed = state.tasks.filter(task => task.status === 'COMPLETED').length;

    return { total, pending, inProgress, completed };
  };

  const stats = getTaskStats();
  const filteredTasks = getFilteredTasks();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 页面头部 */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ListTodo className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900">任务管理系统</h1>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                icon={<RefreshCw className="w-4 h-4" />}
                onClick={() => window.location.reload()}
                disabled={state.loading}
              >
                刷新
              </Button>
              <Button
                variant="primary"
                icon={<Plus className="w-4 h-4" />}
                onClick={handleCreateTask}
              >
                创建任务
              </Button>
            </div>
          </div>
        </div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">总任务数</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="p-3 bg-gray-100 rounded-lg">
                <ListTodo className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">待处理</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">进行中</p>
                <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">已完成</p>
                <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <div className="w-6 h-6 bg-green-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* 筛选器 */}
        <TaskFilter
          keyword={state.filters.keyword}
          status={state.filters.status}
          onKeywordChange={handleSearch}
          onStatusChange={handleStatusFilter}
          onClearFilters={handleClearFilters}
        />

        {/* 提示信息 */}
        {alert && (
          <div className="mb-6">
            <Alert
              type={alert.type}
              message={alert.message}
              dismissible
              onDismiss={() => setAlert(null)}
            />
          </div>
        )}

        {/* 错误信息 */}
        {state.error && (
          <div className="mb-6">
            <Alert type="error" message={state.error} dismissible />
          </div>
        )}

        {/* 任务列表 */}
        <div className="space-y-4">
          {state.loading ? (
            <div className="bg-white rounded-lg border border-gray-200 p-12">
              <Loading size="lg" text="加载任务中..." />
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <ListTodo className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {state.filters.keyword || state.filters.status ? '没有找到匹配的任务' : '还没有任务'}
              </h3>
              <p className="text-gray-600 mb-4">
                {state.filters.keyword || state.filters.status
                  ? '尝试调整筛选条件或创建新任务'
                  : '创建你的第一个任务开始管理'}
              </p>
              {!state.filters.keyword && !state.filters.status && (
                <Button variant="primary" icon={<Plus className="w-4 h-4" />} onClick={handleCreateTask}>
                  创建任务
                </Button>
              )}
            </div>
          ) : (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
              />
            ))
          )}
        </div>
      </div>

      {/* 任务表单 */}
      <TaskForm
        task={editingTask}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
