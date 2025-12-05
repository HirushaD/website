import { Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isAuthenticated: boolean;
  username?: string;
  onLogout?: () => void;
}

export function Navigation({ currentPage, onNavigate, isAuthenticated, username, onLogout }: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const publicNavItems = [
    { id: 'home', label: 'Home' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'projects', label: 'Projects' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  const privateNavItems = [
    { id: 'university', label: 'University Projects' },
    { id: 'time', label: 'Time Tracking' },
    { id: 'books', label: 'Books' },
  ];

  const navItems = isAuthenticated 
    ? [...publicNavItems, ...privateNavItems]
    : publicNavItems;

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => handleNavigate('home')}
            className="text-gray-900 hover:text-yellow-600 transition-colors"
          >
            My Portfolio
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`transition-colors ${
                  currentPage === item.id
                    ? 'text-yellow-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            {!isAuthenticated ? (
              <button
                onClick={() => handleNavigate('login')}
                className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Login
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-gray-700">Hi, {username}</span>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`block w-full text-left px-4 py-2 transition-colors ${
                  currentPage === item.id
                    ? 'text-yellow-600 bg-yellow-50'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            {!isAuthenticated ? (
              <button
                onClick={() => handleNavigate('login')}
                className="w-full text-left px-4 py-2 text-yellow-600 hover:bg-yellow-50"
              >
                Login
              </button>
            ) : (
              <div className="px-4 py-2 border-t border-gray-200 mt-2 pt-2">
                <p className="text-gray-700 mb-2">Logged in as {username}</p>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}