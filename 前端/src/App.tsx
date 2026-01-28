import { TaskProvider } from './context/TaskContext';
import { TaskList } from './pages/TaskList';

function App() {
  return (
    <TaskProvider>
      <TaskList />
    </TaskProvider>
  );
}

export default App;
