import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const AuthCallbackPage: React.FC = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const token = searchParams.get('token');
        if (token) {
            localStorage.setItem('token', token);
            // Decode to find role for redirection
            try {
                const decodedToken = JSON.parse(atob(token.split('.')[1]));
                if (decodedToken && decodedToken.user.role === 'admin') {
                    navigate('/admin');
                } else {
                    navigate('/dashboard');
                }
            } catch (e) {
                navigate('/dashboard'); // Default to vendor dashboard on error
            }
        } else {
            navigate('/login'); // Redirect to login if no token is found
        }
    }, [navigate, searchParams]);

    return (
        <div className="flex items-center justify-center min-h-screen">
            <p>Authenticating, please wait...</p>
        </div>
    );
};

export default AuthCallbackPage;