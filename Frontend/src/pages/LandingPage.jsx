import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const LandingPage = () => {
    return (
        <div className="bg-white text-gray-800">
            <Navbar />

            {/* 1. Hero Section: Catchy Headline and Primary CTA */}
            <section className='min-h-[90vh] flex flex-col items-center justify-center text-center p-8 bg-gray-50'>
                <h1 className='text-6xl font-extrabold tracking-tight mb-4 text-gray-900 md:text-7xl'>
                    Build Your <span className='text-indigo-600'>Dream Resume</span> in Minutes.
                </h1>
                <p className='text-xl text-gray-600 max-w-3xl mb-10'>
                    Land your next job with a modern, professional, and customizable resume that gets past the Applicant Tracking Systems (ATS).
                </p>
                {/* Primary CTA: Directs new users to the Signup page */}
                <Link
                    to='/signup'
                    className='inline-block px-10 py-4 text-xl font-bold text-white bg-indigo-600 rounded-full shadow-2xl shadow-indigo-400 hover:bg-indigo-700 transition duration-300 transform hover:scale-105 uppercase tracking-wider'
                >
                    Start Building for Free
                </Link>
                <p className='mt-4 text-sm text-gray-500'>
                    No credit card required. Instant download.
                </p>
            </section>

            {/* 2. Features Section: Value Proposition */}
            <section className='py-20 px-8 bg-white border-b border-gray-100'>
                <h2 className='text-4xl font-bold text-center mb-16 text-gray-800'>
                    Why Choose Our Resume Builder?
                </h2>
                <div className='max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center'>
                    {/* Feature 1 */}
                    <div className='p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300'>
                        <div className='text-indigo-600 text-5xl mb-4'>📄</div>
                        <h3 className='text-2xl font-semibold mb-3'>ATS-Optimized</h3>
                        <p className='text-gray-600'>Designed to pass through automated screening systems, guaranteeing your resume lands in a recruiter's hands.</p>
                    </div>
                    {/* Feature 2 */}
                    <div className='p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300'>
                        <div className='text-indigo-600 text-5xl mb-4'>🎨</div>
                        <h3 className='text-2xl font-semibold mb-3'>Sleek Templates</h3>
                        <p className='text-gray-600'>Choose from dozens of professionally designed templates for every industry and career level.</p>
                    </div>
                    {/* Feature 3 */}
                    <div className='p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300'>
                        <div className='text-indigo-600 text-5xl mb-4'>⏱️</div>
                        <h3 className='text-2xl font-semibold mb-3'>Lightning Fast</h3>
                        <p className='text-gray-600'>Intuitive interface allows you to fill in your data and download your PDF in less than 10 minutes.</p>
                    </div>
                </div>
            </section>

            {/* 3. Template Preview Section: Visual Proof */}
            <section className='py-20 px-8 bg-gray-50 border-b border-gray-100'>
                <h2 className='text-4xl font-bold text-center mb-12 text-gray-800'>
                    Professional Templates for Every Role
                </h2>
                {/* Placeholder for an image or grid of template thumbnails */}
                <div className='max-w-4xl mx-auto p-12 bg-white rounded-xl shadow-2xl border border-gray-200'>
                    <p className='text-center text-gray-500 italic'>
                        
                    </p>
                    <div className='w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500'>
                        Template Preview Carousel/Image Placeholder
                    </div>
                </div>
            </section>

            {/* 4. How It Works Section: Simple Steps */}
            <section className='py-20 px-8 bg-white'>
                <h2 className='text-4xl font-bold text-center mb-16 text-gray-800'>
                    It's as Easy as 1-2-3
                </h2>
                <div className='max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center'>
                    {/* Step 1 */}
                    <div>
                        <div className='w-12 h-12 mx-auto mb-4 flex items-center justify-center text-xl font-bold text-white bg-indigo-500 rounded-full'>1</div>
                        <h3 className='text-xl font-semibold mb-2'>Select a Template</h3>
                        <p className='text-gray-600'>Pick a design that matches your industry and personal style.</p>
                    </div>
                    {/* Step 2 */}
                    <div>
                        <div className='w-12 h-12 mx-auto mb-4 flex items-center justify-center text-xl font-bold text-white bg-indigo-500 rounded-full'>2</div>
                        <h3 className='text-xl font-semibold mb-2'>Fill Your Data</h3>
                        <p className='text-gray-600'>Use our guided input forms to easily add your experience and skills.</p>
                    </div>
                    {/* Step 3 */}
                    <div>
                        <div className='w-12 h-12 mx-auto mb-4 flex items-center justify-center text-xl font-bold text-white bg-indigo-500 rounded-full'>3</div>
                        <h3 className='text-xl font-semibold mb-2'>Download & Apply</h3>
                        <p className='text-gray-600'>Download your finished resume as a PDF and apply with confidence!</p>
                    </div>
                </div>
            </section>

            {/* 5. Call-to-Action (Bottom Section) */}
            <section className='py-24 px-8 bg-indigo-600 text-white text-center'>
                <h2 className='text-4xl font-bold mb-4'>Ready to Get Noticed?</h2>
                <p className='text-xl mb-10'>Stop sending out the same old CV. Upgrade to success today.</p>
                {/* Secondary CTA */}
                <Link
                    to='/signup'
                    className='inline-block px-10 py-4 text-xl font-bold text-indigo-600 bg-white rounded-full shadow-2xl hover:bg-gray-100 transition duration-300 transform hover:scale-105 uppercase tracking-wider'
                >
                    Create My FREE Resume
                </Link>
            </section>

            <Footer />
        </div>
    );
}

export default LandingPage;