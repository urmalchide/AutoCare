import React, { createContext, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import type { User } from './types/user'
import SigninPage from './pages/SignInPage'
import SignUpPage from './pages/SignUpPage'
import Dashboard from './pages/Dashboard'

interface UserContextValue {
    user: User | undefined
    setUser: React.Dispatch<React.SetStateAction<User | undefined>>
}

export const UserContext = createContext<UserContextValue | undefined>(undefined)

// Simple wrapper to block unauthenticated access to protected pages
function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const username = sessionStorage.getItem("username");
    if (!username) {
        return <Navigate to="/" replace />;
    }
    return <>{children}</>;
}

export default function App() {
    // Restore user from sessionStorage on page refresh if available
    const [user, setUser] = useState<User | undefined>(() => {
        const storedUser = sessionStorage.getItem("user");
        return storedUser ? JSON.parse(storedUser) : undefined;
    });

    return (
        <UserContext.Provider value={{ user, setUser }}>
            <BrowserRouter>
                <Routes>
                    {/* Default route -> Sign In */}
                    <Route path="/" element={<SigninPage />} />
                    <Route path="/signup" element={<SignUpPage />} />

                    {/* Protected Dashboard Route */}
                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    {/* Catch-all: redirect unknown URLs to Sign In */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>

            {/* Required for react-toastify notifications to show */}
            <ToastContainer position="top-right" autoClose={3000} />
        </UserContext.Provider>
    );
}
