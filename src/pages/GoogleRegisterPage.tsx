import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import authService from '../api/authService';

const decodeJwt = (token: string) => { try { return JSON.parse(atob(token.split('.')[1])); } catch (e) { return null; } };

const GoogleRegisterPage: React.FC = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [tempToken, setTempToken] = useState<string | null>(null);
    
    // Form state
    const [name, setName] = useState('');
    const [age, setAge] = useState<number | ''>('');
    const [sex, setSex] = useState('');
    const [youtubeId, setYoutubeId] = useState('');
    const [instagramId, setInstagramId] = useState('');
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [referrerCode, setReferrerCode] = useState('');
    const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [message, setMessage] = useState('');

    const creatorTypes = ["Vlogger", "Gamer", "Fashion", "Tech", "Education", "Comedy", "Beauty", "Travel", "Food"];

    useEffect(() => {
        const token = searchParams.get('temp_token');
        if (token) {
            setTempToken(token);
            const decoded = decodeJwt(token);
            if (decoded && decoded.name) setName(decoded.name);
        } else {
            navigate('/login');
        }
    }, [searchParams, navigate]);

    const handleCategoryToggle = (category: string) => {
        setSelectedCategories(prev => 
            prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
        );
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setProfilePictureFile(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!tempToken || !profilePictureFile) {
            setMessage('Please upload a profile picture.');
            return;
        }

        const formData = new FormData();
        formData.append('tempToken', tempToken);
        formData.append('name', name);
        formData.append('age', String(age));
        formData.append('sex', sex);
        formData.append('profilePicture', profilePictureFile);
        formData.append('youtubeId', youtubeId);
        formData.append('instagramId', instagramId);
        formData.append('creatorType', JSON.stringify(selectedCategories));
        formData.append('referrerCode', referrerCode);

        try {
            const response = await authService.completeGoogleRegistration(formData);
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                navigate('/dashboard');
            }
        } catch (error: any) {
            setMessage(error.response?.data?.message || 'Failed to complete registration.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-4">
            <motion.div className="w-full max-w-2xl p-8 space-y-6 bg-gray-800/60 border border-gray-700 rounded-2xl shadow-2xl backdrop-blur-lg">
                <h1 className="text-3xl font-bold text-center">Complete Your Profile</h1>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex flex-col items-center space-y-2">
                        <label htmlFor="profile-picture-upload" className="cursor-pointer">
                            <div className="w-24 h-24 rounded-full bg-gray-700 border-2 border-dashed border-gray-500 flex items-center justify-center">
                                {preview ? <img src={preview} alt="Preview" className="w-full h-full rounded-full object-cover" /> : <span className="text-xs text-center">Upload Photo*</span>}
                            </div>
                        </label>
                        <input id="profile-picture-upload" type="file" accept="image/*" onChange={handleFileChange} className="hidden" required />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div><label>Full Name*</label><input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full mt-1 p-2 bg-gray-700 rounded"/></div>
                        <div><label>Age*</label><input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} required className="w-full mt-1 p-2 bg-gray-700 rounded"/></div>
                        <div><label>Sex*</label><select value={sex} onChange={(e) => setSex(e.target.value)} required className="w-full mt-1 p-2 bg-gray-700 rounded"><option value="" disabled>Select...</option><option>Male</option><option>Female</option><option>Other</option></select></div>
                    </div>

                    <div>
                        <label>Content Categories*</label>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {creatorTypes.map(type => (
                                <button type="button" key={type} onClick={() => handleCategoryToggle(type)} className={`px-3 py-1 text-sm rounded-full transition ${selectedCategories.includes(type) ? 'bg-blue-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label>YouTube Channel ID (Optional)</label><input type="text" value={youtubeId} onChange={(e) => setYoutubeId(e.target.value)} className="w-full mt-1 p-2 bg-gray-700 rounded"/></div>
                        <div><label>Instagram Username (Optional)</label><input type="text" value={instagramId} onChange={(e) => setInstagramId(e.target.value)} className="w-full mt-1 p-2 bg-gray-700 rounded"/></div>
                    </div>
                    
                    <div><label>Referral Code (Optional)</label><input type="text" value={referrerCode} onChange={(e) => setReferrerCode(e.target.value)} className="w-full mt-1 p-2 bg-gray-700 rounded"/></div>

                    <button type="submit" className="w-full py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700">Complete Sign Up</button>
                </form>
                {message && <p className="text-center text-red-400">{message}</p>}
            </motion.div>
        </div>
    );
};

export default GoogleRegisterPage;