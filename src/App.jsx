import { Routes, Route } from 'react-router-dom';
import MobileWrapper from './components/Layout/MobileWrapper';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

function App() {
  return (
    <MobileWrapper>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account" element={<Profile />} />
      </Routes>
    </MobileWrapper>
  )
}

export default App;
