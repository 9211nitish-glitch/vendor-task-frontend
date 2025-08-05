import React, { useState, useEffect } from 'react';
import userService from '../../api/userService';
import referralService from '../../api/referralService';
import { motion } from 'framer-motion';
import UserNode from '../../components/admin/UserNode'; // Re-using the node component

// Define the types for the data on this page
interface TreeUser { id: number; name: string; email: string; referrer_id: number | null; children: TreeUser[]; }
interface UserProfile { referral_code: string; }

const ReferralPage: React.FC = () => {
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
    const [referralTree, setReferralTree] = useState<TreeUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                // Fetch both profile and tree data at the same time
                const [profileRes, treeRes] = await Promise.all([
                    userService.getMe(),
                    referralService.getMyTree()
                ]);
                setUserProfile(profileRes.data);
                setReferralTree(treeRes.data);
            } catch (err) {
                console.error("Failed to load referral data", err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const referralLink = userProfile ? `${window.location.origin}/login?ref=${userProfile.referral_code}` : '';

    const copyToClipboard = () => {
        if (referralLink) {
            navigator.clipboard.writeText(referralLink);
            alert('Referral link copied to clipboard!');
        }
    };

    if (loading) return <p className="text-white">Loading...</p>;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-3xl font-bold text-white mb-6">My Referrals</h1>
            <div className="space-y-8">
                {/* Referral Link Card */}
                <div className="bg-slate-800 border border-slate-700 p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold text-white mb-4">Your Unique Referral Link</h2>
                    <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
                        <input 
                            type="text" 
                            value={referralLink}
                            readOnly
                            className="w-full p-3 bg-slate-700 rounded-lg border border-slate-600 text-gray-300"
                        />
                        <button 
                            onClick={copyToClipboard}
                            className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition flex-shrink-0"
                        >
                            Copy Link
                        </button>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">Share this link with friends. When they sign up, they'll appear in your network below.</p>
                </div>

                {/* Referral Tree Card */}
                <div className="bg-slate-800 border border-slate-700 p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-semibold text-white mb-4">My Referral Network</h2>
                    <div className="max-h-[60vh] overflow-y-auto">
                        {referralTree.length === 0 ? (
                            <p className="text-gray-400">You haven't referred anyone yet.</p>
                        ) : (
                            referralTree.map(rootNode => <UserNode key={rootNode.id} node={rootNode} />)
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ReferralPage;