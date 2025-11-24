import { useState } from 'react';
import { Page1Login } from './components/pages/Page1Login';
import { Page2Home } from './components/pages/Page2Home';
import { Page3Journey } from './components/pages/Page3Journey';
import { Page4Moment } from './components/pages/Page4Moment';
import { Page5Message } from './components/pages/Page5Message';
import { Page6Wish } from './components/pages/Page6Wish';
import { Page7Final } from './components/pages/Page7Final';
import { FloatingSparkles } from './components/FloatingSparkles';

export default function App() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage(2);
  };

  const navigateToPage = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white relative overflow-hidden">
      {/* Floating sparkles background effect */}
      <FloatingSparkles />
      
      <div className="relative z-10">
        {currentPage === 1 && <Page1Login onLogin={handleLogin} />}
        {currentPage === 2 && isAuthenticated && <Page2Home onNavigate={navigateToPage} />}
        {currentPage === 3 && isAuthenticated && <Page3Journey onBack={() => navigateToPage(2)} />}
        {currentPage === 4 && isAuthenticated && <Page4Moment onBack={() => navigateToPage(2)} />}
        {currentPage === 5 && isAuthenticated && <Page5Message onBack={() => navigateToPage(2)} />}
        {currentPage === 6 && isAuthenticated && <Page6Wish onBack={() => navigateToPage(2)} onNext={() => navigateToPage(7)} />}
        {currentPage === 7 && isAuthenticated && <Page7Final onBackHome={() => navigateToPage(2)} />}
      </div>
    </div>
  );
}