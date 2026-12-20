import { useState } from 'react'
import { toast } from 'react-toastify'
import { userSigin } from '../services/SignInService'
import { Link, useNavigate } from 'react-router-dom'

export default function SigninPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSigninClick = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await userSigin(email, password);
            const result = response.data;

            if (response.status === 200) {
                toast.success(result.message || "Login Successfully");

                // Store UI details in sessionStorage
                sessionStorage.setItem("userId", result.userId);
                sessionStorage.setItem("username", result.fullName);
                sessionStorage.setItem("role", result.role);

                // Redirect based on role
                if (result.role?.toLowerCase() === "admin") {
                    navigate("/admin-dashboard");
                } else {
                    navigate("/dashboard");
                }
            }
        } catch (error: any) {
            const serverMessage = error.response?.data?.message || error.response?.data;
            toast.error(typeof serverMessage === "string" ? serverMessage : "Invalid email or password");
        }
    };

    return (
        <div>
            <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
                <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                    {/* Heading */}
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-bold text-gray-800">
                            Welcome Back
                        </h1>
                        <p className="mt-2 text-sm text-gray-500">
                            Sign in to Auto Care
                        </p>
                    </div>

                    {/* Signin Form - Fixed handler reference */}
                    <form onSubmit={handleSigninClick} className="space-y-5">
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Email Address
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block text-sm font-medium text-gray-700"
                            >
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 focus:ring-2 focus:ring-blue-300"
                        >
                            Sign In
                        </button>
                    </form>

                    {/* Signup Link */}
                    <p className="mt-6 text-center text-sm text-gray-600">
                        Don't have an account?{" "}
                        <Link to="/signup" className="text-blue-600 hover:underline font-medium">
                            Sign Up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
