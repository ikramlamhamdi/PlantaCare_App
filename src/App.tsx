import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './contexts/ToastContext';
import { CartProvider } from './contexts/CartContext';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';
import { Home } from './pages/Home';
import { MyPlants } from './pages/MyPlants';
import { Catalogue } from './pages/Catalogue';
import { CatalogueDetail } from './pages/CatalogueDetail';
import { Community } from './pages/Community';
import { Scanner } from './pages/Scanner';
import { Profile } from './pages/Profile';
import { Layout } from './components/Layout';

export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<'signin' | 'signup'>('signin');
  const handleLogout = () => {
    setIsAuthenticated(false);
    setAuthView('signin');
  };
  if (!isAuthenticated) {
    return (
      <ToastProvider>
        {authView === 'signup' ?
        <SignUp
          onSignUp={() => setIsAuthenticated(true)}
          onGoToSignIn={() => setAuthView('signin')} /> :


        <SignIn
          onSignIn={() => setIsAuthenticated(true)}
          onGoToSignUp={() => setAuthView('signup')} />

        }
      </ToastProvider>);

  }
  return (
    <ToastProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout onLogout={handleLogout} />}>
              <Route index element={<Navigate to="/home" replace />} />
              <Route path="home" element={<Home />} />
              <Route path="my-plants" element={<MyPlants />} />
              <Route path="catalogue" element={<Catalogue />} />
              <Route
                path="catalogue/:categoryId"
                element={<CatalogueDetail />} />
              
              <Route path="community" element={<Community />} />
              <Route path="scanner" element={<Scanner />} />
              <Route
                path="profile"
                element={<Profile onLogout={handleLogout} />} />
              
            </Route>
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </ToastProvider>);

}