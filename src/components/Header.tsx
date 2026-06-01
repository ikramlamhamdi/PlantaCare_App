import React from 'react';
import {
  Menu,
  Home,
  Leaf,
  BookOpen,
  Users,
  ScanLine,
  ShoppingBag } from
'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { LOGO_URL, PROFILE_AVATAR } from '../data';
interface HeaderProps {
  onMenuClick: () => void;
  onCartClick: () => void;
}
export function Header({ onMenuClick, onCartClick }: HeaderProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const navItems = [
  {
    path: '/home',
    icon: Home,
    label: 'Home'
  },
  {
    path: '/my-plants',
    icon: Leaf,
    label: 'My Plants'
  },
  {
    path: '/scanner',
    icon: ScanLine,
    label: 'Scan'
  },
  {
    path: '/catalogue',
    icon: BookOpen,
    label: 'Catalogue'
  },
  {
    path: '/community',
    icon: Users,
    label: 'Community'
  }];

  return (
    <header className="flex justify-between items-center p-4 lg:px-8 bg-background sticky top-0 z-20 border-b border-gray-100">
      <button
        onClick={() => navigate('/home')}
        className="flex items-center gap-2">
        
        <img
          src={LOGO_URL}
          alt="PlantaCare Logo"
          className="w-10 h-10 object-contain" />
        
        <span className="font-bold text-primary-dark text-xl">PlantaCare</span>
      </button>

      <nav className="hidden lg:flex items-center gap-8">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex items-center gap-2 font-medium transition-colors ${isActive ? 'text-primary' : 'text-gray-500 hover:text-primary-light'}`}>
              
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>);

        })}
      </nav>

      <div className="flex items-center gap-2 lg:gap-3">
        <button
          onClick={onCartClick}
          className="relative p-2 rounded-full hover:bg-green-50 transition-colors"
          aria-label="Shopping cart">
          
          <ShoppingBag className="w-6 h-6 text-primary-dark" />
          {totalItems > 0 &&
          <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full min-w-[20px] h-5 px-1 flex items-center justify-center">
              {totalItems}
            </span>
          }
        </button>

        <button
          onClick={() => navigate('/profile')}
          className="hidden lg:block rounded-full overflow-hidden border-2 border-transparent hover:border-primary transition-colors"
          aria-label="Profile">
          
          <img
            src={PROFILE_AVATAR}
            alt="Profile"
            className="w-9 h-9 object-cover" />
          
        </button>

        <button
          onClick={onMenuClick}
          className="p-2 rounded-full hover:bg-green-50 transition-colors lg:hidden"
          aria-label="Open menu">
          
          <Menu className="w-6 h-6 text-primary-dark" />
        </button>
      </div>
    </header>);

}