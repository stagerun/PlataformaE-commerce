import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Settings, ShoppingBag, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

function UserMenu({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleProfileClick = () => {
    navigate('/profile');
    setIsOpen(false);
  };

  const handleOrdersClick = () => {
    navigate('/orders');
    setIsOpen(false);
  };

  const handleSettingsClick = () => {
    navigate('/profile');
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 text-secondary-700 hover:text-primary-600 transition-colors"
      >
        <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center">
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="h-8 w-8 rounded-full object-cover"
            />
          ) : (
            <User className="h-4 w-4 text-primary-600" />
          )}
        </div>
        <span className="hidden sm:block text-sm font-medium">{user.name}</span>
        <ChevronDown className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-secondary-200 py-1 z-50">
          <div className="px-4 py-2 border-b border-secondary-100">
            <p className="text-sm font-medium text-secondary-900">{user.name}</p>
            <p className="text-xs text-secondary-500">{user.email}</p>
          </div>
          
          <button
            onClick={handleProfileClick}
            className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 transition-colors"
          >
            <User className="h-4 w-4" />
            <span>Meu Perfil</span>
          </button>
          
          <button
            onClick={handleOrdersClick}
            className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Meus Pedidos</span>
          </button>
          
          <button
            onClick={handleSettingsClick}
            className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-50 transition-colors"
          >
            <Settings className="h-4 w-4" />
            <span>Configurações</span>
          </button>

          {user.role === 'admin' && (
            <Link
              to="/admin/dashboard"
              className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-primary-600 hover:bg-primary-50 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              <Settings className="h-4 w-4" />
              <span>Admin</span>
            </Link>
          )}
          
          <div className="border-t border-secondary-100 mt-1">
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-error-600 hover:bg-error-50 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Sair</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
