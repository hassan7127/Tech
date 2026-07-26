import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login/Login';
import Dashboard from './pages/Dashboard/Dashboard';
import Contact from './pages/Contact/Contact';
import Talk from './pages/Talk_Form/Talk';
import Comment from './pages/Comment/Comment';
import Services from './pages/AdminService/AdminService'

function App() {
  const token = localStorage.getItem('token');

  const PrivateRoute = ({ children }) => token ? children : <Navigate to="/login" />;

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact/>}/>
        <Route path='/comment' element={<Comment/>}/>
        <Route path='/talk' element={<Talk/>}/>
        <Route path='services' element={<Services/>}/>
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
