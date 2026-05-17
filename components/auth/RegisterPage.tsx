"use client"
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Lock, User, Eye, EyeOff, LogIn, ArrowLeft } from 'lucide-react';

interface RegisterFormValues {
    name: string;
    email: string;
    password: string;
}

interface RegisterPageProps {
    onBackToLogin?: () => void;
}

export default function RegisterPage({ onBackToLogin }: RegisterPageProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState('');
    const [success, setSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormValues>({
        defaultValues: {
            name: 'Nguyễn Văn A',
            email: 'user@example.com',
            password: 'password123',
        },
    });

    const onSubmit = async (data: RegisterFormValues) => {

    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Card */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-8 py-10 text-center">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 mb-4">
                            <User className="w-7 h-7 text-white" />
                        </div>
                        <h1 className="text-2xl font-semibold text-white tracking-tight">
                            Create account
                        </h1>
                        <p className="mt-1 text-slate-300 text-sm">
                            Join us to get started
                        </p>
                    </div>

                    {/* Form */}
                    <div className="px-8 py-8">
                        {success ? (
                            <div className="text-center py-6">
                                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-50 mb-4">
                                    <svg
                                        className="w-7 h-7 text-green-500"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                </div>
                                <h2 className="text-lg font-semibold text-slate-800">
                                    Account created successfully
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    Check your email to confirm your account.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                                {/* Name */}
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-medium text-slate-700 mb-1.5"
                                    >
                                        Full name
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            id="name"
                                            type="text"
                                            autoComplete="name"
                                            placeholder="Nguyễn Văn A"
                                            className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-slate-300 ${errors.name
                                                ? 'border-red-400 bg-red-50 focus:ring-red-200'
                                                : 'border-slate-200 bg-slate-50 focus:border-slate-400'
                                                }`}
                                            {...register('name', {
                                                required: 'Name is required',
                                                minLength: {
                                                    value: 2,
                                                    message: 'Name must be at least 2 characters',
                                                },
                                            })}
                                        />
                                    </div>
                                    {errors.name && (
                                        <p className="mt-1.5 text-xs text-red-500">
                                            {errors.name.message}
                                        </p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-medium text-slate-700 mb-1.5"
                                    >
                                        Email address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            id="email"
                                            type="email"
                                            autoComplete="email"
                                            placeholder="you@example.com"
                                            className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-slate-300 ${errors.email
                                                ? 'border-red-400 bg-red-50 focus:ring-red-200'
                                                : 'border-slate-200 bg-slate-50 focus:border-slate-400'
                                                }`}
                                            {...register('email', {
                                                required: 'Email is required',
                                                pattern: {
                                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                    message: 'Enter a valid email address',
                                                },
                                            })}
                                        />
                                    </div>
                                    {errors.email && (
                                        <p className="mt-1.5 text-xs text-red-500">
                                            {errors.email.message}
                                        </p>
                                    )}
                                </div>

                                {/* Password */}
                                <div>
                                    <label
                                        htmlFor="password"
                                        className="block text-sm font-medium text-slate-700 mb-1.5"
                                    >
                                        Password
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            id="password"
                                            type={showPassword ? 'text' : 'password'}
                                            autoComplete="new-password"
                                            placeholder="••••••••"
                                            className={`w-full pl-10 pr-10 py-2.5 rounded-lg border text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:ring-2 focus:ring-slate-300 ${errors.password
                                                ? 'border-red-400 bg-red-50 focus:ring-red-200'
                                                : 'border-slate-200 bg-slate-50 focus:border-slate-400'
                                                }`}
                                            {...register('password', {
                                                required: 'Password is required',
                                                minLength: {
                                                    value: 6,
                                                    message: 'Password must be at least 6 characters',
                                                },
                                            })}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((v) => !v)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition"
                                            tabIndex={-1}
                                        >
                                            {showPassword ? (
                                                <EyeOff className="w-4 h-4" />
                                            ) : (
                                                <Eye className="w-4 h-4" />
                                            )}
                                        </button>
                                    </div>
                                    {errors.password && (
                                        <p className="mt-1.5 text-xs text-red-500">
                                            {errors.password.message}
                                        </p>
                                    )}
                                </div>

                                {/* Server error */}
                                {serverError && (
                                    <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
                                        {serverError}
                                    </div>
                                )}

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 active:bg-slate-900 disabled:opacity-60 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition duration-150"
                                >
                                    {isSubmitting ? (
                                        <span className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    ) : (
                                        <LogIn className="w-4 h-4" />
                                    )}
                                    {isSubmitting ? 'Creating account...' : 'Create account'}
                                </button>

                                {/* Back to login */}
                                {onBackToLogin && (
                                    <button
                                        type="button"
                                        onClick={onBackToLogin}
                                        className="w-full flex items-center justify-center gap-2 text-slate-600 hover:text-slate-800 text-sm font-medium py-2 px-4 transition"
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        Back to login
                                    </button>
                                )}

                                {/* Login link */}
                                <p className="text-center text-sm text-slate-500">
                                    Already have an account?{' '}
                                    <button
                                        type="button"
                                        onClick={onBackToLogin}
                                        className="text-slate-700 font-medium hover:underline transition"
                                    >
                                        Sign in
                                    </button>
                                </p>
                            </form>
                        )}
                    </div>
                </div>

                <p className="mt-6 text-center text-xs text-slate-400">
                    Protected by industry-standard encryption
                </p>
            </div>
        </div>
    );
}
