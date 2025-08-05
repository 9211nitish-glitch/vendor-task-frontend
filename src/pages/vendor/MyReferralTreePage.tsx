import React, { useState, useEffect } from 'react';
import referralService from '../../api/referralService';
import UserNode from '../../components/admin/UserNode';

interface TreeUser {
  id: number;
  name: string;
  email: string;
  referrer_id: number | null;
  children: TreeUser[];
}

const MyReferralTreePage: React.FC = () => {
    const [myReferralTree, setMyReferralTree] = useState<TreeUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        referralService.getMyTree()
            .then(res => {
                setMyReferralTree(res.data);
            })
            .catch(err => console.error("Failed to fetch your referral tree", err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">My Referral Network</h1>
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="max-h-[75vh] overflow-y-auto space-y-2">
                    {loading ? <p>Loading your referrals...</p> :
                     myReferralTree.length === 0 ? <p className="text-gray-500">You haven't referred anyone yet.</p> :
                     myReferralTree.map(rootNode => <UserNode key={rootNode.id} node={rootNode} />)
                    }
                </div>
            </div>
        </div>
    );
};

export default MyReferralTreePage;