import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/layout/Header';
import ScrollToTop from './components/common/ScrollToTop';
import Footer from './components/layout/Footer';
import ErrorBoundary from './components/common/ErrorBoundary';
import { routes } from './routes';
import { PortfolioProvider } from './context/PortfolioContext';

function App() {
  return (
    <PortfolioProvider>
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            <ErrorBoundary>
              <Routes>
                {routes.map((route) => (
                  <Route key={route.path} path={route.path} element={<route.element />} />
                ))}
              </Routes>
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </Router>
    </PortfolioProvider>
  );
}

export default App;
