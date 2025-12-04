import React, { useEffect, useState } from 'react';
import { MessageCircle, Users, Shield, Zap, Send, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import NavBar from './NavBar';
import { useDispatch, useSelector } from 'react-redux';
import { checkUser } from '../features/authAction';
import Loader from './loader';

export default function FriendChatLanding() {
  const [email, setEmail] = useState('');
const navigate= useNavigate()
const dispatch= useDispatch()
 const {IsLogin, loading}=useSelector((state)=>state.auth)
useEffect(()=>{
dispatch(checkUser())
},[dispatch])
  

const handleGetStarted = () => {
    if (email) {
      alert(`Thanks for your interest! We'll contact you at ${email}`);
      setEmail('');
    }
  };


   useEffect(() => {
          if (IsLogin==true) {
              // navigate('/home');
          }

      }, [IsLogin, navigate]);
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
  
  {
    loading&& <Loader/>
  }
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <MessageCircle className="w-8 h-8 text-blue-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Friend Chat
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition">Features</a>
              <a href="#how-it-works" className="text-gray-600 hover:text-blue-600 transition">How It Works</a>
              <a href="#about" className="text-gray-600 hover:text-blue-600 transition">About</a>
             {IsLogin==true ?(
              <>
              <button
              onClick={()=>navigate('/login')}
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
                Home
              </button>
                </>
            ):(
                            <button
              onClick={()=>navigate('/login')}
              className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
                Sign In
              </button>
            )  
            }
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Connect with Friends
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2">
              Anytime, Anywhere
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Send friend requests, start conversations, and stay connected with the people who matter most. Just like Facebook, but simpler.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              onClick={handleGetStarted}
              className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Get Started <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hero Image/Illustration */}
        <div className="mt-16 relative">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-1">
            <div className="bg-white rounded-3xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-6 flex flex-col items-center justify-center">
                  <Users className="w-16 h-16 text-blue-600 mb-4" />
                  <p className="text-gray-700 font-semibold">Connect Easily</p>
                </div>
                <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-6 flex flex-col items-center justify-center">
                  <MessageCircle className="w-16 h-16 text-purple-600 mb-4" />
                  <p className="text-gray-700 font-semibold">Chat Instantly</p>
                </div>
                <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-6 flex flex-col items-center justify-center">
                  <Shield className="w-16 h-16 text-green-600 mb-4" />
                  <p className="text-gray-700 font-semibold">Stay Secure</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4">Why Choose Friend Chat?</h2>
          <p className="text-gray-600 text-center mb-16 max-w-2xl mx-auto">
            Everything you need to stay connected with your friends in one simple platform
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl hover:bg-blue-50 transition">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Friend Requests</h3>
              <p className="text-gray-600">Send and receive friend requests just like social media platforms</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:bg-purple-50 transition">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Real-time Chat</h3>
              <p className="text-gray-600">Instant messaging with delivery and read receipts</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:bg-green-50 transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Privacy First</h3>
              <p className="text-gray-600">Your conversations are private and secure</p>
            </div>

            <div className="text-center p-6 rounded-2xl hover:bg-yellow-50 transition">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-yellow-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-gray-600">Quick and responsive interface for seamless chatting</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Create Account</h3>
              <p className="text-gray-600">Sign up with your email and create your profile in seconds</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Add Friends</h3>
              <p className="text-gray-600">Search for friends and send them connection requests</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Start Chatting</h3>
              <p className="text-gray-600">Once connected, start conversations and stay in touch</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Connect?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of users already chatting on Friend Chat
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition text-lg">
            Get Started for Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <MessageCircle className="w-8 h-8 text-blue-400" />
                <span className="text-xl font-bold">Friend Chat</span>
              </div>
              <p className="text-gray-400">Connecting friends, one message at a time.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Friend Chat. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}