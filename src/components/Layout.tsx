import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { BottomNav } from './BottomNav';
import { ProfileSidebar } from './ProfileSidebar';
import { CartModal } from './CartModal';
import { useCart } from '../contexts/CartContext';
interface LayoutProps {
  onLogout: () => void;
}
export function Layout({ onLogout }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { setIsCartOpen } = useCart();
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header
        onMenuClick={() => setIsSidebarOpen(true)}
        onCartClick={() => setIsCartOpen(true)} />
      
      <main className="flex-1 pb-24 lg:pb-8">
        <Outlet />
      </main>
      <BottomNav />
      <ProfileSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        userName="Sarah"
        onLogout={onLogout} />
      
      <CartModal />
    </div>);

}