import React, { useState, useEffect } from 'react';
import userService from '../../api/userService';
import { motion } from 'framer-motion';
import Select from 'react-select';

const ProfilePage: React.FC = () => {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [referrerCode, setReferrerCode] = useState('');
    const [selectedCategories, setSelectedCategories] = useState<{ value: string; label: string }[]>([]);

    const creatorTypesOptions = ["Vlogger", "Gamer", "Fashion", "Tech", "Education", "Comedy", "Beauty", "Travel", "Food"].map(type => ({ value: type, label: type }));

    useEffect(() => {
        userService.getMe()
            .then(res => {
                setProfile(res.data);
                if (res.data.profile_picture_url) {
                    setPreview(`http://api.starsflock.in/${res.data.profile_picture_url.replace(/\\/g, '/')}`);
                }
                if (res.data.creator_type) {
                    setSelectedCategories(res.data.creator_type.map((c: string) => ({ value: c, label: c })));
                }
            })
            .finally(() => setLoading(false));
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setProfilePictureFile(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handlePictureUpload = async () => {
        if (!profilePictureFile) return alert('Please select a picture first.');
        const formData = new FormData();
        formData.append('profilePicture', profilePictureFile);
        try {
            await userService.updateProfilePicture(formData);
            alert('Profile picture updated!');
        } catch (error) {
            alert('Failed to upload picture.');
        }
    };

    const handleInfoUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        const profileData = {
            ...profile,
            referrerCode,
            creator_type: selectedCategories.map(c => c.value)
        };
        try {
            await userService.updateProfile(profileData);
            alert('Profile information saved!');
        } catch (error) {
            alert('Failed to save information.');
        }
    };

    if (loading) return <p className="text-white">Loading profile...</p>;
    if (!profile) return <p className="text-white">Could not load profile.</p>;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-3xl font-bold text-white mb-6">My Profile</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Picture Section */}
                <div className="lg:col-span-1">
                    <div className="bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-lg text-center">
                        <div className="w-32 h-32 rounded-full mx-auto bg-gray-700 border-4 border-gray-600 shadow-md mb-4 flex items-center justify-center">
                            {preview ? <img src={preview} alt="Profile Preview" className="w-full h-full object-cover rounded-full" /> : <span className="text-gray-400">No Photo</span>}
                        </div>
                        <input id="picture-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                        <label htmlFor="picture-upload" className="cursor-pointer text-sm text-blue-400 hover:underline">Choose a new photo</label>
                        <button onClick={handlePictureUpload} disabled={!profilePictureFile} className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-500">Save Photo</button>
                    </div>
                </div>

                {/* Profile Info Section */}
                <div className="lg:col-span-2">
                    <form onSubmit={handleInfoUpdate} className="bg-gray-800 border border-gray-700 p-6 rounded-xl shadow-lg space-y-4">
                        <h2 className="text-xl font-semibold mb-4 text-white">Profile Information</h2>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-300">Name</label>
                            <input type="text" value={profile.name || ''} onChange={e => setProfile({...profile, name: e.target.value})} className="w-full mt-1 p-2 bg-gray-700 rounded border border-gray-600 text-white" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-gray-300">Age</label>
                                <input type="number" value={profile.age || ''} onChange={e => setProfile({...profile, age: Number(e.target.value)})} className="w-full mt-1 p-2 bg-gray-700 rounded border border-gray-600 text-white" />
                            </div>
                            <div>
                                <label className="text-gray-300">Sex</label>
                                <select value={profile.sex || ''} onChange={e => setProfile({...profile, sex: e.target.value})} className="w-full mt-1 p-2 bg-gray-700 rounded border border-gray-600 text-white">
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-300">Content Categories</label>
                            <Select
                                isMulti
                                options={creatorTypesOptions}
                                value={selectedCategories}
                                onChange={(selected) => setSelectedCategories(selected as any)}
                                className="mt-1 text-black"
                                classNamePrefix="select"
                            />
                        </div>

                        <div>
                            <label className="text-gray-300">YouTube ID (Optional)</label>
                            <input type="text" value={profile.youtube_id || ''} onChange={e => setProfile({...profile, youtube_id: e.target.value})} className="w-full mt-1 p-2 bg-gray-700 rounded border border-gray-600 text-white" />
                        </div>
                        <div>
                            <label className="text-gray-300">Instagram ID (Optional)</label>
                            <input type="text" value={profile.instagram_id || ''} onChange={e => setProfile({...profile, instagram_id: e.target.value})} className="w-full mt-1 p-2 bg-gray-700 rounded border border-gray-600 text-white" />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-300">Referred By</label>
                            <input 
                                type="text" 
                                placeholder={profile.referrer_id ? "Referrer already set" : "Enter referral code"}
                                onChange={e => setReferrerCode(e.target.value)}
                                disabled={!!profile.referrer_id}
                                className="w-full mt-1 p-2 bg-gray-700 rounded border border-gray-600 text-white disabled:bg-gray-600 disabled:cursor-not-allowed" 
                            />
                        </div>

                        <div className="text-right pt-4">
                            <button type="submit" className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Save Information</button>
                        </div>
                    </form>
                </div>
            </div>
        </motion.div>
    );
};

export default ProfilePage;