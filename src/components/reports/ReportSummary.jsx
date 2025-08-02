import React from 'react';

const ReportSummary = ({ predictions, filteredPredictions }) => {
  // Calculate statistics
  const totalPredictions = predictions.length;
  const filteredTotal = filteredPredictions.length;
  const atRiskCount = filteredPredictions.filter(p => p.at_risk).length;
  const notAtRiskCount = filteredTotal - atRiskCount;
  
  // Calculate average risk score
  const averageRisk = filteredTotal > 0 
    ? filteredPredictions.reduce((sum, p) => sum + p.prediction_result, 0) / filteredTotal
    : 0;

  // Calculate highest and lowest risk scores
  const riskScores = filteredPredictions.map(p => p.prediction_result);
  const highestRisk = riskScores.length > 0 ? Math.max(...riskScores) : 0;
  const lowestRisk = riskScores.length > 0 ? Math.min(...riskScores) : 0;

  // Calculate percentage of at-risk predictions
  const atRiskPercentage = filteredTotal > 0 ? (atRiskCount / filteredTotal) * 100 : 0;

  // Get most recent prediction date
  const mostRecentDate = filteredPredictions.length > 0 
    ? new Date(Math.max(...filteredPredictions.map(p => new Date(p.predicted_at))))
    : null;

  const formatPercentage = (value) => (value * 100).toFixed(1) + '%';
  
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const StatCard = ({ title, value, subtitle, icon, color = 'blue' }) => {
    const colorClasses = {
      blue: 'bg-blue-50 text-blue-600',
      green: 'bg-green-50 text-green-600',
      red: 'bg-red-50 text-red-600',
      yellow: 'bg-yellow-50 text-yellow-600',
      purple: 'bg-purple-50 text-purple-600',
      gray: 'bg-gray-50 text-gray-600'
    };

    return (
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className={`inline-flex items-center justify-center p-3 rounded-md ${colorClasses[color]}`}>
                <span className="text-2xl">{icon}</span>
              </div>
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
                <dd className="text-lg font-semibold text-gray-900">{value}</dd>
                {subtitle && (
                  <dd className="text-sm text-gray-500">{subtitle}</dd>
                )}
              </dl>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="mb-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Predictions"
          value={filteredTotal.toLocaleString()}
          subtitle={totalPredictions !== filteredTotal ? `of ${totalPredictions} total` : null}
          icon="📊"
          color="blue"
        />
        
        <StatCard
          title="High Risk Predictions"
          value={atRiskCount.toLocaleString()}
          subtitle={`${atRiskPercentage.toFixed(1)}% of predictions`}
          icon="⚠️"
          color="red"
        />
        
        <StatCard
          title="Low Risk Predictions"
          value={notAtRiskCount.toLocaleString()}
          subtitle={`${(100 - atRiskPercentage).toFixed(1)}% of predictions`}
          icon="✅"
          color="green"
        />
        
        <StatCard
          title="Average Risk Score"
          value={formatPercentage(averageRisk)}
          subtitle={filteredTotal > 0 ? `Range: ${formatPercentage(lowestRisk)} - ${formatPercentage(highestRisk)}` : 'No data'}
          icon="📈"
          color="purple"
        />
      </div>

      {/* Additional Stats Row */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mt-5">
        <StatCard
          title="Highest Risk Score"
          value={formatPercentage(highestRisk)}
          subtitle="Maximum recorded risk"
          icon="🔴"
          color="red"
        />
        
        <StatCard
          title="Lowest Risk Score"
          value={formatPercentage(lowestRisk)}
          subtitle="Minimum recorded risk"
          icon="🟢"
          color="green"
        />
        
        <StatCard
          title="Most Recent Prediction"
          value={formatDate(mostRecentDate)}
          subtitle={mostRecentDate ? `${Math.floor((new Date() - mostRecentDate) / (1000 * 60 * 60 * 24))} days ago` : 'No predictions'}
          icon="📅"
          color="gray"
        />
      </div>

      {/* Risk Distribution Visualization */}
      {filteredTotal > 0 && (
        <div className="mt-5 bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Risk Distribution</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">High Risk ({formatPercentage(0.5)}+)</span>
                <span className="font-medium text-red-600">{atRiskCount} predictions</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-red-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${atRiskPercentage}%` }}
                ></div>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Low Risk (&lt;{formatPercentage(0.5)})</span>
                <span className="font-medium text-green-600">{notAtRiskCount} predictions</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${100 - atRiskPercentage}%` }}
                ></div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between text-sm text-gray-500">
                <span>Risk Level Distribution</span>
                <span>{filteredTotal} total predictions</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportSummary;