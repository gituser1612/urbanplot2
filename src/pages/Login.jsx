import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, ArrowRight, Check, AlertCircle, Eye, EyeOff, User, Phone } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

export default function Login() {
    const { login, signup } = useAuth();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isSignup, setIsSignup] = useState(false);

    const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();
    const password = watch('password', '');

    const toggleMode = () => {
        setIsSignup(!isSignup);
        reset(); // Clear form errors and values when switching
    };

    const getPasswordStrength = (pass) => {
        if (!pass) return 0;
        let score = 0;
        if (pass.length >= 8) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[a-z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^A-Za-z0-9]/.test(pass)) score++;
        return score;
    };

    const strengthScore = getPasswordStrength(password);
    const strengthLabel = ['Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Strong'][strengthScore];
    const strengthColor = ['bg-red-500', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-green-600'][strengthScore];

    const onSubmit = async (data) => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            if (isSignup) {
                await signup(data);
                showToast('Account created successfully! Welcome to UrbanPlot.', 'success');
            } else {
                // Mock validation: Fail if email contains "error"
                if (data.email.includes('error')) {
                    throw new Error('Invalid credentials');
                }
                await login(data);
                showToast('Welcome back! You have successfully logged in.', 'success');
            }
            navigate('/');
        } catch (error) {
            showToast(error.message || 'Authentication failed', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#F5F5F0]">
            {/* Left: Form Section */}
            <div className="flex flex-col justify-center px-8 lg:px-24 py-12 relative bg-white">
                <Link to="/" className="absolute top-8 left-8 lg:left-12 flex items-center gap-2 group">
                    <div className="w-8 h-8 border border-[#d4a574] transition-transform duration-300 group-hover:rotate-45 flex items-center justify-center">
                        <div className="w-4 h-4 bg-[#d4a574]/50" />
                    </div>
                    <span className="font-['Montserrat'] font-light tracking-[0.2em] uppercase text-lg text-[#0D0D0D]">
                        UrbanPlot
                    </span>
                </Link>

                <div className="max-w-md w-full mx-auto mt-12">
                    <motion.div
                        key={isSignup ? 'signup' : 'login'}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                    >
                        <h1 className="font-['Montserrat'] font-bold text-4xl text-[#0D0D0D] mb-4">
                            {isSignup ? 'Create Account' : 'Welcome Back'}
                        </h1>
                        <p className="text-[#0D0D0D]/60 mb-10">
                            {isSignup ? 'Join our exclusive community of luxury property owners.' : 'Sign in to access your properties and saved listings.'}
                        </p>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            {isSignup && (
                                <>
                                    {/* Name Field */}
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-[#0D0D0D]/50">Full Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/30 group-focus-within:text-[#d4a574] transition-colors" size={20} />
                                            <input
                                                type="text"
                                                placeholder="John Doe"
                                                {...register('name', {
                                                    required: 'Name is required',
                                                    minLength: { value: 3, message: 'Name must be at least 3 characters' },
                                                    pattern: { value: /^[a-zA-Z\s]*$/, message: 'Only letters and spaces allowed' }
                                                })}
                                                className="w-full bg-[#F5F5F0] border border-transparent focus:border-[#d4a574] rounded-xl py-4 pl-12 pr-4 outline-none transition-all duration-300 placeholder:text-[#0D0D0D]/20 text-[#0D0D0D]"
                                            />
                                        </div>
                                        {errors.name && <span className="text-red-500 text-xs font-medium pl-1">{errors.name.message}</span>}
                                    </div>

                                    {/* Phone Field */}
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-[#0D0D0D]/50">Phone Number</label>
                                        <div className="relative group">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/30 group-focus-within:text-[#d4a574] transition-colors" size={20} />
                                            <input
                                                type="tel"
                                                placeholder="98765 43210"
                                                {...register('phone', {
                                                    required: 'Phone number is required',
                                                    pattern: { value: /^[0-9\s]{10,13}$/, message: 'Please enter a valid 10-digit phone number' },
                                                    onChange: (e) => {
                                                        // Auto-format logic (simple implementation)
                                                        let val = e.target.value.replace(/\D/g, '');
                                                        if (val.length > 5) val = val.slice(0, 5) + ' ' + val.slice(5, 10);
                                                        e.target.value = val;
                                                    }
                                                })}
                                                className="w-full bg-[#F5F5F0] border border-transparent focus:border-[#d4a574] rounded-xl py-4 pl-12 pr-4 outline-none transition-all duration-300 placeholder:text-[#0D0D0D]/20 text-[#0D0D0D]"
                                            />
                                        </div>
                                        {errors.phone && <span className="text-red-500 text-xs font-medium pl-1">{errors.phone.message}</span>}
                                    </div>
                                </>
                            )}

                            {/* Email Field */}
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-[#0D0D0D]/50">Email Address</label>
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/30 group-focus-within:text-[#d4a574] transition-colors" size={20} />
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        {...register('email', {
                                            required: 'Email is required',
                                            pattern: {
                                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                                message: 'Please enter a valid email address'
                                            }
                                        })}
                                        className="w-full bg-[#F5F5F0] border border-transparent focus:border-[#d4a574] rounded-xl py-4 pl-12 pr-4 outline-none transition-all duration-300 placeholder:text-[#0D0D0D]/20 text-[#0D0D0D]"
                                    />
                                    {errors.email && (
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-red-500">
                                            <AlertCircle size={18} />
                                        </div>
                                    )}
                                </div>
                                {errors.email && <span className="text-red-500 text-xs font-medium pl-1">{errors.email.message}</span>}
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold uppercase tracking-widest text-[#0D0D0D]/50">Password</label>
                                    {!isSignup && <a href="#" className="text-xs font-bold text-[#d4a574] hover:text-[#0D0D0D] transition-colors">Forgot Password?</a>}
                                </div>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/30 group-focus-within:text-[#d4a574] transition-colors" size={20} />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        {...register('password', {
                                            required: 'Password is required',
                                            minLength: { value: 8, message: 'Password must be at least 8 characters' },
                                            validate: isSignup ? (value) => {
                                                if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9])/.test(value)) {
                                                    return "Must contain uppercase, lowercase, number and special character";
                                                }
                                                return true;
                                            } : undefined
                                        })}
                                        className="w-full bg-[#F5F5F0] border border-transparent focus:border-[#d4a574] rounded-xl py-4 pl-12 pr-12 outline-none transition-all duration-300 placeholder:text-[#0D0D0D]/20 text-[#0D0D0D]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#0D0D0D]/30 hover:text-[#0D0D0D] transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                {errors.password && <span className="text-red-500 text-xs font-medium pl-1">{errors.password.message}</span>}

                                {isSignup && password && (
                                    <div className="mt-2 flex items-center gap-2">
                                        <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                                            <div className={`h-full transition-all duration-300 ${strengthColor}`} style={{ width: `${(strengthScore / 5) * 100}%` }} />
                                        </div>
                                        <span className="text-xs text-[#0D0D0D]/50 font-medium">{strengthLabel}</span>
                                    </div>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-[#0D0D0D] text-white rounded-xl py-4 font-bold uppercase tracking-widest text-sm hover:bg-[#d4a574] transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                            >
                                {isLoading ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        {isSignup ? 'Create Account' : 'Sign In'}
                                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-[#0D0D0D]/60 text-sm">
                                {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                                <button onClick={toggleMode} className="text-[#0D0D0D] font-bold hover:text-[#d4a574] transition-colors">
                                    {isSignup ? 'Sign In' : 'Sign Up'}
                                </button>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right: Image Section (Hidden on Mobile) */}
            <div className="hidden lg:block relative overflow-hidden bg-[#0D0D0D]">
                < AnimatePresence mode='wait'>
                    <motion.div
                        key={isSignup ? 'signup-img' : 'login-img'}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.6 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className={`absolute inset-0 bg-cover bg-center ${isSignup
                            ? "bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop')]"
                            : "bg-[url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop')]"
                            }`}
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/50" />

                <div className="absolute bottom-16 left-16 max-w-lg z-10">
                    <h2 className="font-['Montserrat'] font-bold text-4xl text-white mb-4 leading-tight">
                        {isSignup ? "Join the elite circle of property owners." : "\"The ultimate luxury is being able to relax and enjoy your home.\""}
                    </h2>
                    <p className="text-white/60 text-lg font-light">Find your sanctuary with UrbanPlot.</p>
                </div>
            </div>
        </div>
    );
}
