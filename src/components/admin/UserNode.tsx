import React from 'react';

// Define User type for the tree
interface TreeUser {
  id: number;
  name: string;
  email: string;
  referrer_id: number | null;
  children: TreeUser[];
}

interface UserNodeProps {
  node: TreeUser;
}

const UserNode: React.FC<UserNodeProps> = ({ node }) => {
  return (
    <div className="ml-6 border-l pl-4 my-2">
      <div className="p-2 bg-gray-50 rounded shadow-sm">
        <p className="font-semibold">{node.name}</p>
        <p className="text-sm text-gray-600">{node.email}</p>
      </div>
      {node.children && node.children.length > 0 && (
        <div>
          {node.children.map(child => (
            <UserNode key={child.id} node={child} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserNode;