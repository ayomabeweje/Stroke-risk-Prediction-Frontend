import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import ReportFilters from '../components/reports/ReportFilters';
import ReportTable from '../components/reports/ReportTable';
import ReportSummary from '../components/reports/ReportSummary';
import { fetchPredictions } from '../services/api';

const Reports = () => {
  const { user } = useAuth();
  const [predictions, setPredictions] = useState([]);
  const [filteredPredictions, setFilteredPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
    minPercentage: '',
    maxPercentage: '',
    riskStatus: 'all' // all, at_risk, not_at_risk
  });

  // Fetch predictions on component mount
  useEffect(() => {
    const loadPredictions = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching predictions for:', user?.id)
        const data = await fetchPredictions(user.id);
        setPredictions(data);
        setFilteredPredictions(data);
      } catch (err) {
        setError('Failed to load predictions data');
        console.error('Error fetching predictions:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      loadPredictions();
    }
  }, [user]);

  // Apply filters whenever filters or predictions change
  useEffect(() => {
    let filtered = [...predictions];

    // Date filtering
    if (filters.dateFrom) {
      filtered = filtered.filter(p => 
        new Date(p.predicted_at) >= new Date(filters.dateFrom)
      );
    }
    if (filters.dateTo) {
      filtered = filtered.filter(p => 
        new Date(p.predicted_at) <= new Date(filters.dateTo + 'T23:59:59')
      );
    }

    // Percentage filtering
    if (filters.minPercentage !== '') {
      const minPercent = parseFloat(filters.minPercentage) / 100;
      filtered = filtered.filter(p => p.prediction_result >= minPercent);
    }
    if (filters.maxPercentage !== '') {
      const maxPercent = parseFloat(filters.maxPercentage) / 100;
      filtered = filtered.filter(p => p.prediction_result <= maxPercent);
    }

    // Risk status filtering
    if (filters.riskStatus !== 'all') {
      const atRisk = filters.riskStatus === 'at_risk';
      filtered = filtered.filter(p => p.at_risk === atRisk);
    }

    setFilteredPredictions(filtered);
  }, [filters, predictions]);

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleClearFilters = () => {
    setFilters({
      dateFrom: '',
      dateTo: '',
      minPercentage: '',
      maxPercentage: '',
      riskStatus: 'all'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading predictions data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <p className="font-medium">Error Loading Data</p>
            <p className="text-sm">{error}</p>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Prediction Reports</h1>
          <p className="mt-2 text-gray-600">
            View and analyze your stroke risk predictions over time
          </p>
        </div>

        {/* Summary Cards */}
        <ReportSummary 
          predictions={predictions} 
          filteredPredictions={filteredPredictions} 
        />

        {/* Filters */}
        <div className="mb-6">
          <ReportFilters 
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">
              Prediction History
              <span className="ml-2 text-sm text-gray-500">
                ({filteredPredictions.length} of {predictions.length} records)
              </span>
            </h2>
          </div>
          
          <ReportTable predictions={filteredPredictions} />
        </div>
      </div>
    </div>
  );
};

export default Reports;