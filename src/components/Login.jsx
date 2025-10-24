import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login as authLogin } from '../Features/authSlice';
import Button from '../components/Button';
import Input from '../components/Input';
import authService from '../appwrite/Auth';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';

function authLogin() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [error, setError] = useState(null);
    const { register, handleSubmit } = useForm();

    const login = async (data) => {
        setError(null);
        try {
            const session = await authService.Login(data);
            console.log("sessions :", session);
            if (session) {
                const userData = await authService.getCurrentUser();
                if (userData) {
                    dispatch(authLogin({ userData }));
                    navigate("/");
                    
                } else {
                    setError("Failed to fetch user data.");
                }
            } else {
                setError("Invalid credentials.");
            }
        } catch (err) {
            setError("Login failed. Please try again.");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md transition-shadow hover:shadow-xl">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Login to NerdLed Blog</h2>
                {error && (
                    <div className="mb-6 text-red-600 text-sm text-center font-medium">
                        {error}
                    </div>
                )}
                <form onSubmit={handleSubmit(login)} className="space-y-6">
                    <Input
                        label="Email"
                        type="email"
                        {...register("email", {
                            required: true,
                            validate: {
                                matchPatern: (value) =>
                                    /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                    "Enter a valid email address",
                            },
                        })}
                        placeholder="Enter your email"
                        className="w-full border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all duration-200"
                    />
                    <Input
                        label="Password"
                        type="password"
                        {...register("password", { required: true })}
                        placeholder="Enter your password"
                        className="w-full border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all duration-200"
                    />
                    <Button
  type="button"
  bgColor="bg-gray-900"
  textColor="text-white"
  className="w-full py-2.5 rounded-lg font-medium text-sm hover:bg-gray-800 transition-all duration-200 flex items-center justify-center gap-2 mt-4"
  onClick={() => authService.loginWithGoogle()}
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    className="w-5 h-5"
    fill="white"
  >
    <path d="M21.35 11.1H12v2.92h5.32c-.22 1.22-.9 2.24-1.9 2.92v2.42h3.08c1.8-1.66 2.85-4.1 2.85-7.04 0-.58-.05-1.14-.15-1.69z" />
    <path d="M12 22c2.43 0 4.47-.8 5.96-2.17l-3.08-2.42c-.86.6-1.97.96-3.22.96-2.47 0-4.56-1.67-5.31-3.91H3.16v2.45A9.997 9.997 0 0012 22z" />
    <path d="M6.69 13.46a5.995 5.995 0 010-2.92V8.09H3.16a10.007 10.007 0 000 7.82l3.53-2.45z" />
    <path d="M12 6.1c1.32 0 2.5.46 3.43 1.36l2.57-2.57C16.47 3.36 14.43 2.5 12 2.5A9.997 9.997 0 003.16 8.09l3.53 2.45C7.44 7.76 9.53 6.1 12 6.1z" />
  </svg>
  Sign in with Google
</Button>

                    <Button
                        type="submit"
                        textColor="text-white"
                        bgColor="bg-gray-900"
                        className="w-full py-2.5 rounded-lg font-medium text-sm hover:bg-gray-800 transition-all duration-200"
                    >
                        Login
                    </Button>
                </form>
                <p className="mt-8 text-center text-gray-600 text-sm">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-gray-900 hover:text-gray-700 hover:underline transition-colors duration-200">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;