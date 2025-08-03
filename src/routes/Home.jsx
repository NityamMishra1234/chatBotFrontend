// src/pages/Home.jsx
import { Link } from "react-router-dom";
import Header from "../Components/Header";

const Home = () => {
  return (
    <>
    <Header/>
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-20 gap-10">
        {/* Text Section */}
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Revolutionizing Customer Engagement
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Our AI-powered WhatsApp bot helps automate sales, answer queries, and engage your clients 24/7 — powered by Gemini AI.
          </p>
          <Link
            to="/login"
            className="inline-block bg-green-500 hover:bg-green-600 text-black font-semibold px-6 py-3 rounded-2xl transition duration-300"
          >
            Get Started
          </Link>
        </div>

        {/* Illustration / Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="./bot.png"
            alt="Chatbot Illustration"
            className="w-[350px] md:w-[400px] drop-shadow-2xl"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-900 py-16 px-8 md:px-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Why Choose Our Bot?</h2>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-gray-800 p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Smart Conversations</h3>
            <p className="text-gray-400">Trained on product knowledge to answer intelligently and instantly.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Real-time Lead Tracking</h3>
            <p className="text-gray-400">Capture, track and view all customer messages directly from dashboard.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Simple Admin Control</h3>
            <p className="text-gray-400">Login to manage conversations and access contact history in seconds.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-400 py-6 text-sm border-t border-gray-700">
        © {new Date().getFullYear()} Scratchnest. All rights reserved.
      </footer>
    </div>
    </>
  );
};

export default Home;
