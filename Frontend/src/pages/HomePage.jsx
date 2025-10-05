import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';

function Home() {
    const [loggedInUser, setLoggedInUser] = useState('');
    const [products, setProducts] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Retrieve the logged-in user's name on component mount
        setLoggedInUser(localStorage.getItem('loggedInUser'))
    }, [])

    const handleLogout = (e) => {
        // Clear session data and redirect to login
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        handleSuccess('User Logged out');
        setTimeout(() => {
            navigate('/');
        }, 1000)
    }

    const fetchProducts = async () => {
        // Check if token exists before fetching (basic protection)
        const token = localStorage.getItem('token');
        if (!token) {
            // Optional: Redirect to login if no token is found
            // navigate('/login');
            return handleError('Not authenticated. Please log in.');
        }

        try {
            const url = "http://localhost:8080/products";
            const response = await fetch(url, {
                headers: {
                    'Authorization': token // Pass the token here
                }
            });
            
            const result = await response.json();
            
            if (response.status === 401) {
                 // Handle expired or invalid token
                 handleError('Session expired. Please log in again.');
                 localStorage.removeItem('token');
                 localStorage.removeItem('loggedInUser');
                 setTimeout(() => navigate('/login'), 1000);
                 return;
            }

            console.log(result);
            // Assuming the successful response is an array of products
            setProducts(result); 

        } catch (err) {
            handleError("Error fetching products.");
            console.error(err);
        }
    }
    
    useEffect(() => {
        fetchProducts()
    }, [])

    return (
        // Main Container: Full viewport height and simple background
        <div className='min-h-screen bg-gray-50 p-8'>
            
            {/* Header Area */}
            <div className='flex justify-between items-center mb-10 pb-4 border-b border-gray-200'>
                <h1 className='text-3xl font-extrabold text-gray-900'>
                    Welcome, <span className='text-indigo-600'>{loggedInUser}</span>!
                </h1>
                <button 
                    onClick={handleLogout}
                    className='px-4 py-2 bg-red-500 text-white font-semibold rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50 transition duration-150 ease-in-out'
                >
                    Logout
                </button>
            </div>

            {/* Products Section */}
            <div className='mt-8'>
                <h2 className='text-2xl font-bold text-gray-800 mb-6'>Available Products</h2>
                
                {products && products.length > 0 ? (
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
                        {/* Map over products and display them in styled cards */}
                        {products.map((item, index) => (
                            <div 
                                key={index} 
                                className='bg-white p-5 rounded-xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-0.5 border border-gray-100'
                            >
                                <p className='text-xl font-semibold text-gray-800 mb-1'>{item.name}</p>
                                <p className='text-2xl font-bold text-indigo-600'>
                                    <span className='text-base font-normal text-gray-500 mr-1'>Price:</span>
                                    ${item.price}
                                </p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className='text-gray-500 italic'>No products found.</p>
                )}
            </div>
            
            {/* Toast Container for notifications */}
            <ToastContainer />
        </div>
    )
}

export default Home