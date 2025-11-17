import axios from "axios";
import { useNavigate } from "react-router-dom";

import React, { useState } from 'react';

export default function Registration() {

  const navigate = useNavigate();


    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirm: "",
        phone: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // VALIDATIONS FIRST (before axios)
        if (formData.name.length < 3) {
            return setError("Name must be at least 3 characters.");
        }

        if (!formData.email.includes("@" && ".")) {
            return setError("Enter a valid email.");
        }

        if (formData.password.length < 6) {
            return setError("Password must be minimum 6 characters.");
        }

        if (formData.password !== formData.confirm) {
            return setError("Passwords do not match.");
        }

        if(formData.phone.length < 10){
          return setError("Enter Valid Phone number");
        }

        if(setError("")){
          return 
        }; // clear errors

        // NOW send to backend
        try {
            const res = await axios.post("http://127.0.0.1:3001/register", formData);
            alert("Registration Successful!");
            navigate("/login");
            console.log(res.data);
        } catch (err) {
            if (err.response) {
                setError(err.response.data.message);
            } else {
                setError("Server error");
            }
        }
    };
  

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
            <div className="w-full max-w-lg bg-white shadow-2xl rounded-2xl p-8 space-y-6">
                <h2 className="text-3xl font-extrabold text-center text-gray-800">
                    Create Account
                </h2>

                {error && (
                    <p className="text-red-600 text-center font-semibold">{error}</p>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input
                            name="name"
                            type="text"
                            placeholder="Your full name"
                            className="w-full px-4 py-2 border rounded-lg"
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            className="w-full px-4 py-2 border rounded-lg"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input
                                name="password"
                                type="password"
                                placeholder="Enter password"
                                className="w-full px-4 py-2 border rounded-lg"
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                            <input
                                name="confirm"
                                type="password"
                                placeholder="Re-enter password"
                                className="w-full px-4 py-2 border rounded-lg"
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input
                            name="phone"
                            type="tel"
                            placeholder="+91 98765 43210"
                            className="w-full px-4 py-2 border rounded-lg"
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-2 mt-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
                    >
                        Create Account
                    </button>

                </form>
            </div>
        </div>
    );
}
