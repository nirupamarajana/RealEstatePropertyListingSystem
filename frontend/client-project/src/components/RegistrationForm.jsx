import { useForm } from 'react-hook-form';
import { Building2 } from 'lucide-react';
import { useState } from 'react';

export function RegistrationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const onSubmit = (data) => {
    console.log('Registration data:', data);
    setIsSubmitted(true);
    // Here you would typically send the data to your backend
    setTimeout(() => {
      alert(`Successfully registered as ${data.role}!\n\nName: ${data.fullName}\nEmail: ${data.email}`);
      setIsSubmitted(false);
    }, 500);
  };

  return (
    <div className="w-full max-w-md bg-black rounded-lg shadow-lg p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="bg-amber-600 p-3 rounded-full">
            <Building2 className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-white mb-2">Register</h1>
        <p className="text-white">Create your real estate account</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-white mb-2">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            {...register('fullName', {
              required: 'Full name is required',
              minLength: {
                value: 2,
                message: 'Name must be at least 2 characters',
              },
              pattern: {
                value: /^[a-zA-Z\s]+$/,
                message: 'Name can only contain letters and spaces',
              },
            })}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 ${
              errors.fullName ? 'border-red-500' : 'border-white'
            }`}
            placeholder="Enter your full name"
          />
          {errors.fullName && (
            <p className="text-red-500 mt-1">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-white mb-2">
            Email
          </label>
          <input
            id="email"
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address',
              },
            })}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 ${
              errors.email ? 'border-red-500' : 'border-white'
            }`}
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-white mb-2">
            Password
          </label>
          <input
            id="password"
            type="password"
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 8,
                message: 'Password must be at least 8 characters',
              },
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
                message: 'Password must contain uppercase, lowercase, and number',
              },
            })}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.password ? 'border-red-500' : 'border-white'
            }`}
            placeholder="Enter your password"
          />
          {errors.password && (
            <p className="text-red-500 mt-1">{errors.password.message}</p>
          )}
        </div>

        {/* Role Selection */}
        <div>
          <label className="block text-white mb-3">Role</label>
          <div className="flex gap-6">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value="buyer"
                {...register('role', {
                  required: 'Please select a role',
                })}
                className="w-4 h-4 text-amber-600 border-white focus:ring-amber-500"
              />
              <span className="ml-2 text-white">Buyer</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                value="seller"
                {...register('role', {
                  required: 'Please select a role',
                })}
                className="w-4 h-4 text-amber-600 border-white focus:ring-amber-500"
              />
              <span className="ml-2 text-white">Seller</span>
            </label>
          </div>
          {errors.role && (
            <p className="text-red-500 mt-1">{errors.role.message}</p>
          )}
        </div>

        {/* Register Button */}
        <button
          type="submit"
          disabled={isSubmitted}
          className="w-full bg-amber-600 text-white py-3 rounded-lg hover:bg-amber-700 transition-colors disabled:bg-amber-400 disabled:cursor-not-allowed"
        >
          {isSubmitted ? 'Registering...' : 'Register'}
        </button>
      </form>

      {/* Login Link */}
      <div className="mt-6 text-center">
        <p className="text-white">
          Already registered?{' '}
          <a
            href="/login"
            className="text-amber-600 hover:text-amber-700 hover:underline"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
