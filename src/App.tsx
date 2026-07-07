import { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ServicesProvider, useServices } from './hooks/useServices';
import { ToastProvider } from './hooks/useToast';
import HomePage from './pages/HomePage';
import CalendarPage from './pages/CalendarPage';
import ListPage from './pages/ListPage';
import BottomNav from './components/BottomNav';
import FloatingButton from './components/FloatingButton';
import RegisterSheet from './components/RegisterSheet';
import ToastHost from './components/ToastHost';
import DemoBanner from './components/DemoBanner';
import { HomeSkeleton } from './components/Skeleton';

function Shell() {
  const { loading } = useServices();
  const [registerOpen, setRegisterOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F6F8]">
      {/* mobile-app-like centered column */}
      <div className="relative mx-auto min-h-screen w-full max-w-app bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.02)]">
        {loading ? (
          <HomeSkeleton />
        ) : (
          <>
            <DemoBanner />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/calendar" element={<CalendarPage />} />
              <Route path="/list" element={<ListPage onRegister={() => setRegisterOpen(true)} />} />
            </Routes>
            <FloatingButton onClick={() => setRegisterOpen(true)} />
            <BottomNav />
            <RegisterSheet open={registerOpen} onClose={() => setRegisterOpen(false)} />
          </>
        )}
      </div>
      <ToastHost />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <ServicesProvider>
        <HashRouter>
          <Shell />
        </HashRouter>
      </ServicesProvider>
    </ToastProvider>
  );
}
