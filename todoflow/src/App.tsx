import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { createStarterTasks, generateTaskId, getTodayString } from './constants';
import { useSettingsState, useTasksState } from './hooks/usePersistentState';
import { CalendarView } from './components/CalendarView';
import { HomeView } from './components/HomeView';
import {
  DesktopSidebar,
  FloatingAddButton,
  MobileBottomNav,
  MobileTopBar,
} from './components/Navigation';
import { SettingsView } from './components/SettingsView';
import { TaskSheet, type TaskFormPayload } from './components/TaskSheet';
import { TasksView } from './components/TasksView';
import type { TabId, Task, TaskFilterTab } from './types';

interface ToastState {
  message: string;
  undoTask?: Task;
  id: number;
}

export default function App() {
  const [tasks, setTasks] = useTasksState();
  const [settings, setSettings] = useSettingsState();

  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [tasksFilterTab, setTasksFilterTab] = useState<TaskFilterTab>('today');

  // Task modal state
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [sheetDefaultDate, setSheetDefaultDate] = useState<string>(getTodayString);

  // Subtle inline toast with optional undo
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string, undoTask?: Task) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, undoTask, id: Date.now() });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, undoTask ? 4200 : 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const today = getTodayString();

  const pendingTodayCount = useMemo(
    () => tasks.filter((t) => !t.completed && t.date <= today).length,
    [tasks, today]
  );

  const completedCount = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks]
  );

  const openAddSheet = useCallback((defaultDate?: string) => {
    setEditingTask(null);
    setSheetDefaultDate(defaultDate || getTodayString());
    setIsSheetOpen(true);
  }, []);

  const openEditSheet = useCallback((task: Task) => {
    setEditingTask(task);
    setSheetDefaultDate(task.date);
    setIsSheetOpen(true);
  }, []);

  const handleSaveTask = useCallback(
    (payload: TaskFormPayload, taskId?: string) => {
      if (taskId) {
        setTasks((prev) =>
          prev.map((task) =>
            task.id === taskId ? { ...task, ...payload } : task
          )
        );
        showToast('Task updated');
      } else {
        const newTask: Task = {
          id: generateTaskId(),
          ...payload,
          completed: false,
          createdAt: new Date().toISOString(),
        };
        setTasks((prev) => [newTask, ...prev]);
        showToast('Task added');
      }
    },
    [setTasks, showToast]
  );

  const handleToggleTask = useCallback(
    (id: string) => {
      setTasks((prev) =>
        prev.map((task) => {
          if (task.id !== id) return task;
          const nextCompleted = !task.completed;
          return {
            ...task,
            completed: nextCompleted,
            completedAt: nextCompleted ? new Date().toISOString() : undefined,
          };
        })
      );
    },
    [setTasks]
  );

  const handleDeleteTask = useCallback(
    (id: string) => {
      const target = tasks.find((t) => t.id === id);
      if (!target) return;
      setTasks((prev) => prev.filter((t) => t.id !== id));
      showToast('Task deleted', target);
    },
    [tasks, setTasks, showToast]
  );

  const handleUndoDelete = useCallback(() => {
    if (!toast?.undoTask) return;
    const restore = toast.undoTask;
    setTasks((prev) => {
      if (prev.some((t) => t.id === restore.id)) return prev;
      return [restore, ...prev];
    });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, [toast, setTasks]);

  const handleClearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.completed));
    showToast('Completed tasks cleared');
  }, [setTasks, showToast]);

  const handleResetSamples = useCallback(() => {
    setTasks(createStarterTasks());
    showToast('Starter tasks restored');
  }, [setTasks, showToast]);

  const handleToggleTheme = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, [setSettings]);

  const handleNavigateTasks = useCallback((filter: TaskFilterTab) => {
    setTasksFilterTab(filter);
    setActiveTab('tasks');
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#181E29] transition-colors duration-200 dark:bg-[#0F131A] dark:text-[#F1F5F9]">
      <div className="mx-auto flex min-h-screen max-w-[1440px]">
        {/* Desktop Sidebar Rail */}
        <DesktopSidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onQuickAdd={() => openAddSheet()}
          pendingTodayCount={pendingTodayCount}
          theme={settings.theme}
          onToggleTheme={handleToggleTheme}
        />

        {/* Main Content Column */}
        <div className="flex min-w-0 flex-1 flex-col">
          <MobileTopBar theme={settings.theme} onToggleTheme={handleToggleTheme} />

          <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-32 sm:px-6 lg:px-10 lg:pt-9 lg:pb-16">
            {activeTab === 'home' && (
              <HomeView
                tasks={tasks}
                settings={settings}
                onToggleTask={handleToggleTask}
                onEditTask={openEditSheet}
                onDeleteTask={handleDeleteTask}
                onAddTask={openAddSheet}
                onNavigateTasks={handleNavigateTasks}
              />
            )}

            {activeTab === 'tasks' && (
              <TasksView
                tasks={tasks}
                settings={settings}
                activeTab={tasksFilterTab}
                onTabChange={setTasksFilterTab}
                onToggleTask={handleToggleTask}
                onEditTask={openEditSheet}
                onDeleteTask={handleDeleteTask}
                onAddTask={openAddSheet}
              />
            )}

            {activeTab === 'calendar' && (
              <CalendarView
                tasks={tasks}
                settings={settings}
                onToggleTask={handleToggleTask}
                onEditTask={openEditSheet}
                onDeleteTask={handleDeleteTask}
                onAddTask={openAddSheet}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                settings={settings}
                completedCount={completedCount}
                onUpdateSettings={setSettings}
                onClearCompleted={handleClearCompleted}
                onResetSampleTasks={handleResetSamples}
              />
            )}
          </main>
        </div>
      </div>

      {/* Floating Quick Add Button */}
      <FloatingAddButton onClick={() => openAddSheet()} />

      {/* Mobile Fixed Bottom Navigation */}
      <MobileBottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Quick Add / Edit Task Sheet */}
      <TaskSheet
        isOpen={isSheetOpen}
        editingTask={editingTask}
        defaultDate={sheetDefaultDate}
        onClose={() => setIsSheetOpen(false)}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />

      {/* Feedback / Undo Toast */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed right-4 bottom-36 left-4 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl bg-[#181E29] px-4 py-3 text-[14px] text-white shadow-xl sm:right-auto sm:left-1/2 sm:w-auto sm:min-w-[240px] sm:-translate-x-1/2 lg:bottom-8 dark:border dark:border-[#2C3547] dark:bg-[#1E2534]"
        >
          <span>{toast.message}</span>
          {toast.undoTask && (
            <button
              type="button"
              onClick={handleUndoDelete}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1 text-[13px] font-medium text-white transition-colors hover:bg-white/25"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Undo</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
