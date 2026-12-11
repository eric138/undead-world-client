import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import GameView from './views/GameView.jsx';
import LoginView from './views/LoginView.jsx';
import RegisterView from './views/RegisterView.jsx';
import Header from './components/Header.jsx';
import RequireAuth from './components/RequireAuth.jsx';
import ChatDrawer from './components/ChatDrawer.jsx';
import { fetchMe } from './store/authSlice.js';
import { getToken } from './api/client.js';

const App = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    // Boot hydration: token survived in localStorage but user state didn't
    // (Redux is memory-only). Prove the token + load the profile.
    if (getToken() && !user) {
      dispatch(fetchMe());
    }
  }, []); // run once at boot

  return (
    <>
      <Header onOpenChat={() => setChatOpen(true)} />
      <Routes>
        <Route
          path='/'
          element={
            <RequireAuth>
              <GameView />
            </RequireAuth>
          }
        />
        <Route path="/login" element={<LoginView />} />
        <Route path="/register" element={<RegisterView />} />
      </Routes>
      <ChatDrawer open={chatOpen} onClose={() => setChatOpen(false)} />
    </>
  );
};

export default App;