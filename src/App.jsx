import { Routes, Route } from 'react-router-dom';
import HomeView from './views/HomeView.jsx';
import LoginView from './views/LoginView.jsx';
import RegisterView from './views/RegisterView.jsx';
import Header from './components/Header.jsx';

const App = () => (
  <>
    <Header />
    <Routes>
      <Route path="/" element={<HomeView />} />
      <Route path="/login" element={<LoginView />} />
      <Route path="/register" element={<RegisterView />} />
    </Routes>
  </>
);

export default App;