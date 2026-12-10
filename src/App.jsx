import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Routes, Route } from 'react-router-dom';
import HomeView from './views/HomeView.jsx';
import LoginView from './views/LoginView.jsx';
import RegisterView from './views/RegisterView.jsx';
import Header from './components/Header.jsx';
import { fetchMe } from './store/authSlice.js';
import { getToken } from './api/client.js';

const App = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  useEffect(() => {
    // Boot hydration: token survived in localStorage but user state didn't
    // (Redux is memory-only). Prove the token + load the profile.
    if (getToken() && !user) {
      dispatch(fetchMe());
    }
  }, []); // run once at boot

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/login" element={<LoginView />} />
        <Route path="/register" element={<RegisterView />} />
      </Routes>
    </>
  );
};

export default App;