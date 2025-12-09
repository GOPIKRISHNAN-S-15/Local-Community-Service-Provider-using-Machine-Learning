import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaEdit, FaTrash, FaUserShield, FaHome } from 'react-icons/fa';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProvider, setEditingProvider] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    service_type: '',
    email: '',
    phone: '',
    location: '',
    experience_years: 0,
    verified: false
  });

  const serviceTypes = ['Electrician', 'Plumber', 'Tutor', 'Driver', 'Carpenter', 'Cleaner', 'Gardener', 'Painter'];
  const chennaiLocations = ['T Nagar', 'Anna Nagar', 'Velachery', 'Adyar', 'Mylapore', 'Chromepet', 'Tambaram', 'Porur'];

  useEffect(() => {
    checkAuth();
    fetchProviders();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/check-auth', { withCredentials: true });
      if (!response.data.authenticated || !response.data.is_admin) {
        toast.error('Admin access required');
        navigate('/login');
      }
    } catch (error) {
      navigate('/login');
    }
  };

  const fetchProviders = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/providers');
      setProviders(response.data.providers || []);
    } catch (error) {
      toast.error('Failed to load providers');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingProvider) {
        await axios.put(`http://localhost:5000/api/providers/${editingProvider.id}`, formData, { withCredentials: true });
        toast.success('Provider updated successfully');
      } else {
        await axios.post('http://localhost:5000/api/providers', formData, { withCredentials: true });
        toast.success('Provider added successfully');
      }

      setShowAddModal(false);
      setEditingProvider(null);
      resetForm();
      fetchProviders();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this provider?')) {
      try {
        await axios.delete(`http://localhost:5000/api/providers/${id}`, { withCredentials: true });
        toast.success('Provider deleted successfully');
        fetchProviders();
      } catch (error) {
        toast.error('Failed to delete provider');
      }
    }
  };

  const handleEdit = (provider) => {
    setEditingProvider(provider);
    setFormData({
      name: provider.name,
      service_type: provider.service_type,
      email: provider.email,
      phone: provider.phone || '',
      location: provider.location || '',
      experience_years: provider.experience_years || 0,
      verified: provider.verified || false
    });
    setShowAddModal(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      service_type: '',
      email: '',
      phone: '',
      location: '',
      experience_years: 0,
      verified: false
    });
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/logout', {}, { withCredentials: true });
      localStorage.clear();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 py-8 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent flex items-center gap-2">
              <FaUserShield />
              Admin Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2">Manage Service Providers</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl font-bold hover:from-blue-600 hover:to-cyan-700 transition-all flex items-center gap-2"
            >
              <FaHome /> Home
            </button>
            <button
              onClick={() => { resetForm(); setEditingProvider(null); setShowAddModal(true); }}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-emerald-700 transition-all flex items-center gap-2"
            >
              <FaPlus /> Add Provider
            </button>
            <button
              onClick={handleLogout}
              className="px-6 py-3 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-xl font-bold hover:from-red-600 hover:to-rose-700 transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg transition-colors duration-300">
            <p className="text-gray-600 dark:text-gray-300">Total Providers</p>
            <p className="text-4xl font-bold text-purple-600">{providers.length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg transition-colors duration-300">
            <p className="text-gray-600 dark:text-gray-300">Verified</p>
            <p className="text-4xl font-bold text-green-600">{providers.filter(p => p.verified).length}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg transition-colors duration-300">
            <p className="text-gray-600 dark:text-gray-300">Service Types</p>
            <p className="text-4xl font-bold text-blue-600">{serviceTypes.length}</p>
          </div>
        </div>

        {/* Providers Table */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden transition-colors duration-300">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Name</th>
                  <th className="px-6 py-4 text-left">Service</th>
                  <th className="px-6 py-4 text-left">Email</th>
                  <th className="px-6 py-4 text-left">Phone</th>
                  <th className="px-6 py-4 text-left">Location</th>
                  <th className="px-6 py-4 text-left">Experience</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {providers.map((provider, index) => (
                  <tr key={provider.id} className={index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-700' : 'bg-white dark:bg-gray-800'}>
                    <td className="px-6 py-4 dark:text-gray-300">{provider.name}</td>
                    <td className="px-6 py-4 dark:text-gray-300">{provider.service_type}</td>
                    <td className="px-6 py-4 dark:text-gray-300">{provider.email}</td>
                    <td className="px-6 py-4 dark:text-gray-300">{provider.phone || 'N/A'}</td>
                    <td className="px-6 py-4 dark:text-gray-300">{provider.location || 'N/A'}</td>
                    <td className="px-6 py-4 dark:text-gray-300">{provider.experience_years} years</td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(provider)}
                          className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-all"
                        >
                          <FaEdit />
                        </button>
                        <button
                          onClick={() => handleDelete(provider.id)}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-all"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add/Edit Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto transition-colors duration-300"
            >
              <h2 className="text-2xl font-bold mb-6 dark:text-white">{editingProvider ? 'Edit Provider' : 'Add New Provider'}</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:border-purple-500 focus:outline-none"
                  />
                  <select
                    value={formData.service_type}
                    onChange={(e) => setFormData({ ...formData, service_type: e.target.value })}
                    required
                    className="px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:border-purple-500 focus:outline-none"
                  >
                    <option value="">Select Service Type</option>
                    {serviceTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:border-purple-500 focus:outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Phone (+91-XXXXXXXXXX)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:border-purple-500 focus:outline-none"
                  />
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:border-purple-500 focus:outline-none"
                  >
                    <option value="">Select Location</option>
                    {chennaiLocations.map(loc => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Experience (years)"
                    value={formData.experience_years}
                    onChange={(e) => setFormData({ ...formData, experience_years: parseInt(e.target.value) })}
                    min="0"
                    className="px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:border-purple-500 focus:outline-none"
                  />
                </div>

                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.verified}
                    onChange={(e) => setFormData({ ...formData, verified: e.target.checked })}
                    className="w-5 h-5"
                  />
                  <span className="dark:text-gray-300">Verified Provider</span>
                </label>

                <div className="flex gap-4 mt-6">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold hover:from-purple-700 hover:to-blue-700"
                  >
                    {editingProvider ? 'Update' : 'Add'} Provider
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowAddModal(false); setEditingProvider(null); resetForm(); }}
                    className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
