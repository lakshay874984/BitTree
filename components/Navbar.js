"use client"
import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Navbar = () => {
    return (
        <nav className='bg-white/80 backdrop-blur-md shadow-lg w-full flex justify-between items-center px-8 py-4 sticky top-0 z-50 border-b border-purple-100'>
            <div className="logo flex gap-12 items-center">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-lg">B</span>
                    </div>
                    <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">BitTree</span>
                </div>

                <ul className='hidden md:flex gap-8 text-sm font-medium text-gray-700'>
                    <li className="hover:text-purple-600 cursor-pointer transition-colors">Templates</li>
                    <li className="hover:text-purple-600 cursor-pointer transition-colors">Marketplace</li>
                    <li className="hover:text-purple-600 cursor-pointer transition-colors">Discover</li>
                    <li className="hover:text-purple-600 cursor-pointer transition-colors">Pricing</li>
                    <li className="hover:text-purple-600 cursor-pointer transition-colors">Learn</li>
                </ul>
            </div>

            <div className='flex gap-3 items-center'>
                <button className="login px-6 py-2.5 text-gray-700 font-semibold hover:bg-gray-100 rounded-lg transition-all">
                    Log in
                </button>
                <button className="signup bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold px-6 py-2.5 rounded-full hover:shadow-lg transition-all transform hover:scale-105">
                    Sign up free
                </button>
            </div>
        </nav>
    )
}



export default Navbar