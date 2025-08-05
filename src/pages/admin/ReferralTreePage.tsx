import React, { useState, useEffect } from 'react';
import referralService from '../../api/referralService';
import UserNode from '../../components/admin/UserNode';

// --- Interface Definitions ---
interface User {
  id: number;
  name: string;
  email: string;
  is_blocked: boolean;
  referrer_id: number | null;
}

interface TreeUser extends User {
  children: TreeUser[];
}

// --- Main Component ---
const ReferralTreePage: React.FC = () => {
    const [referralTree, setReferralTree] = useState<TreeUser[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        referralService.getTree()
            .then(res => {
                const usersById = res.data.reduce((acc: any, user: any) => {
                    acc[user.id] = { ...user, children: [] };
                    return acc;
                }, {});
                
                const tree: TreeUser[] = [];
                Object.values(usersById).forEach((user: any) => {
                    if (user.referrer_id && usersById[user.referrer_id]) {
                        usersById[user.referrer_id].children.push(user);
                    } else {
                        tree.push(user);
                    }
                });
                setReferralTree(tree);
            })
            .catch(err => console.error("Failed to fetch referral tree", err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-semibold mb-4">Referral Tree</h2>
            <div className="max-h-[75vh] overflow-y-auto space-y-2">
                {loading ? <p>Loading tree...</p> :
                 referralTree.length === 0 ? <p className="text-gray-500">No referrals yet.</p> :
                 referralTree.map(rootNode => <UserNode key={rootNode.id} node={rootNode} />)
                }
            </div>
        </div>
    );
};

export default ReferralTreePage;