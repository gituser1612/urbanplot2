import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const DebugAuth = () => {
    const { user, loading } = useAuth();

    return (
        <div className="p-8 mt-20 bg-white dark:bg-gray-900 text-black dark:text-white">
            <h1 className="text-2xl font-bold mb-4">Auth Debugger</h1>

            <div className="mb-4">
                <strong>Loading State:</strong> {loading ? 'True' : 'False'}
            </div>

            <div className="mb-4">
                <strong>User Object:</strong>
                <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded mt-2 overflow-auto">
                    {user ? JSON.stringify(user, null, 2) : 'No user logged in'}
                </pre>
            </div>

            <div className="mb-4">
                <strong>Derived Role:</strong> {user?.role || 'Undefined'}
            </div>

            <div className="mb-4">
                <strong>Is Admin?</strong> {user?.role === 'admin' ? 'Yes' : 'No'}
            </div>
        </div>
    );
};

export default DebugAuth;
