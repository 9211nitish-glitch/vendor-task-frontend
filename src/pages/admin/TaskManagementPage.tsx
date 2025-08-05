import React, { useState, useEffect } from 'react';
import Select from 'react-select'; // We use this for the multi-select dropdown
import { motion } from 'framer-motion';
import taskService from '../../api/taskService';
import userService from '../../api/userService';

// --- Interface Definitions ---
interface Task { id: number; title: string; description: string; }
interface User { id: number; name: string; email: string; role?: string; }

// --- Main Component ---
const TaskManagementPage: React.FC = () => {
    const [masterTasks, setMasterTasks] = useState<Task[]>([]);
    const [eligibleVendors, setEligibleVendors] = useState<{ value: number; label: string }[]>([]);
    const [selectedVendors, setSelectedVendors] = useState<{ value: number; label: string }[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [tasksRes, vendorsRes] = await Promise.all([
                taskService.getAllTasks(),
                userService.getEligibleVendors()
            ]);
            setMasterTasks(tasksRes.data);
            const vendorOptions = vendorsRes.data.map((v: User) => ({ value: v.id, label: `${v.name} (${v.email})` }));
            setEligibleVendors(vendorOptions);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateAndAssignTask = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const selectedUserIds = selectedVendors.map(v => v.value).join(',');
        formData.append('userIds', selectedUserIds);
        
        try {
            await taskService.createTask(formData);
            alert('Task created and assigned successfully!');
            e.currentTarget.reset();
            setSelectedVendors([]);
            fetchData(); // Refresh the task list
        } catch (error) {
            alert('Failed to create task.');
            console.error(error);
        }
    };
    
    const handleDeleteTask = async (taskId: number) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await taskService.deleteTask(taskId);
            alert('Task deleted.');
            fetchData();
        } catch (error) {
            alert('Failed to delete task.');
        }
    };

    return (
        <div className="space-y-8">
            {/* New Create & Assign Form */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">Create & Assign New Task</h2>
                <form onSubmit={handleCreateAndAssignTask} className="space-y-4">
                    <input type="text" name="title" placeholder="Task Title" className="w-full p-2 border rounded-lg" required />
                    <textarea name="description" placeholder="Task Description" className="w-full p-2 border rounded-lg" rows={3} />
                    <div>
                        <label className="text-sm font-medium text-gray-700">Media File (Optional)</label>
                        <input type="file" name="taskMedia" className="block w-full text-sm mt-1"/>
                    </div>
                    <input type="text" name="external_link" placeholder="External Link (Optional)" className="w-full p-2 border rounded-lg" />
                    <input type="number" name="durationInMinutes" placeholder="Deadline in Minutes (e.g., 1440 for 24h)" className="w-full p-2 border rounded-lg" required/>
                    <div>
                        <label className="text-sm font-medium text-gray-700">Assign to Vendors (Select one or more)</label>
                        <Select
                            isMulti
                            options={eligibleVendors}
                            value={selectedVendors}
                            onChange={(selected) => setSelectedVendors(selected as any)}
                            className="mt-1"
                            classNamePrefix="select"
                            placeholder="Search and select vendors..."
                        />
                        <div className="flex space-x-2 mt-2">
                            <button 
                                type="button"
                                onClick={() => setSelectedVendors(eligibleVendors)}
                                className="text-xs bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                            >
                                Select All
                            </button>
                            <button 
                                type="button"
                                onClick={() => setSelectedVendors([])}
                                className="text-xs bg-gray-200 px-2 py-1 rounded hover:bg-gray-300"
                            >
                                Clear All
                            </button>
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Create & Assign</button>
                </form>
            </div>
            
            {/* Display list of all created tasks */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <h2 className="text-2xl font-semibold mb-4">All Created Tasks</h2>
                <div className="max-h-[60vh] overflow-y-auto">
                    {loading ? <p>Loading tasks...</p> :
                        <ul className="space-y-2">
                            {masterTasks.map(task => (
                                <li key={task.id} className="p-3 border-b hover:bg-gray-50 flex justify-between items-center">
                                    <div>
                                        <p className="font-medium">{task.title}</p>
                                        <p className="text-sm text-gray-500">{task.description}</p>
                                    </div>
                                    <button onClick={() => handleDeleteTask(task.id)} className="text-xs text-red-600 hover:underline">Delete</button>
                                </li>
                            ))}
                        </ul>
                    }
                </div>
            </div>
        </div>
    );
};

export default TaskManagementPage;