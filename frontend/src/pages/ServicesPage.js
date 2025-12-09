import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope, FaCheckCircle, FaFilter } from 'react-icons/fa';
import { getProviders, getServiceTypes } from '../api';
import { toast } from 'react-toastify';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import Select from '../components/Select';
import Skeleton from '../components/Skeleton';
import useDebounce from '../hooks/useDebounce';

const ServicesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [providers, setProviders] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedService, setSelectedService] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  // Debounced filters
  const debouncedService = useDebounce(selectedService, 500);
  const debouncedLocation = useDebounce(selectedLocation, 500);
  const debouncedMinRating = useDebounce(minRating, 500);

  useEffect(() => {
    // Check if service type is in URL
    const params = new URLSearchParams(location.search);
    const serviceType = params.get('type');
    if (serviceType) {
      setSelectedService(serviceType);
    }

    fetchServiceTypes();
    fetchProviders();
  }, [location]);

  useEffect(() => {
    fetchProviders();
  }, [debouncedService, debouncedLocation, debouncedMinRating]);

  const fetchServiceTypes = async () => {
    try {
      const response = await getServiceTypes();
      setServiceTypes(response.data.service_types || []);
    } catch (error) {
      console.error('Error fetching service types:', error);
    }
  };

  const fetchProviders = async () => {
    setLoading(true);
    try {
      const params = {};
      if (debouncedService) params.service_type = debouncedService;
      if (debouncedLocation) params.location = debouncedLocation;
      if (debouncedMinRating > 0) params.min_rating = debouncedMinRating;

      const response = await getProviders(params);
      setProviders(response.data.providers || []);
    } catch (error) {
      toast.error('Failed to load providers');
      console.error('Error fetching providers:', error);
    } finally {
      setLoading(false);
    }
  };

  const getReliabilityColor = (score) => {
    if (score === 'Highly Reliable') return 'text-green-600 bg-green-100';
    if (score === 'Moderately Reliable') return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const locations = [...new Set(providers.map(p => p.location).filter(Boolean))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Browse Service Providers
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Find verified and reliable professionals in your area
          </p>
        </motion.div>

        {/* Filter Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2 dark:text-white">
              <FaFilter className="text-purple-600" />
              Filters
            </h2>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="primary"
              size="small"
              className="md:hidden"
            >
              {showFilters ? 'Hide' : 'Show'} Filters
            </Button>
          </div>

          <div className={`grid md:grid-cols-3 gap-4 ${showFilters ? 'block' : 'hidden md:grid'}`}>
            {/* Service Type Filter */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Service Type
              </label>
              <Select
                id="serviceType"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                options={[{ value: '', label: 'All Services' }, ...serviceTypes.map(type => ({ value: type, label: type }))]}
              />
            </div>

            {/* Location Filter */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Location
              </label>
              <Select
                id="location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                options={[{ value: '', label: 'All Locations' }, ...locations.map(loc => ({ value: loc, label: loc }))]}
              />
            </div>

            {/* Rating Filter */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Minimum Rating
              </label>
              <Select
                id="minRating"
                value={minRating}
                onChange={(e) => setMinRating(parseFloat(e.target.value))}
                options={[
                  { value: 0, label: 'All Ratings' },
                  { value: 3, label: '3+ Stars' },
                  { value: 4, label: '4+ Stars' },
                  { value: 4.5, label: '4.5+ Stars' }
                ]}
              />
            </div>
          </div>

          {/* Clear Filters */}
          {(selectedService || selectedLocation || minRating > 0) && (
            <Button
              onClick={() => {
                setSelectedService('');
                setSelectedLocation('');
                setMinRating(0);
              }}
              variant="outline"
              size="small"
              className="mt-4"
            >
              Clear All Filters
            </Button>
          )}
        </motion.div>

        {/* Results Count */}
        <div className="mb-6 text-gray-600 dark:text-gray-300">
          <p className="text-lg">
            Found <span className="font-bold text-purple-600">{providers.length}</span> providers
          </p>
        </div>

        {/* Providers Grid */}
        {loading ? (
          <div className="text-center py-20">
            <LoadingSpinner size="lg" />
            <p className="mt-4 text-gray-600">Loading providers...</p>
          </div>
        ) : providers.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-white dark:bg-gray-800 rounded-2xl shadow-lg"
          >
            <p className="text-2xl text-gray-600 dark:text-gray-300">No providers found matching your criteria</p>
            <p className="text-gray-500 mt-2">Try adjusting your filters</p>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {providers.map((provider, index) => (
              <motion.div
                key={provider.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <Card hoverEffect={true}>
                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-6 text-white -m-6 mb-6 rounded-t-2xl">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold">{provider.name}</h3>
                      {provider.verified && (
                        <FaCheckCircle className="text-yellow-300 text-xl" title="Verified" />
                      )}
                    </div>
                    <p className="text-purple-100 text-lg">{provider.service_type}</p>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={i < Math.floor(provider.rating) ? 'text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                    <span className="font-bold text-lg dark:text-white">{provider.rating?.toFixed(1)}</span>
                    <span className="text-gray-500 dark:text-gray-400">({provider.total_jobs} jobs)</span>
                  </div>

                  {/* Reliability Badge */}
                  {provider.reliability_score && (
                    <div className="mb-3">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getReliabilityColor(provider.reliability_score)}`}>
                        {provider.reliability_score}
                      </span>
                    </div>
                  )}

                  {/* Location */}
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 mb-2">
                    <FaMapMarkerAlt className="text-purple-500" />
                    <span>{provider.location}</span>
                  </div>

                  {/* Experience */}
                  <div className="text-gray-600 dark:text-gray-300 mb-3">
                    <span className="font-semibold">{provider.experience_years}</span> years experience
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                    <div className="bg-green-50 p-2 rounded-lg text-center">
                      <p className="text-green-600 font-bold">{(provider.completion_rate * 100)?.toFixed(0)}%</p>
                      <p className="text-gray-600 dark:text-gray-800 text-xs">Completion</p>
                    </div>
                    <div className="bg-blue-50 p-2 rounded-lg text-center">
                      <p className="text-blue-600 font-bold">{provider.response_time?.toFixed(1)}h</p>
                      <p className="text-gray-600 dark:text-gray-800 text-xs">Response Time</p>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300 mb-4">
                    {provider.phone && (
                      <div className="flex items-center gap-2">
                        <FaPhone className="text-purple-500" />
                        <span>{provider.phone}</span>
                      </div>
                    )}
                    {provider.email && (
                      <div className="flex items-center gap-2">
                        <FaEnvelope className="text-purple-500" />
                        <span className="truncate">{provider.email}</span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/provider/${provider.id}`);
                      }}
                      variant="outline"
                      size="small"
                      className="flex-1"
                    >
                      View Details
                    </Button>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/booking/${provider.id}`);
                      }}
                      variant="success"
                      size="small"
                      className="flex-1"
                    >
                      Book Now
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ServicesPage;
