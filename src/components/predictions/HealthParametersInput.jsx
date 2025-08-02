import { useState } from 'react';
import { 
  User, 
  Heart, 
  Snowflake, 
  Volume2, 
  AlertTriangle,
  Activity
} from 'lucide-react';

const HealthParametersInput = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    age: '',
    highBloodPressure: false,
    coldHandsFeet: false,
    snoringSleepApnea: false,
    chestPain: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const healthParameters = [
    {
      name: 'highBloodPressure',
      label: 'High Blood Pressure',
      icon: Heart,
      color: 'text-red-500',
      bgColor: 'bg-red-50',
      description: 'Do you have high blood pressure or hypertension?'
    },
    {
      name: 'coldHandsFeet',
      label: 'Cold Hands/Feet',
      icon: Snowflake,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      description: 'Do you frequently experience cold hands or feet?'
    },
    {
      name: 'snoringSleepApnea',
      label: 'Snoring / Sleep Apnea',
      icon: Volume2,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      description: 'Do you snore regularly or have sleep apnea?'
    },
    {
      name: 'chestPain',
      label: 'Chest Pain',
      icon: AlertTriangle,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      description: 'Do you experience chest pain or discomfort?'
    }
  ];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-6">
        <Activity className="text-blue-600 mr-3" size={24} />
        <h2 className="text-xl font-semibold text-gray-800">Health Assessment</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Age Input */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="flex items-center mb-3">
            <User className="text-gray-600 mr-2" size={20} />
            <label htmlFor="age" className="text-sm font-medium text-gray-700">
              Age
            </label>
          </div>
          <input
            type="number"
            id="age"
            name="age"
            min="0"
            max="120"
            value={formData.age}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your age"
          />
        </div>

        {/* Health Parameters */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Health Symptoms</h3>
          {healthParameters.map((param) => {
            const IconComponent = param.icon;
            const isChecked = formData[param.name];
            
            return (
              <div
                key={param.name}
                className={`relative p-4 rounded-lg border-2 transition-all duration-200 ${
                  isChecked 
                    ? `${param.bgColor} border-current ${param.color}` 
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <label className="flex items-start space-x-3 cursor-pointer">
                  <div className="flex-shrink-0 mt-1">
                    <input
                      type="checkbox"
                      name={param.name}
                      checked={isChecked}
                      onChange={handleChange}
                      className="w-5 h-5 rounded border-2 border-gray-300 text-blue-600 focus:ring-blue-500 focus:ring-2"
                    />
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex items-center space-x-2 mb-1">
                      <IconComponent 
                        size={20} 
                        className={isChecked ? param.color : 'text-gray-400'}
                      />
                      <span className={`font-medium ${
                        isChecked ? 'text-gray-800' : 'text-gray-600'
                      }`}>
                        {param.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">
                      {param.description}
                    </p>
                  </div>
                </label>
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-blue-400 disabled:to-blue-500 text-white font-semibold py-3 px-4 rounded-md transition-all duration-200 flex items-center justify-center space-x-2 shadow-md hover:shadow-lg"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Activity size={20} />
              <span>Get Health Prediction</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default HealthParametersInput;