import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, X, Save, Calendar, User, Phone, Scale, Baby, FileText, Clock } from 'lucide-react';

const PICUPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [picuPatients, setPICUPatients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingPatient, setEditingPatient] = useState(null);
  const [formData, setFormData] = useState({
    admissionNo: '',
    patientName: '',
    mobileNumber: '',
    age: '',
    type: '',
    status: '',
    weight: '',
    maturity: '',
    prematurity: '',
    caseType: '',
    babyAge: ''
  });

  // Load PICU patients from localStorage on component mount
  useEffect(() => {
    loadPICUPatients();
  }, []);

  const loadPICUPatients = () => {
    try {
      const storedPatients = localStorage.getItem('picuPatients');
      if (storedPatients) {
        setPICUPatients(JSON.parse(storedPatients));
      }
    } catch (error) {
      console.log('No existing PICU data found:', error);
    }
  };

  // Get admission numbers that are assigned to PICU department
  const getPICUAdmissionNumbers = () => {
    try {
      const storedPatients = localStorage.getItem('admissionPatients');
      if (storedPatients) {
        const allPatients = JSON.parse(storedPatients);
        return allPatients
          .filter(patient => patient.department === 'PICU' && patient.status === 'assigned')
          .map(patient => ({
            value: patient.admissionNo,
            label: patient.admissionNo,
            patientName: patient.patientName,
            phoneNumber: patient.phoneNumber,
            age: patient.age
          }));
      }
    } catch (error) {
      console.log('Error loading admission numbers:', error);
    }
    return [];
  };

  const handleAdmissionChange = (admissionNo) => {
    const admissionData = getPICUAdmissionNumbers().find(adm => adm.value === admissionNo);
    if (admissionData) {
      setFormData({
        ...formData,
        admissionNo,
        patientName: admissionData.patientName,
        mobileNumber: admissionData.phoneNumber,
        age: admissionData.age
      });
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const patientData = {
      id: editingPatient ? editingPatient.id : Date.now().toString(),
      picuNo: `PICU-${String(picuPatients.length + 1).padStart(3, '0')}`,
      ...formData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    let updatedPatients;
    if (editingPatient) {
      updatedPatients = picuPatients.map(p => 
        p.id === editingPatient.id ? patientData : p
      );
    } else {
      updatedPatients = [...picuPatients, patientData];
    }

    setPICUPatients(updatedPatients);
    localStorage.setItem('picuPatients', JSON.stringify(updatedPatients));
    
    setShowForm(false);
    setEditingPatient(null);
    resetForm();
  };

  const handleEdit = (patient) => {
    setEditingPatient(patient);
    setFormData({
      admissionNo: patient.admissionNo,
      patientName: patient.patientName,
      mobileNumber: patient.mobileNumber,
      age: patient.age,
      type: patient.type,
      status: patient.status,
      weight: patient.weight,
      maturity: patient.maturity,
      prematurity: patient.prematurity,
      caseType: patient.caseType,
      babyAge: patient.babyAge
    });
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      admissionNo: '',
      patientName: '',
      mobileNumber: '',
      age: '',
      type: '',
      status: '',
      weight: '',
      maturity: '',
      prematurity: '',
      caseType: '',
      babyAge: ''
    });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingPatient(null);
    resetForm();
  };

  const filteredPatients = picuPatients.filter(patient =>
    patient.admissionNo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.patientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.picuNo?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.mobileNumber?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-3 space-y-4 md:p-6 bg-gray-50 min-h-[75vh]">
      {/* Header with Add Button */}
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">PICU Management</h1>
          <p className="text-gray-600">Manage Pediatric Intensive Care Unit patients</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add PICU Patient
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by admission number, patient name, PICU number, or mobile number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* PICU Patients Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="overflow-auto" style={{ maxHeight: 'calc(100vh - 300px)' }}>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Action</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Admission No.</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">PICU No</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Type</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Mother Name</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Mobile Number</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Status</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Weight</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Maturity</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Prematurity</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Case Type</th>
                <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase bg-gray-50 border-b-2 border-gray-200">Age</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPatients.length > 0 ? (
                filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap">
                      <button
                        onClick={() => handleEdit(patient)}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm text-white bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">
                      {patient.admissionNo}
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-blue-600 whitespace-nowrap">
                      {patient.picuNo}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                        patient.type === 'Inborn' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {patient.type}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      {patient.patientName}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      {patient.mobileNumber}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                        patient.status === 'Maturity' ? 'bg-purple-100 text-purple-800' : 'bg-pink-100 text-pink-800'
                      }`}>
                        {patient.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      {patient.weight} kg
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      {patient.maturity}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      {patient.prematurity}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      {patient.caseType}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
                      {patient.babyAge}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="12" className="px-4 py-8 text-center text-gray-500">
                    <Baby className="mx-auto mb-2 w-12 h-12 text-gray-300" />
                    <p className="text-lg font-medium text-gray-900">
                      {searchQuery ? 'No PICU patients found matching your search' : 'No PICU patients added yet'}
                    </p>
                    <p className="text-sm">
                      {searchQuery ? 'Try different search terms' : 'Click "Add PICU Patient" to get started'}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div className="overflow-y-auto fixed inset-0 z-50 flex justify-center items-center p-4 bg-black bg-opacity-50 transition-opacity duration-300">
          <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-xl animate-scale-in">
            <div className="flex justify-between items-center p-4 border-b border-gray-200 md:p-6">
              <h2 className="text-xl font-bold text-gray-900">
                {editingPatient ? 'Edit PICU Patient' : 'Add New PICU Patient'}
              </h2>
              <button
                onClick={handleCancel}
                className="text-gray-400 rounded-full p-1 hover:text-gray-600 hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-4 md:p-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Admission No */}
                <div className="md:col-span-2">
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    <Calendar className="w-4 h-4" />
                    Admission No. *
                  </label>
                  <select
                    value={formData.admissionNo}
                    onChange={(e) => handleAdmissionChange(e.target.value)}
                    required
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Admission No.</option>
                    {getPICUAdmissionNumbers().map(adm => (
                      <option key={adm.value} value={adm.value}>
                        {adm.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Patient Name */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    <User className="w-4 h-4" />
                    Patient Name/Mother Name
                  </label>
                  <input
                    type="text"
                    value={formData.patientName}
                    readOnly
                    className="px-3 py-2 w-full bg-gray-100 rounded-lg border border-gray-300 text-gray-700"
                  />
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    <Phone className="w-4 h-4" />
                    Mobile Number
                  </label>
                  <input
                    type="text"
                    value={formData.mobileNumber}
                    readOnly
                    className="px-3 py-2 w-full bg-gray-100 rounded-lg border border-gray-300 text-gray-700"
                  />
                </div>

                {/* Age */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    <Clock className="w-4 h-4" />
                    Age
                  </label>
                  <input
                    type="text"
                    value={formData.age}
                    readOnly
                    className="px-3 py-2 w-full bg-gray-100 rounded-lg border border-gray-300 text-gray-700"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    <Baby className="w-4 h-4" />
                    Type *
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleInputChange('type', e.target.value)}
                    required
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Type</option>
                    <option value="Inborn">Inborn</option>
                    <option value="Outborn">Outborn</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    <FileText className="w-4 h-4" />
                    Status *
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => handleInputChange('status', e.target.value)}
                    required
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Status</option>
                    <option value="Maturity">Maturity</option>
                    <option value="Prematurity">Prematurity</option>
                  </select>
                </div>

                {/* Weight */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    <Scale className="w-4 h-4" />
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.weight}
                    onChange={(e) => handleInputChange('weight', e.target.value)}
                    required
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter weight in kg"
                  />
                </div>

                {/* Maturity */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    Maturity
                  </label>
                  <input
                    type="text"
                    value={formData.maturity}
                    onChange={(e) => handleInputChange('maturity', e.target.value)}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter maturity details"
                  />
                </div>

                {/* Prematurity */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    Prematurity
                  </label>
                  <input
                    type="text"
                    value={formData.prematurity}
                    onChange={(e) => handleInputChange('prematurity', e.target.value)}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter prematurity details"
                  />
                </div>

                {/* Case Type */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    Case Type
                  </label>
                  <input
                    type="text"
                    value={formData.caseType}
                    onChange={(e) => handleInputChange('caseType', e.target.value)}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter case type"
                  />
                </div>

                {/* Baby Age */}
                <div>
                  <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                    Baby Age
                  </label>
                  <input
                    type="text"
                    value={formData.babyAge}
                    onChange={(e) => handleInputChange('babyAge', e.target.value)}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter baby age"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 justify-end mt-6 sm:flex-row">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-4 py-2 w-full font-medium text-gray-700 bg-gray-100 rounded-lg transition-colors hover:bg-gray-200 sm:w-auto"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-4 py-2 w-full font-medium text-white bg-blue-600 rounded-lg transition-colors hover:bg-blue-700 sm:w-auto"
                >
                  <Save className="w-4 h-4" />
                  {editingPatient ? 'Update Patient' : 'Save Patient'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
};

export default PICUPage;