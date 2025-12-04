import { ArrowLeftCircle, MessageCircle, Mail, Lock, User, Phone, MapPin, Globe, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { sendEmail, login, verifyOtp, RegisterUser } from '../features/authAction';
import { handleError, handleSuccess } from './tosters';
import Loader from './loader';
import { clearMessage } from '../features/authSlice';

export default function Register() {
    const [userData, setUserData] = useState({});
    const [showVerify, setVerify] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { currentUser, messageType, message, loading } = useSelector((state) => state.auth);

    const handleChange = (e) => {
        setUserData({ ...userData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const emailFormat = /^[a-zA-Z0-9_.+]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
        const { email, password, fullName, phone } = userData;

        if (!email || !password || !fullName || !phone) {
            handleError("Please fill all required fields");
            return;
        }

        if (!emailFormat.test(email)) {
            handleError("Please enter a valid email address!");
            return;
        }

        dispatch(RegisterUser(userData));
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        const { otp } = userData;
        if (!otp) {
            handleError("Please enter OTP");
            return;
        }
        const data = {
            otp: otp,
            email: currentUser.email
        };
        setTimeout(() => {
            dispatch(verifyOtp(data));
        }, 1000);
    };

    useEffect(() => {
        if (messageType === 1 && message === "REGISTER_SUCCESS") {
            dispatch(sendEmail(userData.email));
            setVerify(true);
        }

        if (messageType === 1 && message === "OTP_VERIFIED") {
            handleSuccess("Your account is verified!");
            navigate("/login");
        }
        if (messageType !== null) {
            dispatch(clearMessage());
        }
    }, [messageType, message, clearMessage]);

    return (
        <div className='min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8'>
            {loading && <Loader />}

            {/* Back Button */}
            <button
                onClick={() => navigate('/')}
                className='absolute top-6 left-6 p-2 hover:bg-white/80 rounded-full transition group'
            >
                <ArrowLeftCircle className='w-8 h-8 text-gray-600 group-hover:text-blue-600 transition' />
            </button>

            <div className='max-w-6xl w-full flex flex-col lg:flex-row items-center gap-12'>
                {/* Left Side - Branding */}
                <div className='lg:w-1/2 text-center lg:text-left'>
                    <div className="flex items-center justify-center lg:justify-start space-x-3 mb-6">
                        <MessageCircle className="w-12 h-12 text-blue-600" />
                        <span className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                            Friend Chat
                        </span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">
                        Join Our Community
                    </h2>
                    <p className="text-lg text-gray-600 mb-8">
                        Connect with friends, share moments, and stay in touch. Friendship and understanding are just a message away.
                    </p>
                    <div className="flex justify-around  lg:flex-col sm:flex-row flex-col  space-y-4">
                        <div className="flex items-center justify-center lg:justify-start space-x-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                <Shield className="w-6 h-6 text-blue-600" />
                            </div>
                            <div className="text-left">
                                <p className="font-semibold text-gray-800">Secure & Private</p>
                                <p className="text-sm text-gray-600">Your data is encrypted and safe</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-center lg:justify-start space-x-3">
                            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                                <User className="w-6 h-6 text-purple-600" />
                            </div>
                            <div className="text-left">
                                <p className="font-semibold text-gray-800">Easy to Use</p>
                                <p className="text-sm text-gray-600">Simple interface for everyone</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side - Registration Form */}
                <div className='lg:w-1/2 w-full max-w-md'>
                    <div className='bg-white rounded-2xl shadow-xl p-8 border border-gray-100'>
                        <div className="text-center mb-8">
                            <h3 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h3>
                            <p className="text-gray-600">Fill in your details to get started</p>
                        </div>

                        {!showVerify ? (
                            <div className="space-y-4">
                                {/* Full Name */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Full Name *
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            name='fullName'
                                            onChange={handleChange}
                                            className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email Address *
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type="email"
                                            name='email'
                                            onChange={handleChange}
                                            className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                                            placeholder="john@example.com"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Phone */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Phone Number *
                                    </label>
                                    <div className="relative">
                                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type="text"
                                            name='phone'
                                            onChange={handleChange}
                                            className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                                            placeholder="+1 234 567 8900"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* City & Country in Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            City
                                        </label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                            <input
                                                type="text"
                                                name='city'
                                                onChange={handleChange}
                                                className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                                                placeholder="New York"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Country
                                        </label>
                                        <div className="relative">
                                            <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                            <input
                                                type="text"
                                                name='country'
                                                onChange={handleChange}
                                                className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                                                placeholder="USA"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Password */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Password *
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                        <input
                                            type="password"
                                            name='password'
                                            onChange={handleChange}
                                            className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    onClick={handleSubmit}
                                    className='w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition transform hover:scale-[1.02] shadow-lg'
                                >
                                    Create Account
                                </button>
                            </div>
                        ) : (
                            // OTP Verification Section
                            <div className="space-y-6">
                                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                                    <Mail className="w-12 h-12 text-blue-600 mx-auto mb-2" />
                                    <p className="text-sm text-blue-800 font-semibold">
                                        OTP sent to your email
                                    </p>
                                    <p className="text-xs text-blue-600 mt-1">
                                        Please check your inbox and enter the code below
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Enter OTP Code
                                    </label>
                                    <input
                                        type="number"
                                        name="otp"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition text-center text-2xl tracking-widest font-bold"
                                        placeholder="000000"
                                        maxLength="6"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    onClick={handleVerifyOtp}
                                    className='w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-teal-700 transition transform hover:scale-[1.02] shadow-lg'
                                >
                                    Verify Account
                                </button>

                                <button
                                    onClick={() => setVerify(false)}
                                    className='w-full text-gray-600 py-2 text-sm hover:text-gray-800 transition'
                                >
                                    ← Back to registration
                                </button>
                            </div>
                        )}

                        {/* Footer Links */}
                        <div className="mt-6 text-center space-y-2">
                            <Link to='/forgotpassword' className='text-blue-600 hover:text-blue-700 text-sm font-medium hover:underline block'>
                                Forgot your password?
                            </Link>
                            <p className="text-gray-600 text-sm">
                                Already have an account?{' '}
                                <Link to='/login' className='text-blue-600 hover:text-blue-700 font-semibold hover:underline'>
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}