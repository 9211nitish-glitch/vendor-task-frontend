import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import packageService, { PackageData } from '../../api/packageService';
import paymentService from '../../api/paymentService';
import userService from '../../api/userService';
import { Link } from 'react-router-dom';

interface PackageStatus {
  package_id: number;
}

const PackagesPage: React.FC = () => {
    const [availablePackages, setAvailablePackages] = useState<PackageData[]>([]);
    const [activePackage, setActivePackage] = useState<PackageStatus | null>(null);
    const [userProfile, setUserProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [packagesRes, statusRes, profileRes] = await Promise.all([
                    packageService.getAllPackages(),
                    userService.getPackageStatus().catch(() => ({ data: null })),
                    userService.getMyProfile()
                ]);
                setAvailablePackages(packagesRes.data);
                setActivePackage(statusRes.data);
                setUserProfile(profileRes.data);
            } catch (err) {
                console.error("Failed to load data", err);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);
    
    const handlePurchase = async (pkg: PackageData) => {
        try {
            const orderResponse = await paymentService.createOrder(pkg.id!);
            const order = orderResponse.data;
            const options = {
                key: process.env.REACT_APP_RAZORPAY_KEY_ID,
                amount: order.amount,
                currency: order.currency,
                name: "Vendor Task Platform",
                description: `Purchase of ${pkg.name}`,
                order_id: order.id,
                handler: async function (response: any) {
                    await paymentService.verifyPayment({
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature,
                    });
                    alert('Payment Successful! Your new package is active.');
                    window.location.reload();
                },
                theme: { color: "#3B82F6" },
            };
            const rzp = new (window as any).Razorpay(options);
            rzp.open();
        } catch (error: any) {
            alert(error.response?.data?.message || 'Failed to create payment order.');
        }
    };

    if (loading) {
        return <p className="text-center text-gray-300">Loading...</p>;
    }

    if (!userProfile || !userProfile.is_verified) {
        return (
            <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-lg shadow-md text-center">
                <p className="font-bold">Profile Incomplete</p>
                <p className="text-sm">You must complete your profile before you can purchase a package.</p>
                <Link to="/dashboard/profile">
                    <button className="mt-4 px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                        Complete Profile Now
                    </button>
                </Link>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-2 text-center">Content Creator Packages</h1>
            <p className="text-gray-400 text-center mb-10">Select a Plan According to What You Are</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {availablePackages.map((pkg, index) => {
                const isCurrentPlan = activePackage?.package_id === pkg.id;
                const isPopular = pkg.name.toLowerCase().includes('starter');

                return (
                    <motion.div
                      key={pkg.id}
                      className={`w-full bg-slate-800 rounded-xl shadow-lg flex flex-col p-6 transition-all duration-300 ${isCurrentPlan ? 'border-2 border-indigo-500' : 'border border-slate-700'}`}
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                    >
                      {isPopular && !isCurrentPlan && <div className="absolute top-0 right-6 -mt-3 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">POPULAR</div>}
                      <h3 className="text-xl font-bold text-center text-white h-12 flex items-center justify-center">{pkg.name}</h3>
                      
                      {/* --- CORRECTED PRICE STYLING --- */}
                      <p className="text-center text-white text-3xl sm:text-4xl font-extrabold my-4">
                        <span className="align-top text-xl sm:text-2xl">₹</span>
                        {pkg.price}
                      </p>
                      
                      <ul className="space-y-2 text-sm text-gray-300 flex-grow mb-6">
                        <li className="flex items-center"><CheckIcon /> Total Task: {pkg.task_limit}</li>
                        <li className="flex items-center"><CheckIcon /> No Daily Task Limit</li>
                        <li className="flex items-center"><CheckIcon /> SoloEarn: ₹{pkg.solo_earn}</li>
                        <li className="flex items-center"><CheckIcon /> DualEarn: ₹{pkg.dual_earn}</li>
                        <li className="flex items-center"><CheckIcon /> Premium Subscription</li>
                        <li className="flex items-center"><CheckIcon /> Onsite Video Visit</li>
                        <li className="flex items-center"><CheckIcon /> PentaRef Earning</li>
                        {pkg.kit_box_level && <li className="flex items-center"><CheckIcon /> KitBox: {pkg.kit_box_level}</li>}
                        <li className="flex items-center"><CheckIcon /> IGLimit Min: {pkg.ig_limit_min}</li>
                        <li className="flex items-center"><CheckIcon /> YTLimit Min: {pkg.yt_limit_min}</li>
                        <li className="flex items-center"><CheckIcon /> Validity: {pkg.validity_days} Days</li>
                      </ul>
                      <button
                        onClick={() => handlePurchase(pkg)}
                        disabled={isCurrentPlan}
                        className={`w-full mt-auto py-2 font-semibold rounded-lg transition text-sm ${
                            isCurrentPlan
                            ? 'bg-slate-600 text-gray-400 cursor-not-allowed'
                            : 'bg-indigo-600 text-white hover:bg-indigo-700'
                        }`}
                      >
                        {isCurrentPlan ? 'Current Plan' : 'Buy Now'}
                      </button>
                    </motion.div>
                );
              })}
            </div>
        </div>
    );
};

const CheckIcon = () => (
    <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
    </svg>
);

export default PackagesPage;