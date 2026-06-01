import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MailIcon,
  LockIcon,
  EyeIcon,
  EyeOffIcon,
  CheckCircle2 } from
'lucide-react';
import { LOGO_URL } from '../data';
interface SignInProps {
  onSignIn: () => void;
  onGoToSignUp: () => void;
}
export function SignIn({ onSignIn, onGoToSignUp }: SignInProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) onSignIn();
  };
  const features = [
  'Identify any plant instantly',
  'Track your plant care schedule',
  'Join a community of plant lovers'];

  return (
    <div className="min-h-screen bg-background lg:bg-white flex">
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-primary-dark to-primary-light p-12 flex-col justify-center items-center text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />
        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.6
          }}
          className="relative z-10 max-w-md">
          
          <img
            src={LOGO_URL}
            alt="PlantaCare"
            className="w-24 h-24 object-contain mb-6 bg-white/20 p-2 rounded-2xl backdrop-blur-sm" />
          
          <h1 className="text-5xl font-bold mb-4">PlantaCare</h1>
          <p className="text-xl text-white/90 mb-12">
            Your personal plant companion
          </p>
          <div className="space-y-4">
            {features.map((feature, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                delay: 0.2 + i * 0.1
              }}
              className="flex items-center gap-3">
              
                <CheckCircle2 className="w-6 h-6 text-white shrink-0" />
                <span className="text-lg">{feature}</span>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex flex-col items-center mb-10">
            <motion.img
              initial={{
                opacity: 0,
                y: -20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.6
              }}
              src={LOGO_URL}
              alt="PlantaCare"
              className="w-24 h-24 object-contain mb-4" />
            
            <h1 className="text-3xl font-bold text-primary-dark">PlantaCare</h1>
            <p className="text-gray-500 mt-1">Your plant companion</p>
          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.6,
              delay: 0.2
            }}
            className="bg-white lg:bg-transparent rounded-3xl lg:rounded-none p-8 lg:p-0 shadow-lg lg:shadow-none">
            
            <h2 className="text-2xl font-bold text-gray-800 mb-6 hidden lg:block">
              Welcome back
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 lg:bg-white rounded-2xl border border-gray-200 focus:outline-none focus:border-primary text-sm"
                  required />
                
              </div>
              <div className="relative">
                <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 bg-gray-50 lg:bg-white rounded-2xl border border-gray-200 focus:outline-none focus:border-primary text-sm"
                  required />
                
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  
                  {showPassword ?
                  <EyeOffIcon className="w-5 h-5" /> :

                  <EyeIcon className="w-5 h-5" />
                  }
                </button>
              </div>
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-dark text-white py-4 rounded-2xl font-semibold text-base transition-colors">
                
                Sign In
              </button>
            </form>
            <p className="mt-6 text-sm text-gray-500 text-center">
              Don't have an account?{' '}
              <button
                onClick={onGoToSignUp}
                className="text-primary font-semibold hover:underline">
                
                Sign Up
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    </div>);

}