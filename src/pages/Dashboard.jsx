import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <motion.div 
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
      <p className="mt-2 text-gray-600">Welcome, {user.email}</p>
      
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900">Risk Assessment</h3>
            <p className="mt-1 text-sm text-gray-500">Complete your profile to get a stroke risk assessment.</p>
            <button className="mt-3 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-md text-sm">
              Start Assessment
            </button>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900">Health Metrics</h3>
            <p className="mt-1 text-sm text-gray-500">Track your key health indicators over time.</p>
            <button className="mt-3 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-md text-sm">
              View Metrics
            </button>
          </div>
        </div>
        
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg font-medium text-gray-900">Recommendations</h3>
            <p className="mt-1 text-sm text-gray-500">Personalized health recommendations based on your data.</p>
            <button className="mt-3 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-md text-sm">
              See Recommendations
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;