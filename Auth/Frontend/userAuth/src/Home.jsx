import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-10 max-w-lg w-full text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          Authentication Successful! ✅
        </h1>

        <p className="text-gray-700 text-lg">
          Welcome to the secured page.  
        </p>

        <p className="text-gray-600 mt-3">
          Your credentials have been verified and you are now logged in.
        </p>

        <div className="mt-6">
          <a href="/login"
            className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
          >
            Logout
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
