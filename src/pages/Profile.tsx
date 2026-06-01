import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Edit2,
  Save,
  Leaf,
  MessageCircle,
  Users,
  LogOut,
  Bell,
  Moon,
  Globe,
  Lock,
  X } from
'lucide-react';
import { useToast } from '../contexts/ToastContext';
interface ProfileProps {
  onLogout: () => void;
}
export function Profile({ onLogout }: ProfileProps) {
  const { showToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [userData, setUserData] = useState({
    name: 'Sara ben rais',
    email: 'sara.benrais@email.com',
    phone: '+1 (555) 123-4567',
    location: 'Casablanca, Ma',
    bio: 'Plant enthusiast and urban gardener. Love sharing tips and learning from the community!'
  });
  const [editData, setEditData] = useState(userData);
  const handleSave = () => {
    setUserData(editData);
    setIsEditing(false);
    showToast('Profile updated successfully!', 'success');
  };
  const handleCancel = () => {
    setEditData(userData);
    setIsEditing(false);
  };
  const stats = [
  {
    icon: Leaf,
    label: 'Plants',
    value: 5
  },
  {
    icon: MessageCircle,
    label: 'Posts',
    value: 12
  },
  {
    icon: Users,
    label: 'Followers',
    value: 48
  }];

  return (
    <div className="px-4 lg:px-8 py-2 pb-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: -20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="relative bg-gradient-to-br from-primary-dark to-primary-light rounded-3xl p-8 mb-6 text-white overflow-hidden">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <img
              src="sara.jpeg"
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-white mb-4" />
            
            <h2 className="text-2xl font-bold mb-1">{userData.name}</h2>
            <p className="text-white/80 text-sm mb-3">{userData.email}</p>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Leaf className="w-4 h-4" />
              <span className="text-sm font-medium">Plant Lover</span>
            </div>
          </div>
        </motion.div>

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
            delay: 0.1
          }}
          className="grid grid-cols-3 gap-3 lg:gap-4 mb-6">
          
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-4 text-center shadow-md">
                
                <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>);

          })}
        </motion.div>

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
            delay: 0.2
          }}
          className="bg-white rounded-3xl p-6 shadow-md mb-6">
          
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">
              Personal Information
            </h3>
            {isEditing ?
            <div className="flex gap-2">
                <button
                onClick={handleCancel}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Cancel">
                
                  <X className="w-5 h-5 text-gray-500" />
                </button>
                <button
                onClick={handleSave}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium">
                
                  <Save className="w-4 h-4" />
                  Save
                </button>
              </div> :

            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full hover:bg-primary hover:text-white transition-colors text-sm font-medium">
              
                <Edit2 className="w-4 h-4" />
                Edit
              </button>
            }
          </div>

          <div className="space-y-4">
            {(
            [
            {
              key: 'name',
              label: 'Name',
              type: 'text'
            },
            {
              key: 'email',
              label: 'Email',
              type: 'email'
            },
            {
              key: 'phone',
              label: 'Phone',
              type: 'tel'
            },
            {
              key: 'location',
              label: 'Location',
              type: 'text'
            }] as
            const).
            map((field) =>
            <div key={field.key}>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  {field.label}
                </label>
                {isEditing ?
              <input
                type={field.type}
                value={editData[field.key]}
                onChange={(e) =>
                setEditData({
                  ...editData,
                  [field.key]: e.target.value
                })
                }
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary" /> :


              <p className="text-gray-800 font-medium">
                    {userData[field.key]}
                  </p>
              }
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Bio
              </label>
              {isEditing ?
              <textarea
                value={editData.bio}
                onChange={(e) =>
                setEditData({
                  ...editData,
                  bio: e.target.value
                })
                }
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-primary resize-none" /> :


              <p className="text-gray-800">{userData.bio}</p>
              }
            </div>
          </div>
        </motion.div>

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
            delay: 0.3
          }}
          className="bg-white rounded-3xl p-6 shadow-md mb-6">
          
          <h3 className="text-lg font-bold text-gray-800 mb-4">Settings</h3>
          <div className="space-y-1">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800 font-medium">Notifications</span>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full relative transition-colors ${notifications ? 'bg-primary' : 'bg-gray-200'}`}
                aria-label="Toggle notifications">
                
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifications ? 'right-1' : 'left-1'}`} />
                
              </button>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800 font-medium">Dark Mode</span>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-6 rounded-full relative transition-colors ${darkMode ? 'bg-primary' : 'bg-gray-200'}`}
                aria-label="Toggle dark mode">
                
                <div
                  className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${darkMode ? 'right-1' : 'left-1'}`} />
                
              </button>
            </div>
            

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800 font-medium">Language</span>
              </div>
              <span className="text-gray-500 text-sm">English</span>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800 font-medium">Privacy</span>
              </div>
              <span className="text-gray-500 text-sm">Public</span>
            </div>
          </div>
        </motion.div>

        <motion.button
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.4
          }}
          whileTap={{
            scale: 0.98
          }}
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 text-white py-4 rounded-2xl font-semibold transition-colors">
          
          <LogOut className="w-5 h-5" />
          Log Out
        </motion.button>
      </div>
    </div>);

}