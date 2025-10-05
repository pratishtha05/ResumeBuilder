import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../utils';

function Signup() {

    const [signupInfo, setSignupInfo] = useState({
        name: '',
        email: '',
        password: ''
    })

    const navigate = useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target;
        console.log(name, value);
        const copySignupInfo = { ...signupInfo };
        copySignupInfo[name] = value;
        setSignupInfo(copySignupInfo);
    }

    const handleSignup = async (e) => {
        e.preventDefault();
        const { name, email, password } = signupInfo;
        if (!name || !email || !password) {
            return handleError('Name, email and password are required');
        }
        try {
            const url = `http://localhost:8080/auth/signup`;
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(signupInfo)
            });
            const result = await response.json();
            // Assuming your backend now returns jwtToken and name on success
            const { success, message, jwtToken, name, error } = result;

            if (success) {
                handleSuccess(message);
                // Save token and user name for instant login/redirect to /home
                localStorage.setItem('token', jwtToken);
                localStorage.setItem('loggedInUser', name);
                setTimeout(() => {
                    navigate('/home'); // Redirects to /home
                }, 1000)
            } else if (error) {
                const details = error?.details[0].message;
                handleError(details);
            } else if (!success) {
                handleError(message);
            }
            console.log(result);
        } catch (err) {
            handleError(err);
        }
    }
    return (
        // Outer container: Centers the form both vertically and horizontally
        <div className='min-h-screen flex items-center justify-center bg-gray-100 p-4'>
            {/* Signup Card/Form Container */}
            <div className='max-w-md w-full bg-white p-8 rounded-lg shadow-xl'>
                <h1 className='text-3xl font-bold text-center text-gray-800 mb-6'>Signup</h1>
                
                <form onSubmit={handleSignup} className='space-y-6'>
                    
                    {/* Name Field Group */}
                    <div>
                        <label htmlFor='name' className='block text-sm font-medium text-gray-700 mb-1'>
                            Name
                        </label>
                        <input
                            onChange={handleChange}
                            type='text'
                            name='name'
                            autoFocus
                            placeholder='Enter your name...'
                            value={signupInfo.name}
                            required
                            className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out'
                        />
                    </div>

                    {/* Email Field Group */}
                    <div>
                        <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>
                            Email
                        </label>
                        <input
                            onChange={handleChange}
                            type='email'
                            name='email'
                            placeholder='Enter your email...'
                            value={signupInfo.email}
                            required
                            className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out'
                        />
                    </div>

                    {/* Password Field Group */}
                    <div>
                        <label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-1'>
                            Password
                        </label>
                        <input
                            onChange={handleChange}
                            type='password'
                            name='password'
                            placeholder='Enter your password...'
                            value={signupInfo.password}
                            required
                            className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out'
                        />
                    </div>
                    
                    {/* Submit Button */}
                    <button 
                        type='submit'
                        className='w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out'
                    >
                        Signup
                    </button>
                    
                    {/* Login Link */}
                    <div className='mt-4 text-center text-sm'>
                        <span className='text-gray-600'>
                            Already have an account? 
                            <Link to="/login" className='font-medium text-indigo-600 hover:text-indigo-500 ml-1'>
                                Login
                            </Link>
                        </span>
                    </div>

                </form>
            </div>
            <ToastContainer />
        </div>
    )
}

export default Signup