import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import taskService from '../../api/taskService';

interface Submission {
  id: number;
  vendorName: string;
  title: string;
  status: 'completed' | 'rejected' | 'approved' | 'recorrection_pending';
  submission_media_url: string;
}

const SubmissionReviewPage: React.FC = () => {
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loading, setLoading] = useState(true);
    const [recorrectionComment, setRecorrectionComment] = useState('');

    useEffect(() => {
        fetchSubmissions();
    }, []);

    const fetchSubmissions = () => {
        setLoading(true);
        taskService.getAllSubmissions()
            .then(res => setSubmissions(res.data))
            .catch(err => console.error("Failed to fetch submissions", err))
            .finally(() => setLoading(false));
    };

    const handleReview = async (userTaskId: number, status: 'approved' | 'rejected' | 'recorrection_pending', comments?: string) => {
        try {
            await taskService.reviewSubmission(userTaskId, status, comments);
            alert(`Submission status updated!`);
            fetchSubmissions(); // Refresh the list
        } catch (error) {
            alert('Failed to update submission status.');
        }
    };

    const handleRequestRecorrection = (userTaskId: number) => {
        if (!recorrectionComment) {
            alert('Please provide comments for the user.');
            return;
        }
        handleReview(userTaskId, 'recorrection_pending', recorrectionComment);
        setRecorrectionComment('');
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Review Submissions</h2>
            <div className="max-h-[75vh] overflow-y-auto">
                {loading ? <p>Loading submissions...</p> :
                 submissions.length === 0 ? <p className="text-gray-500">No submissions to review.</p> :
                 <div className="space-y-4">
                    {submissions.map((sub) => (
                        <motion.div 
                            key={sub.id} 
                            className="p-4 border rounded-lg hover:bg-gray-50 transition"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                                <div>
                                    <p className="font-bold">{sub.title}</p>
                                    <p className="text-sm text-gray-600">Submitted by: {sub.vendorName}</p>
                                </div>
                                <span className="text-sm font-semibold mt-2 sm:mt-0 capitalize">{sub.status}</span>
                            </div>
                            <div className="mt-3">
                                {sub.submission_media_url && (
                                    <a 
                                        href={`http://api.starsflock.in/${sub.submission_media_url.replace(/\\/g, '/')}`} 
                                        target="_blank" rel="noopener noreferrer" 
                                        className="text-blue-500 hover:underline text-sm font-semibold"
                                    >
                                        View Submission
                                    </a>
                                )}
                            </div>
                            {sub.status === 'completed' && (
                                <div className="mt-4 pt-4 border-t space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <button onClick={() => handleReview(sub.id, 'approved')} className="px-4 py-2 bg-green-500 text-white text-xs rounded-md hover:bg-green-600 transition">Approve</button>
                                        <button onClick={() => handleReview(sub.id, 'rejected')} className="px-4 py-2 bg-red-500 text-white text-xs rounded-md hover:bg-red-600 transition">Reject</button>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <input 
                                            type="text" 
                                            placeholder="Add comments for recorrection..." 
                                            onChange={(e) => setRecorrectionComment(e.target.value)}
                                            className="flex-grow p-2 border rounded-md text-xs"
                                        />
                                        <button onClick={() => handleRequestRecorrection(sub.id)} className="px-4 py-2 bg-yellow-500 text-white text-xs rounded-md hover:bg-yellow-600 transition">Request Recorrection</button>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
                }
            </div>
        </div>
    );
};

export default SubmissionReviewPage;