import React, { useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Gallery from './components/Gallery';
import Feed from './components/Feed';
import ImageView from './components/ImageView';
import { useUserStore } from './store/userStore';
import { cn } from './lib/utils';

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUserStore();
  // const { user } = "abhinav";
  

  
  const state = location.state;
  const backgroundLocation = state?.backgroundLocation;

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans text-gray-900">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Header */}
        <header className="h-16 border-b border-gray-200 flex items-center justify-between px-4 md:px-8 bg-white/80 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-2" onClick={() => navigate('/')} role="button">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white text-lg font-bold">R</div>
            <h1 className="text-xl font-bold tracking-tight">Realtime Gallery</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <p className="text-sm font-medium text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-500">Logged in</p>
            </div>
            <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-white font-bold shadow-sm ring-2 ring-white", user.color)}>
              {user.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto scroll-smooth">
          <Routes location={backgroundLocation || location}>
            <Route path="/" element={<Gallery />} />
            <Route path="/image/:id" element={<Gallery />} />
          </Routes>
        </main>
      </div>

      {/* Right Sidebar - Feed */}
      <div className="hidden lg:block w-80 xl:w-96 h-full border-l border-gray-200 bg-gray-50/50">
        <Feed />
      </div>

      {/* Modal Routes */}
      {backgroundLocation && (
        <Routes>
          <Route path="/image/:id" element={<ImageView />} />
        </Routes>
      )}
      
      {/* Handle direct access to /image/:id without state (e.g. refresh) */}
      {!backgroundLocation && (
          <Routes>
              <Route path="/image/:id" element={<ImageView />} />
          </Routes>
      )}
    </div>
  );
}
