import React, { useState, useEffect } from 'react';
import { Plus, X, Edit2, Save, UserCheck } from 'lucide-react';

const DischargePatient = () => {
  const [patients, setPatients] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [modalError, setModalError] = useState('');
  const [formData, setFormData] = useState({
    patientName: '',
    admissionNo: '',
    dischargeDate: '',
    dischargeTime: '',
    dischargeType: 'Normal',
    dischargeNotes: '',
    followUpDate: ''
  });

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = () => {
    try {
      const storedPatients = localStorage.getItem('dischargePatients');
      if (storedPatients) {
        setPatients(JSON.parse(storedPatients));
      }
    } catch (error) {
      console.log('No existing data found:', error);
    }
  };

  const saveToStorage = (updatedPatients) => {
    try {
      localStorage.setItem('dischargePatients', JSON.stringify(updatedPatients));
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  };

  const formatDateForDisplay = (dateString) => {
    if (!dateString) return 'N/A';
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.patientName || !formData.admissionNo || !formData.dischargeDate || !formData.dischargeTime) {
      setModalError('Please fill all required fields marked with *');
      return;
    }

    const newPatient = {
      id: Date.now(),
      ...formData,
      timestamp: new Date().toISOString()
    };

    const updatedPatients = [newPatient, ...patients];
    setPatients(updatedPatients);
    saveToStorage(updatedPatients);
    
    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      patientName: '',
      admissionNo: '',
      dischargeDate: '',
      dischargeTime: '',
      dischargeType: 'Normal',
      dischargeNotes: '',
      followUpDate: ''
    });
    setModalError('');
  };

  const handleEdit = (id) => {
    setEditingId(id);
  };

  const handleSaveEdit = (id) => {
    setEditingId(null);
    saveToStorage(patients);
  };

  const handleEditChange = (id, field, value) => {
    setPatients(prev => prev.map(patient => 
      patient.id === id ? { ...patient, [field]: value } : patient
    ));
  };

  const EditableField = ({ label, value, onChange, type = 'text' }) => (
    <div className="flex justify-between items-center">
      <span className="text-gray-600">{label}:</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="px-2 py-1 w-1/2 text-right font-medium text-gray-900 border border-gray-300 rounded"
      />
    </div>
  );

  return (
    <div className="p-3 space-y-4 md:p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col gap-3 justify-between items-start sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Discharge Patient
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage patient discharge records
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex gap-2 items-center justify-center px-4 py-2.5 w-full text-white bg-blue-600 rounded-lg shadow-sm transition-colors hover:bg-blue-700 sm:w-auto"
        >
          <Plus className="w-5 h-5" />
          Add Discharge
        </button>
      </div>

      {/* Desktop Table View */}
      <div className="hidden overflow-x-auto bg-white rounded-lg border border-gray-200 shadow-sm md:block">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Patient Name</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Admission No</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Discharge Date</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Discharge Time</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Discharge Type</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Follow Up Date</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {patients.length > 0 ? (
              patients.map((patient) => (
                <tr key={patient.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === patient.id ? (
                      <input
                        type="text"
                        value={patient.patientName}
                        onChange={(e) => handleEditChange(patient.id, 'patientName', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{patient.patientName}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-700 whitespace-nowrap">
                    {patient.admissionNo}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === patient.id ? (
                      <input
                        type="date"
                        value={patient.dischargeDate}
                        onChange={(e) => handleEditChange(patient.id, 'dischargeDate', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{formatDateForDisplay(patient.dischargeDate)}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === patient.id ? (
                      <input
                        type="time"
                        value={patient.dischargeTime}
                        onChange={(e) => handleEditChange(patient.id, 'dischargeTime', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{patient.dischargeTime}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === patient.id ? (
                      <select
                        value={patient.dischargeType}
                        onChange={(e) => handleEditChange(patient.id, 'dischargeType', e.target.value)}
                        className="px-2 py-1 border border-gray-300 rounded"
                      >
                        <option value="Normal">Normal</option>
                        <option value="LAMA">LAMA</option>
                        <option value="Absconded">Absconded</option>
                        <option value="Death">Death</option>
                      </select>
                    ) : (
                      <span className="text-gray-900">{patient.dischargeType}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === patient.id ? (
                      <input
                        type="date"
                        value={patient.followUpDate}
                        onChange={(e) => handleEditChange(patient.id, 'followUpDate', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{formatDateForDisplay(patient.followUpDate)}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === patient.id ? (
                      <button
                        onClick={() => handleSaveEdit(patient.id)}
                        className="flex gap-1 items-center px-3 py-1.5 text-white bg-green-600 rounded-lg shadow-sm hover:bg-green-700"
                      >
                        <Save className="w-4 h-4" />
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(patient.id)}
                        className="flex gap-1 items-center px-3 py-1.5 text-white bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                  <UserCheck className="mx-auto mb-2 w-12 h-12 text-gray-300" />
                  <p className="text-lg font-medium text-gray-900">No discharge records yet</p>
                  <p className="text-sm">Click "Add Discharge" to get started</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="space-y-3 md:hidden">
        {patients.length > 0 ? (
          patients.map((patient) => (
            <div key={patient.id} className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="text-xs font-medium text-blue-600 mb-1">
                    {patient.admissionNo}
                  </div>
                  {editingId === patient.id ? (
                    <input
                      type="text"
                      value={patient.patientName}
                      onChange={(e) => handleEditChange(patient.id, 'patientName', e.target.value)}
                      className="px-2 py-1 w-full text-sm font-semibold text-gray-900 border border-gray-300 rounded"
                    />
                  ) : (
                    <h3 className="text-sm font-semibold text-gray-900">
                      {patient.patientName}
                    </h3>
                  )}
                </div>
                {editingId === patient.id ? (
                  <button
                    onClick={() => handleSaveEdit(patient.id)}
                    className="flex flex-shrink-0 gap-1 items-center px-2 py-1 text-xs text-white bg-green-600 rounded-lg shadow-sm"
                  >
                    <Save className="w-3 h-3" />
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(patient.id)}
                    className="flex flex-shrink-0 gap-1 items-center px-2 py-1 text-xs text-white bg-blue-600 rounded-lg shadow-sm"
                  >
                    <Edit2 className="w-3 h-3" />
                    Edit
                  </button>
                )}
              </div>
              
              {editingId === patient.id ? (
                <div className="space-y-2 text-xs">
                  <EditableField
                    label="Discharge Date"
                    value={patient.dischargeDate}
                    onChange={(e) => handleEditChange(patient.id, 'dischargeDate', e.target.value)}
                    type="date"
                  />
                  <EditableField
                    label="Discharge Time"
                    value={patient.dischargeTime}
                    onChange={(e) => handleEditChange(patient.id, 'dischargeTime', e.target.value)}
                    type="time"
                  />
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Type:</span>
                    <select
                      value={patient.dischargeType}
                      onChange={(e) => handleEditChange(patient.id, 'dischargeType', e.target.value)}
                      className="px-2 py-1 w-1/2 text-right font-medium text-gray-900 border border-gray-300 rounded"
                    >
                      <option value="Normal">Normal</option>
                      <option value="LAMA">LAMA</option>
                      <option value="Absconded">Absconded</option>
                      <option value="Death">Death</option>
                    </select>
                  </div>
                  <EditableField
                    label="Follow Up"
                    value={patient.followUpDate}
                    onChange={(e) => handleEditChange(patient.id, 'followUpDate', e.target.value)}
                    type="date"
                  />
                </div>
              ) : (
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Discharge Date:</span>
                    <span className="font-medium text-gray-900">{formatDateForDisplay(patient.dischargeDate)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Discharge Time:</span>
                    <span className="font-medium text-gray-900">{patient.dischargeTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-medium text-gray-900">{patient.dischargeType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Follow Up:</span>
                    <span className="font-medium text-gray-900">{formatDateForDisplay(patient.followUpDate)}</span>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="p-8 text-center bg-white rounded-lg border border-gray-200 shadow-sm">
            <UserCheck className="mx-auto mb-2 w-12 h-12 text-gray-300" />
            <p className="text-sm font-medium text-gray-900">No discharge records yet</p>
            <p className="text-xs text-gray-600">Click "Add Discharge" to get started</p>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="overflow-y-auto fixed inset-0 z-50 flex justify-center items-center p-4 bg-black bg-opacity-50">
          <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-xl animate-scale-in">
            <div className="flex justify-between items-center p-4 border-b border-gray-200 md:p-6">
              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Add Discharge Record</h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="text-gray-400 rounded-full p-1 hover:text-gray-600 hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="p-4 md:p-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Patient Name *
                  </label>
                  <input
                    type="text"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Admission No *
                  </label>
                  <input
                    type="text"
                    name="admissionNo"
                    value={formData.admissionNo}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Discharge Date *
                  </label>
                  <input
                    type="date"
                    name="dischargeDate"
                    value={formData.dischargeDate}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Discharge Time *
                  </label>
                  <input
                    type="time"
                    name="dischargeTime"
                    value={formData.dischargeTime}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Discharge Type *
                  </label>
                  <select
                    name="dischargeType"
                    value={formData.dischargeType}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Normal">Normal</option>
                    <option value="LAMA">LAMA (Leave Against Medical Advice)</option>
                    <option value="Absconded">Absconded</option>
                    <option value="Death">Death</option>
                  </select>
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Follow Up Date
                  </label>
                  <input
                    type="date"
                    name="followUpDate"
                    value={formData.followUpDate}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Discharge Notes
                  </label>
                  <textarea
                    name="dischargeNotes"
                    value={formData.dischargeNotes}
                    onChange={handleInputChange}
                    rows="3"
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {modalError && (
                <div className="p-3 mt-4 text-sm text-red-700 bg-red-100 rounded-lg">
                  {modalError}
                </div>
              )}
              
              <div className="flex flex-col gap-3 justify-end mt-6 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="px-4 py-2 w-full font-medium text-gray-700 bg-gray-100 rounded-lg transition-colors hover:bg-gray-200 sm:w-auto"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-4 py-2 w-full font-medium text-white bg-blue-600 rounded-lg transition-colors hover:bg-blue-700 sm:w-auto"
                >
                  Save Record
                </button>
              </div>
            </div>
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

export default DischargePatient;