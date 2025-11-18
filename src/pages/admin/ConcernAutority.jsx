import React, { useState, useEffect } from 'react';
import { Plus, X, Edit2, Save, Shield } from 'lucide-react';

const ConcernAuthority = () => {
  const [records, setRecords] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [modalError, setModalError] = useState('');
  const [formData, setFormData] = useState({
    patientName: '',
    admissionNo: '',
    authorityName: '',
    department: '',
    concernDate: '',
    concernTime: '',
    status: 'Pending',
    remarks: '',
    priority: 'Normal'
  });

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const result = await window.storage.get('concernAuthority');
      if (result && result.value) {
        setRecords(JSON.parse(result.value));
      }
    } catch (error) {
      console.log('No existing data found');
    }
  };

  const saveToStorage = async (updatedRecords) => {
    try {
      await window.storage.set('concernAuthority', JSON.stringify(updatedRecords));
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

  const handleSubmit = async () => {
    if (!formData.patientName || !formData.admissionNo || !formData.authorityName || !formData.concernDate) {
      setModalError('Please fill all required fields marked with *');
      return;
    }

    const newRecord = {
      id: Date.now(),
      ...formData,
      timestamp: new Date().toISOString()
    };

    const updatedRecords = [newRecord, ...records];
    setRecords(updatedRecords);
    await saveToStorage(updatedRecords);
    
    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      patientName: '',
      admissionNo: '',
      authorityName: '',
      department: '',
      concernDate: '',
      concernTime: '',
      status: 'Pending',
      remarks: '',
      priority: 'Normal'
    });
    setModalError('');
  };

  const handleEdit = (id) => {
    setEditingId(id);
  };

  const handleSaveEdit = async (id) => {
    setEditingId(null);
    await saveToStorage(records);
  };

  const handleEditChange = (id, field, value) => {
    setRecords(prev => prev.map(record => 
      record.id === id ? { ...record, [field]: value } : record
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'text-yellow-600 bg-yellow-50';
      case 'Approved': return 'text-green-600 bg-green-50';
      case 'Rejected': return 'text-red-600 bg-red-50';
      case 'In Progress': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-600 bg-red-50';
      case 'Normal': return 'text-blue-600 bg-blue-50';
      case 'Low': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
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
            Concern Authority
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage authority concerns for discharge patients
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex gap-2 items-center justify-center px-4 py-2.5 w-full text-white bg-blue-600 rounded-lg shadow-sm transition-colors hover:bg-blue-700 sm:w-auto"
        >
          <Plus className="w-5 h-5" />
          Add Concern
        </button>
      </div>

      {/* Desktop Table View */}
      <div className="hidden overflow-x-auto bg-white rounded-lg border border-gray-200 shadow-sm md:block">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Patient</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Admission No</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Authority</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Department</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Date</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Priority</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Status</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {records.length > 0 ? (
              records.map((record) => (
                <tr key={record.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === record.id ? (
                      <input
                        type="text"
                        value={record.patientName}
                        onChange={(e) => handleEditChange(record.id, 'patientName', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{record.patientName}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-700 whitespace-nowrap">
                    {record.admissionNo}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === record.id ? (
                      <input
                        type="text"
                        value={record.authorityName}
                        onChange={(e) => handleEditChange(record.id, 'authorityName', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{record.authorityName}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === record.id ? (
                      <input
                        type="text"
                        value={record.department}
                        onChange={(e) => handleEditChange(record.id, 'department', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{record.department || 'N/A'}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === record.id ? (
                      <input
                        type="date"
                        value={record.concernDate}
                        onChange={(e) => handleEditChange(record.id, 'concernDate', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{formatDateForDisplay(record.concernDate)}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === record.id ? (
                      <select
                        value={record.priority}
                        onChange={(e) => handleEditChange(record.id, 'priority', e.target.value)}
                        className="px-2 py-1 border border-gray-300 rounded"
                      >
                        <option value="High">High</option>
                        <option value="Normal">Normal</option>
                        <option value="Low">Low</option>
                      </select>
                    ) : (
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(record.priority)}`}>
                        {record.priority}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === record.id ? (
                      <select
                        value={record.status}
                        onChange={(e) => handleEditChange(record.id, 'status', e.target.value)}
                        className="px-2 py-1 border border-gray-300 rounded"
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    ) : (
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(record.status)}`}>
                        {record.status}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === record.id ? (
                      <button
                        onClick={() => handleSaveEdit(record.id)}
                        className="flex gap-1 items-center px-3 py-1.5 text-white bg-green-600 rounded-lg shadow-sm hover:bg-green-700"
                      >
                        <Save className="w-4 h-4" />
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEdit(record.id)}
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
                <td colSpan="8" className="px-4 py-8 text-center text-gray-500">
                  <Shield className="mx-auto mb-2 w-12 h-12 text-gray-300" />
                  <p className="text-lg font-medium text-gray-900">No authority concerns yet</p>
                  <p className="text-sm">Click "Add Concern" to get started</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="space-y-3 md:hidden">
        {records.length > 0 ? (
          records.map((record) => (
            <div key={record.id} className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="text-xs font-medium text-blue-600 mb-1">
                    {record.admissionNo}
                  </div>
                  {editingId === record.id ? (
                    <input
                      type="text"
                      value={record.patientName}
                      onChange={(e) => handleEditChange(record.id, 'patientName', e.target.value)}
                      className="px-2 py-1 w-full text-sm font-semibold text-gray-900 border border-gray-300 rounded"
                    />
                  ) : (
                    <h3 className="text-sm font-semibold text-gray-900">
                      {record.patientName}
                    </h3>
                  )}
                  <div className="flex gap-2 mt-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(record.priority)}`}>
                      {record.priority}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(record.status)}`}>
                      {record.status}
                    </span>
                  </div>
                </div>
                {editingId === record.id ? (
                  <button
                    onClick={() => handleSaveEdit(record.id)}
                    className="flex flex-shrink-0 gap-1 items-center px-2 py-1 text-xs text-white bg-green-600 rounded-lg shadow-sm"
                  >
                    <Save className="w-3 h-3" />
                    Save
                  </button>
                ) : (
                  <button
                    onClick={() => handleEdit(record.id)}
                    className="flex flex-shrink-0 gap-1 items-center px-2 py-1 text-xs text-white bg-blue-600 rounded-lg shadow-sm"
                  >
                    <Edit2 className="w-3 h-3" />
                    Edit
                  </button>
                )}
              </div>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">Authority:</span>
                  <span className="font-medium text-gray-900">{record.authorityName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Department:</span>
                  <span className="font-medium text-gray-900">{record.department || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium text-gray-900">{formatDateForDisplay(record.concernDate)}</span>
                </div>
                {record.remarks && (
                  <div className="pt-2 border-t border-gray-200">
                    <span className="text-gray-600">Remarks:</span>
                    <p className="mt-1 text-gray-900">{record.remarks}</p>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center bg-white rounded-lg border border-gray-200 shadow-sm">
            <Shield className="mx-auto mb-2 w-12 h-12 text-gray-300" />
            <p className="text-sm font-medium text-gray-900">No authority concerns yet</p>
            <p className="text-xs text-gray-600">Click "Add Concern" to get started</p>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="overflow-y-auto fixed inset-0 z-50 flex justify-center items-center p-4 bg-black bg-opacity-50">
          <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-xl animate-scale-in">
            <div className="flex justify-between items-center p-4 border-b border-gray-200 md:p-6">
              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Add Authority Concern</h2>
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
                    Authority Name *
                  </label>
                  <input
                    type="text"
                    name="authorityName"
                    value={formData.authorityName}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Department
                  </label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Concern Date *
                  </label>
                  <input
                    type="date"
                    name="concernDate"
                    value={formData.concernDate}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Concern Time
                  </label>
                  <input
                    type="time"
                    name="concernTime"
                    value={formData.concernTime}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Priority
                  </label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="High">High</option>
                    <option value="Normal">Normal</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Remarks
                  </label>
                  <textarea
                    name="remarks"
                    value={formData.remarks}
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

export default ConcernAuthority;