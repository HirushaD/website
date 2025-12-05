import { useState, useEffect } from 'react';
import { Home } from './components/Home';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Blog } from './components/Blog';
import { Contact } from './components/Contact';
import { Login } from './components/Login';
import { UniversityProjects } from './components/UniversityProjects';
import { TimeManagement } from './components/TimeManagement';
import { Books } from './components/Books';
import { Navigation } from './components/Navigation';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');

  // Load authentication state from localStorage on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('auth');
    const storedUsername = localStorage.getItem('username');
    if (storedAuth === 'true' && storedUsername) {
      setIsAuthenticated(true);
      setUsername(storedUsername);
    }
  }, []);

  const handleLogin = (user: string) => {
    setIsAuthenticated(true);
    setUsername(user);
    localStorage.setItem('auth', 'true');
    localStorage.setItem('username', user);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    localStorage.removeItem('auth');
    localStorage.removeItem('username');
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'experience':
        return <Experience />;
      case 'education':
        return <Education />;
      case 'projects':
        return <Projects />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      case 'login':
        return isAuthenticated ? <Home /> : <Login onLogin={handleLogin} />;
      case 'university':
        return isAuthenticated ? <UniversityProjects /> : <Login onLogin={handleLogin} />;
      case 'time':
        return isAuthenticated ? <TimeManagement /> : <Login onLogin={handleLogin} />;
      case 'books':
        return isAuthenticated ? <Books /> : <Login onLogin={handleLogin} />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        isAuthenticated={isAuthenticated}
        username={username}
        onLogout={handleLogout}
      />
      <main className="max-w-6xl mx-auto px-4 py-8">
        {renderPage()}
      </main>
    </div>
  );
}