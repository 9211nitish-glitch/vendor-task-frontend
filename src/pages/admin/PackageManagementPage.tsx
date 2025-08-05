import React, { useState, useEffect } from 'react';
import packageService, { PackageData } from '../../api/packageService';
import { motion } from 'framer-motion';

const PackageManagementPage: React.FC = () => {
    const [packages, setPackages] = useState<PackageData[]>([]);
    const [isPackageModalOpen, setIsPackageModalOpen] = useState(false);
    const [editingPackage, setEditingPackage] = useState<PackageData | null>(null);

    useEffect(() => { fetchPackages(); }, []);

    const fetchPackages = () => {
        packageService.getAllPackages().then(res => setPackages(res.data));
    };

    const handleSavePackage = async (packageData: PackageData) => {
        try {
            if (editingPackage) {
                await packageService.updatePackage(editingPackage.id!, packageData);
                alert('Package updated!');
            } else {
                await packageService.createPackage(packageData);
                alert('Package created!');
            }
            setIsPackageModalOpen(false);
            setEditingPackage(null);
            fetchPackages();
        } catch (error) { alert('Failed to save package.'); }
    };

    const handleDeletePackage = async (packageId: number) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await packageService.deletePackage(packageId);
            alert('Package deleted.');
            fetchPackages();
        } catch (error: any) { alert(error.response?.data?.message || 'Failed to delete package.'); }
    };

    return (
        <>
            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-semibold">Package Management</h2>
                    <button onClick={() => { setEditingPackage(null); setIsPackageModalOpen(true); }} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                        Add New Package
                    </button>
                </div>
                <div className="max-h-[75vh] overflow-y-auto">
                    <ul className="space-y-2">
                        {packages.map(pkg => (
                            <li key={pkg.id} className="p-3 border-b hover:bg-gray-50">
                                <p className="font-medium">{pkg.name} - ₹{pkg.price}</p>
                                <p className="text-xs text-gray-500">Tasks: {pkg.task_limit}, Validity: {pkg.validity_days} Days</p>
                                <div className="flex space-x-2 mt-1">
                                    <button onClick={() => { setEditingPackage(pkg); setIsPackageModalOpen(true); }} className="text-xs text-blue-600 hover:underline">Edit</button>
                                    <button onClick={() => handleDeletePackage(pkg.id!)} className="text-xs text-red-600 hover:underline">Delete</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            {isPackageModalOpen && <PackageModal onClose={() => setIsPackageModalOpen(false)} onSave={handleSavePackage} packageData={editingPackage} />}
        </>
    );
};

const PackageModal = ({ onClose, onSave, packageData }: { onClose: () => void; onSave: (data: PackageData) => void; packageData: PackageData | null }) => {
    const [data, setData] = useState<PackageData>(packageData || {
        name: '', price: 0, task_limit: 0, validity_days: 365,
        solo_earn: 0, dual_earn: 0, kit_box_level: '', ig_limit_min: '0', yt_limit_min: '0'
    });

    const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSave(data); };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg" initial={{scale: 0.9, opacity: 0}} animate={{scale: 1, opacity: 1}}>
                <h2 className="text-2xl font-bold mb-6">{packageData ? 'Edit Package' : 'Create New Package'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-4">
                    <input type="text" placeholder="Package Name" value={data.name} onChange={e => setData({...data, name: e.target.value})} className="w-full p-2 border rounded-lg" required />
                    <div className="grid grid-cols-2 gap-4">
                        <input type="number" placeholder="Price (₹)" value={data.price} onChange={e => setData({...data, price: parseFloat(e.target.value) || 0})} className="w-full p-2 border rounded-lg" required />
                        <input type="number" placeholder="Total Tasks" value={data.task_limit} onChange={e => setData({...data, task_limit: parseInt(e.target.value) || 0})} className="w-full p-2 border rounded-lg" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <input type="number" placeholder="SoloEarn (₹)" value={data.solo_earn} onChange={e => setData({...data, solo_earn: parseFloat(e.target.value) || 0})} className="w-full p-2 border rounded-lg" required />
                        <input type="number" placeholder="DualEarn (₹)" value={data.dual_earn} onChange={e => setData({...data, dual_earn: parseFloat(e.target.value) || 0})} className="w-full p-2 border rounded-lg" required />
                    </div>
                    <input type="text" placeholder="KitBox Level" value={data.kit_box_level || ''} onChange={e => setData({...data, kit_box_level: e.target.value})} className="w-full p-2 border rounded-lg" />
                    <div className="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="IG Limit Min" value={data.ig_limit_min} onChange={e => setData({...data, ig_limit_min: e.target.value})} className="w-full p-2 border rounded-lg" required />
                        <input type="text" placeholder="YT Limit Min" value={data.yt_limit_min} onChange={e => setData({...data, yt_limit_min: e.target.value})} className="w-full p-2 border rounded-lg" required />
                    </div>
                    <input type="number" placeholder="Validity (Days)" value={data.validity_days} onChange={e => setData({...data, validity_days: parseInt(e.target.value) || 365})} className="w-full p-2 border rounded-lg" required />
                    <div className="flex justify-end space-x-2 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-lg">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Save</button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default PackageManagementPage;