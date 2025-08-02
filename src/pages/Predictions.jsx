import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Info, Shield, Activity } from 'lucide-react';
import HealthParametersInput from '../components/predictions/HealthParametersInput';
import PredictionResult from '../components/predictions/PredictionResult';
import { makePrediction } from '../services/api';

const Predictions = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmitParameters = async (formData) => {
    setIsLoading(true);
    setError(null);

    try {
      const requestData = {
        user_id: user?.id || 1,
        age: parseInt(formData.age),
        high_blood_pressure: formData.highBloodPressure,
        cold_hands_feet: formData.coldHandsFeet,
        snoring_sleep_apnea: formData.snoringSleepApnea,
        chest_pain: formData.chestPain,
      };

      console.log('Sending prediction request:', requestData);

      const data = await makePrediction(requestData);

      setPredictionResult({
        probability: data.prediction_result,
        prediction: data.at_risk ? 1 : 0,
        id: Date.now(),
        parameters: requestData,
        predicted_at: data.predicted_at,
      });
    } catch (err) {
      console.error('Error making prediction:', err);
      setError('Unable to connect to the prediction service. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Activity className="text-blue-600 mr-3" size={32} />
            <h1 className="text-3xl font-bold text-gray-800">Health Risk Assessment</h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Get insights into your health risk based on key symptoms and age factors. 
            Our AI-powered assessment provides personalized health predictions.
          </p>
        </div>

        {/* Medical Disclaimer */}
        <div className="bg-white p-6 rounded-lg border-l-4 border-blue-500 shadow-sm mb-8 max-w-4xl mx-auto">
          <div className="flex items-start">
            <Shield className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Important Medical Disclaimer</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                This prediction tool is based on machine learning algorithms and is intended for educational purposes only. 
                It should <strong>never replace professional medical advice, diagnosis, or treatment</strong>. 
                Always consult with qualified healthcare providers for proper medical evaluation and care.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="lg:sticky lg:top-8 h-fit">
              <HealthParametersInput 
                onSubmit={handleSubmitParameters}
                isLoading={isLoading}
              />
            </div>

            {/* Results */}
            <div>
              {predictionResult && (
                <PredictionResult result={predictionResult} />
              )}

              {!predictionResult && !isLoading && (
                <div className="bg-white p-8 rounded-lg shadow-md text-center">
                  <Info className="text-gray-400 mx-auto mb-4" size={48} />
                  <h3 className="text-lg font-medium text-gray-600 mb-2">
                    Ready for Assessment
                  </h3>
                  <p className="text-gray-500">
                    Fill out the health parameters form to get your personalized risk assessment.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mt-6 max-w-4xl mx-auto">
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
              <div className="flex items-center">
                <Info className="mr-2 flex-shrink-0" size={20} />
                <div>
                  <p className="font-medium">Connection Error</p>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Predictions;
