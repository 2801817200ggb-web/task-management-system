import { TaskStatus } from '../types/task';
import { Search, Filter, X } from 'lucide-react';

interface TaskFilterProps {
  keyword: string;
  status: TaskStatus | null;
  onKeywordChange: (keyword: string) => void;
  onStatusChange: (status: TaskStatus | null) => void;
  onClearFilters: () => void;
}

export function TaskFilter({
  keyword,
  status,
  onKeywordChange,
  onStatusChange,
  onClearFilters,
}: TaskFilterProps) {
  const hasActiveFilters = keyword.trim() || status;

  const handleKeywordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 搜索逻辑由父组件处理
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4">
        {/* 搜索框 */}
        <form onSubmit={handleKeywordSubmit} className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => onKeywordChange(e.target.value)}
              placeholder="搜索任务标题或描述..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-colors duration-150"
            />
          </div>
        </form>

        {/* 状态筛选 */}
        <div className="flex items-center space-x-2">
          <Filter className="text-gray-500 w-4 h-4" />
          <select
            value={status || ''}
            onChange={(e) => onStatusChange(e.target.value ? (e.target.value as TaskStatus) : null)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-colors duration-150 bg-white"
          >
            <option value="">所有状态</option>
            <option value="PENDING">待处理</option>
            <option value="IN_PROGRESS">进行中</option>
            <option value="COMPLETED">已完成</option>
          </select>
        </div>

        {/* 清除筛选 */}
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="px-3 py-2 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors duration-150 inline-flex items-center space-x-2"
          >
            <X className="w-4 h-4" />
            <span>清除筛选</span>
          </button>
        )}
      </div>

      {/* 活动筛选指示器 */}
      {hasActiveFilters && (
        <div className="mt-3 flex flex-wrap gap-2">
          {keyword.trim() && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              搜索: "{keyword}"
            </span>
          )}
          {status && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
              状态: {status === 'PENDING' ? '待处理' : status === 'IN_PROGRESS' ? '进行中' : '已完成'}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
