import React from 'react';

const ReportFilters = ({ filters, onFilterChange, onClearFilters }) => {
  const handleInputChange = (field, value) => {
    onFilterChange({ [field]: value });
  };

  const formatDateForInput = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toISOString().split('T')[0];
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  const getLastMonthDate = () => {
    const date = new Date();
    date.setMonth(date.getMonth() - 1);
    return date.toISOString().split('T')[0];
  };

  const handleQuickFilter = (type) => {
    const today = getTodayDate();
    const lastMonth = getLastMonthDate();
    
    switch (type) {
      case 'today':
        onFilterChange({ dateFrom: today, dateTo: today });
        break;
      case 'last_week':
        const lastWeek = new Date();
        lastWeek.setDate(lastWeek.getDate() - 7);
        onFilterChange({ 
          dateFrom: lastWeek.toISOString().split('T')[0], 
          dateTo: today 
        });
        break;
      case 'last_month':
        onFilterChange({ dateFrom: lastMonth, dateTo: today });
        break;
      case 'high_risk':
        onFilterChange({ minPercentage: '50', riskStatus: 'at_risk' });
        break;
      case 'low_risk':
        onFilterChange({ maxPercentage: '30', riskStatus: 'not_at_risk' });
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Filters</h3>
        <button
          onClick={onClearFilters}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          Clear All Filters
        </button>
      </div>

      {/* Quick Filters */}
      <div className="mb-6">
        <p className="text-sm font-medium text-gray-700 mb-2">Quick Filters:</p>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleQuickFilter('today')}
            className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200"
          >
            Today
          </button>
          <button
            onClick={() => handleQuickFilter('last_week')}
            className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200"
          >
            Last Week
          </button>
          <button
            onClick={() => handleQuickFilter('last_month')}
            className="px-3 py-1 text-xs bg-blue-100 text-blue-700 rounded-full hover:bg-blue-200"
          >
            Last Month
          </button>
          <button
            onClick={() => handleQuickFilter('high_risk')}
            className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-full hover:bg-red-200"
          >
            High Risk Only
          </button>
          <button
            onClick={() => handleQuickFilter('low_risk')}
            className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full hover:bg-green-200"
          >
            Low Risk Only
          </button>
        </div>
      </div>

      {/* Detailed Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Date From */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date From
          </label>
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => handleInputChange('dateFrom', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Select start date"
          />
        </div>

        {/* Date To */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date To
          </label>
          <input
            type="date"
            value={filters.dateTo}
            onChange={(e) => handleInputChange('dateTo', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Select end date"
          />
        </div>

        {/* Min Percentage */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Min Risk % 
          </label>
          <input
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={filters.minPercentage}
            onChange={(e) => handleInputChange('minPercentage', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., 20"
          />
        </div>

        {/* Max Percentage */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Max Risk %
          </label>
          <input
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={filters.maxPercentage}
            onChange={(e) => handleInputChange('maxPercentage', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., 80"
          />
        </div>

        {/* Risk Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Risk Status
          </label>
          <select
            value={filters.riskStatus}
            onChange={(e) => handleInputChange('riskStatus', e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="all">All Predictions</option>
            <option value="at_risk">At Risk Only</option>
            <option value="not_at_risk">Not At Risk Only</option>
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {(filters.dateFrom || filters.dateTo || filters.minPercentage || filters.maxPercentage || filters.riskStatus !== 'all') && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-sm font-medium text-gray-700 mb-2">Active Filters:</p>
          <div className="flex flex-wrap gap-2">
            {filters.dateFrom && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                From: {filters.dateFrom}
                <button
                  onClick={() => handleInputChange('dateFrom', '')}
                  className="ml-1 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            )}
            {filters.dateTo && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                To: {filters.dateTo}
                <button
                  onClick={() => handleInputChange('dateTo', '')}
                  className="ml-1 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            )}
            {filters.minPercentage && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Min: {filters.minPercentage}%
                <button
                  onClick={() => handleInputChange('minPercentage', '')}
                  className="ml-1 text-green-600 hover:text-green-800"
                >
                  ×
                </button>
              </span>
            )}
            {filters.maxPercentage && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Max: {filters.maxPercentage}%
                <button
                  onClick={() => handleInputChange('maxPercentage', '')}
                  className="ml-1 text-green-600 hover:text-green-800"
                >
                  ×
                </button>
              </span>
            )}
            {filters.riskStatus !== 'all' && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                {filters.riskStatus === 'at_risk' ? 'At Risk' : 'Not At Risk'}
                <button
                  onClick={() => handleInputChange('riskStatus', 'all')}
                  className="ml-1 text-purple-600 hover:text-purple-800"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportFilters;