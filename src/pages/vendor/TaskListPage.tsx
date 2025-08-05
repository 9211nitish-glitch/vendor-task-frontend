import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import taskService from '../../api/taskService';
import userService from '../../api/userService';

// --- Interface Definitions ---
interface Task {
  user_task_id: number;
  task_id: number;
  title: string;
  description: string;
  status: 'offered' | 'pending' | 'completed' | 'missed' | 'rejected' | 'approved' | 'skipped' | 'recorrection_pending';
  missed_reason?: string;
  admin_comments?: string;
}

interface PackageStatus {
  task_limit: number;
  tasks_used: number;
  // skip_limit is no longer part of the new package structure
  end_date: string;
}

const TaskListPage: React.FC = () => {
  const [allTasks, setAllTasks] = useState<Task[]>([]);
  const [packageStatus, setPackageStatus] = useState<PackageStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'available' | 'completed' | 'missed'>('available');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submittingTaskId, setSubmittingTaskId] = useState<number | null>(null);

  useEffect(() => {
    const loadData = async () => {
        setLoading(true);
        try {
            const [tasksRes, statusRes] = await Promise.all([
                taskService.getMyTasks(),
                userService.getPackageStatus().catch(() => ({ data: null }))
            ]);
            setAllTasks(tasksRes.data);
            setPackageStatus(statusRes.data);
        } catch (err) {
            console.error("Failed to load task data:", err);
        } finally {
            setLoading(false);
        }
    };
    loadData();
  }, []);
  
  // --- CORRECTED FILTER LOGIC ---
  const filteredTasks = useMemo(() => {
    if (activeTab === 'available') {
      return allTasks.filter(t => t.status === 'offered' || t.status === 'pending' || t.status === 'recorrection_pending');
    }
    if (activeTab === 'completed') {
      return allTasks.filter(t => t.status === 'completed' || t.status === 'approved');
    }
    if (activeTab === 'missed') {
      return allTasks.filter(t => t.status === 'missed' || t.status === 'skipped' || t.status === 'rejected');
    }
    return []; // This line ensures the function always returns an array
  }, [allTasks, activeTab]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) { setSelectedFile(e.target.files[0]); }
  };

  const handleSubmission = async (taskId: number) => {
    // ... (handleSubmission logic remains the same)
  };
  const handleSkip = async (taskId: number) => {
    // ... (handleSkip logic remains the same)
  };
  const handleAcceptTask = async (userTaskId: number) => {
    // ... (handleAcceptTask logic remains the same)
  };
  const handleDeclineTask = async (userTaskId: number) => {
    // ... (handleDeclineTask logic remains the same)
  };

  const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { y: 20, opacity: 0 }, show: { y: 0, opacity: 1 } };

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold text-white">My Tasks</h1>
        {packageStatus && (
          <div className="text-right text-sm bg-slate-700/50 border border-slate-600 p-3 rounded-lg">
            <p className="text-gray-300">Tasks Left: <strong className="text-white">{packageStatus.task_limit - packageStatus.tasks_used}</strong></p>
          </div>
        )}
      </div>

      <div className="mb-6 border-b border-slate-700">
        <nav className="flex space-x-2 sm:space-x-4">
          <button onClick={() => setActiveTab('available')} className={`py-2 px-3 sm:px-4 font-semibold text-sm rounded-t-lg ${activeTab === 'available' ? 'border-b-2 border-indigo-500 text-white' : 'text-gray-400 hover:text-white'}`}>
            Available
          </button>
          <button onClick={() => setActiveTab('completed')} className={`py-2 px-3 sm:px-4 font-semibold text-sm rounded-t-lg ${activeTab === 'completed' ? 'border-b-2 border-indigo-500 text-white' : 'text-gray-400 hover:text-white'}`}>
            Completed
          </button>
          <button onClick={() => setActiveTab('missed')} className={`py-2 px-3 sm:px-4 font-semibold text-sm rounded-t-lg ${activeTab === 'missed' ? 'border-b-2 border-indigo-500 text-white' : 'text-gray-400 hover:text-white'}`}>
            Missed/Skipped
          </button>
        </nav>
      </div>

      {loading ? <p>Loading...</p> :
        !packageStatus ? <p className="text-gray-400">Please purchase a package to view tasks.</p> :
        filteredTasks.length === 0 ? <p className="text-gray-400">No tasks in this category.</p> :
        <motion.div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" variants={containerVariants} initial="hidden" animate="show">
            {filteredTasks.map((task) => (
            <motion.div key={task.user_task_id} className="bg-slate-800 border border-slate-700 p-6 rounded-lg shadow-lg hover:border-indigo-500 transition-colors" variants={itemVariants}>
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-white pr-4">{task.title}</h3>
                    <span className={`flex-shrink-0 inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                        task.status === 'offered' ? 'bg-indigo-500/50 text-indigo-200' :
                        task.status === 'pending' || task.status === 'recorrection_pending' ? 'bg-yellow-500/50 text-yellow-200' : 
                        task.status === 'completed' ? 'bg-blue-500/50 text-blue-200' :
                        task.status === 'approved' ? 'bg-green-500/50 text-green-200' :
                        'bg-red-500/50 text-red-200'
                    }`}>
                        {task.status}
                    </span>
                </div>
                <p className="text-sm text-gray-400 mt-2">{task.description}</p>
            </motion.div>
            ))}
        </motion.div>
      }
    </>
  );
};

export default TaskListPage;