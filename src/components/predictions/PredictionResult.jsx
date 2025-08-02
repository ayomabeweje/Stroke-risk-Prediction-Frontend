import { 
  CheckCircle, 
  AlertTriangle, 
  Heart, 
  Activity,
  TrendingUp,
  Shield
} from 'lucide-react';

const PredictionResult = ({ result, params }) => {
  if (!result) return null;

  const riskPercentage = result.probability * 100;
  
  // More detailed risk categorization for stroke
  const getRiskLevel = (percentage) => {
    if (percentage >= 70) return "Very High Risk";
    if (percentage >= 50) return "High Risk";
    if (percentage >= 30) return "Moderate Risk";
    if (percentage >= 15) return "Low-Moderate Risk";
    return "Low Risk";
  };

  const riskLevel = getRiskLevel(riskPercentage);
  
  const riskConfig = {
    "Very High Risk": {
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      icon: AlertTriangle,
      iconColor: "text-red-500"
    },
    "High Risk": {
      color: "text-red-500",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      icon: AlertTriangle,
      iconColor: "text-red-400"
    },
    "Moderate Risk": {
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      icon: TrendingUp,
      iconColor: "text-orange-400"
    },
    "Low-Moderate Risk": {
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      borderColor: "border-yellow-200",
      icon: Activity,
      iconColor: "text-yellow-500"
    },
    "Low Risk": {
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      icon: Shield,
      iconColor: "text-green-500"
    }
  };

  const config = riskConfig[riskLevel];
  const RiskIcon = config.icon;

  const getRecommendations = (level, percentage) => {
    if (percentage >= 70) {
      return [
        "Seek immediate medical consultation",
        "Discuss stroke prevention strategies with your doctor",
        "Consider comprehensive cardiovascular screening",
        "Monitor blood pressure regularly",
        "Follow a heart-healthy lifestyle immediately"
      ];
    }
    if (percentage >= 50) {
      return [
        "Schedule an appointment with your healthcare provider",
        "Discuss stroke risk factors and prevention",
        "Consider lifestyle modifications",
        "Monitor blood pressure and heart health",
        "Follow up regularly with medical care"
      ];
    }
    if (percentage >= 30) {
      return [
        "Consult with your doctor about your risk factors",
        "Focus on heart-healthy lifestyle changes",
        "Regular exercise and balanced diet",
        "Monitor blood pressure periodically",
        "Stay aware of stroke warning signs"
      ];
    }
    if (percentage >= 15) {
      return [
        "Maintain healthy lifestyle habits",
        "Regular physical activity and good nutrition",
        "Be aware of stroke risk factors",
        "Periodic health check-ups",
        "Continue monitoring your health"
      ];
    }
    return [
      "Continue maintaining healthy habits",
      "Regular exercise and balanced diet",
      "Stay informed about stroke prevention",
      "Routine health screenings as recommended",
      "Keep up the good work with your health!"
    ];
  };

  const recommendations = getRecommendations(riskLevel, riskPercentage);

  return (
    <div className="space-y-6">
      {/* Main Result Card */}
      <div className={`p-6 rounded-lg border-2 ${config.borderColor} ${config.bgColor}`}>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Heart className="text-red-500 mr-3" size={24} />
            <h2 className="text-xl font-semibold text-gray-800">Stroke Risk Assessment</h2>
          </div>
          <RiskIcon className={config.iconColor} size={24} />
        </div>

        <div className="text-center mb-6">
          <div className={`text-6xl font-bold mb-2 ${config.color}`}>
            {riskPercentage.toFixed(1)}%
          </div>
          <div className={`text-xl font-semibold mb-2 ${config.color}`}>
            {riskLevel}
          </div>
          <p className="text-gray-600">
            Estimated stroke risk based on your health parameters
          </p>
        </div>

        {/* Risk Meter */}
        <div className="mb-6">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Low</span>
            <span>Moderate</span>
            <span>High</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className={`h-3 rounded-full transition-all duration-1000 ${
                riskPercentage >= 70 ? 'bg-red-600' :
                riskPercentage >= 50 ? 'bg-red-500' :
                riskPercentage >= 30 ? 'bg-orange-500' :
                riskPercentage >= 15 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${Math.max(riskPercentage, 5)}%` }}
            ></div>
          </div>
        </div>

        {/* Risk Interpretation */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-2">What does this mean?</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            {riskPercentage >= 70 && "Your assessment indicates a very high stroke risk. This requires immediate medical attention and comprehensive evaluation."}
            {riskPercentage >= 50 && riskPercentage < 70 && "Your assessment shows elevated stroke risk factors. It's important to consult with healthcare professionals for proper evaluation and prevention strategies."}
            {riskPercentage >= 30 && riskPercentage < 50 && "Your assessment indicates moderate stroke risk. Consider lifestyle modifications and regular health monitoring."}
            {riskPercentage >= 15 && riskPercentage < 30 && "Your assessment shows some stroke risk factors present. Maintaining healthy habits and regular check-ups are recommended."}
            {riskPercentage < 15 && "Your assessment indicates relatively low stroke risk based on the evaluated factors. Continue maintaining healthy lifestyle habits."}
          </p>
        </div>
      </div>

      {/* Recommendations Card */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <Activity className="mr-2 text-blue-500" size={20} />
          Personalized Recommendations
        </h3>
        <ul className="space-y-2">
          {recommendations.map((recommendation, index) => (
            <li key={index} className="flex items-start">
              <CheckCircle className="text-green-500 mr-2 mt-0.5 flex-shrink-0" size={16} />
              <span className="text-gray-700 text-sm">{recommendation}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Assessment Parameters */}
      {result.parameters && (
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Assessment Based On:</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Age:</span>
              <span className="font-medium">{result.parameters.age} years</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">High Blood Pressure:</span>
              <span className={`font-medium ${result.parameters.high_blood_pressure ? 'text-red-600' : 'text-green-600'}`}>
                {result.parameters.high_blood_pressure ? 'Yes' : 'No'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Cold Hands/Feet:</span>
              <span className={`font-medium ${result.parameters.cold_hands_feet ? 'text-orange-600' : 'text-green-600'}`}>
                {result.parameters.cold_hands_feet ? 'Yes' : 'No'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Snoring/Sleep Apnea:</span>
              <span className={`font-medium ${result.parameters.snoring_sleep_apnea ? 'text-orange-600' : 'text-green-600'}`}>
                {result.parameters.snoring_sleep_apnea ? 'Yes' : 'No'}
              </span>
            </div>
            <div className="flex justify-between col-span-2">
              <span className="text-gray-600">Chest Pain:</span>
              <span className={`font-medium ${result.parameters.chest_pain ? 'text-red-600' : 'text-green-600'}`}>
                {result.parameters.chest_pain ? 'Yes' : 'No'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Completion Status */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <div className="flex items-center">
          <CheckCircle className="text-blue-500 mr-3" size={20} />
          <div>
            <p className="font-medium text-blue-800">Assessment Completed</p>
            <p className="text-sm text-blue-600">
              Your stroke risk assessment has been generated based on the provided health parameters.
            </p>
          </div>
        </div>
      </div>

      {/* Medical Disclaimer */}
      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
        <div className="flex items-start">
          <AlertTriangle className="text-yellow-600 mr-2 mt-0.5 flex-shrink-0" size={20} />
          <div className="text-sm">
            <p className="font-medium text-yellow-800 mb-1">Important Reminder</p>
            <p className="text-yellow-700">
              This assessment is for informational purposes only and should not replace professional medical advice. 
              Always consult with qualified healthcare providers for proper diagnosis, treatment, and medical decisions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionResult;