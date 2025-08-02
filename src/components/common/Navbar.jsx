import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { motion } from 'framer-motion';
import {
  Home,
  User,
  LogOut,
  LogIn,
  UserPlus,
  Settings,
  BarChart2,
  MessageSquare,
  LineChart
} from 'lucide-react';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path ? 'bg-gray-800 text-white' : '';

  return (
    <nav className="bg-black text-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <Link to="/" className="flex items-center text-xl font-bold">
              <Home className="mr-2" size={24} />
              Stroke Prediction System
            </Link>
          </motion.div>

          {isAuthenticated ? (
            <div className="flex space-x-2">
              <Link
                to="/"
                className={`flex items-center px-3 py-2 rounded hover:bg-gray-700 transition-colors ${isActive('/')}`}
              >
                <Home className="mr-2" size={18} />
                Home
              </Link>
              <Link
                to="/predictions"
                className={`flex items-center px-3 py-2 rounded hover:bg-gray-700 transition-colors ${isActive('/predictions')}`}
              >
                <BarChart2 className="mr-2" size={18} />
                Predictions
              </Link>
              <Link
                to="/reports"
                className={`flex items-center px-3 py-2 rounded hover:bg-gray-700 transition-colors ${isActive('/reports')}`}
              >
                <LineChart className="mr-2" size={18} />
                Reports
              </Link>
              <button
                onClick={logout}
                className="flex items-center px-3 py-2 rounded hover:bg-gray-700 transition-colors"
              >
                <LogOut className="mr-2" size={18} />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex space-x-4">
              <Link
                to="/login"
                className="flex items-center px-3 py-2 rounded hover:bg-gray-700 transition-colors"
              >
                <LogIn className="mr-2" size={18} />
                Login
              </Link>
              <Link
                to="/register"
                className="flex items-center px-3 py-2 rounded hover:bg-gray-700 transition-colors"
              >
                <UserPlus className="mr-2" size={18} />
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
