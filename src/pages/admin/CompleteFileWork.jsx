import React, { useState, useEffect } from 'react';
import { Plus, X, Edit2, Save, FolderCheck } from 'lucide-react';

const CompleteFileWork = () => {
  const [records, setRecords] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [modalError, setModalError] = useState('');
  const [formData, setFormData] = useState({
    patientName: '',
    admissionNo: '',
    completedBy: '',
    completionDate: '',
    completionTime: '',
    fileStatus: 'Complete',
    documentsChecked: '',
    remarks: ''
  });

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {
    try {
      const result = await window.storage.get('completeFileWork');
      if (result && result.value) {
        setRecords(JSON.parse(result.value));
      }
    } catch (error) {
      console.log('No existing data found');
    }
  };

  const saveToStorage = async (updatedRecords) => {
    try {
      await window.storage.set('completeFileWork', JSON.stringify(updatedRecords));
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
    if (!formData.patientName || !formData.admissionNo || !formData.completedBy || !formData.completionDate) {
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
      completedBy: '',
      completionDate: '',
      completionTime: '',
      fileStatus: 'Complete',
      documentsChecked: '',
      remarks: ''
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
      case 'Complete': return 'text-green-600 bg-green-50';
      case 'Incomplete': return 'text-red-600 bg-red-50';
      case 'Pending': return 'text-yellow-600 bg-yellow-50';
      case 'Under Review': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="p-3 space-y-4 md:p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col gap-3 justify-between items-start sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Complete File Work
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage patient file completion records
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex gap-2 items-center justify-center px-4 py-2.5 w-full text-white bg-blue-600 rounded-lg shadow-sm transition-colors hover:bg-blue-700 sm:w-auto"
        >
          <Plus className="w-5 h-5" />
          Add Record
        </button>
      </div>

      {/* Desktop Table View */}
      <div className="hidden overflow-x-auto bg-white rounded-lg border border-gray-200 shadow-sm md:block">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Patient Name</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Admission No</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Completed By</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Completion Date</th>
              <th className="px-4 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">Documents Checked</th>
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
                        value={record.completedBy}
                        onChange={(e) => handleEditChange(record.id, 'completedBy', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{record.completedBy}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === record.id ? (
                      <input
                        type="date"
                        value={record.completionDate}
                        onChange={(e) => handleEditChange(record.id, 'completionDate', e.target.value)}
                        className="px-2 py-1 w-full border border-gray-300 rounded"
                      />
                    ) : (
                      <span className="text-gray-900">{formatDateForDisplay(record.completionDate)}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    <span className="text-gray-900">{record.documentsChecked || 'N/A'}</span>
                  </td>
                  <td className="px-4 py-3 text-sm whitespace-nowrap">
                    {editingId === record.id ? (
                      <select
                        value={record.fileStatus}
                        onChange={(e) => handleEditChange(record.id, 'fileStatus', e.target.value)}
                        className="px-2 py-1 border border-gray-300 rounded"
                      >
                        <option value="Complete">Complete</option>
                        <option value="Incomplete">Incomplete</option>
                        <option value="Pending">Pending</option>
                        <option value="Under Review">Under Review</option>
                      </select>
                    ) : (
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(record.fileStatus)}`}>
                        {record.fileStatus}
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
                <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                  <FolderCheck className="mx-auto mb-2 w-12 h-12 text-gray-300" />
                  <p className="text-lg font-medium text-gray-900">No file work records yet</p>
                  <p className="text-sm">Click "Add Record" to get started</p>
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
                  <h3 className="text-sm font-semibold text-gray-900">
                    {record.patientName}
                  </h3>
                  <span className={`inline-block mt-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(record.fileStatus)}`}>
                    {record.fileStatus}
                  </span>
                </div>
                <button
                  onClick={() => editingId === record.id ? handleSaveEdit(record.id) : handleEdit(record.id)}
                  className="flex flex-shrink-0 gap-1 items-center px-2 py-1 text-xs text-white bg-blue-600 rounded-lg shadow-sm"
                >
                  {editingId === record.id ? <Save className="w-3 h-3" /> : <Edit2 className="w-3 h-3" />}
                  {editingId === record.id ? 'Save' : 'Edit'}
                </button>
              </div>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-600">Completed By:</span>
                  <span className="font-medium text-gray-900">{record.completedBy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-medium text-gray-900">{formatDateForDisplay(record.completionDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Documents:</span>
                  <span className="font-medium text-gray-900">{record.documentsChecked || 'N/A'}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center bg-white rounded-lg border border-gray-200 shadow-sm">
            <FolderCheck className="mx-auto mb-2 w-12 h-12 text-gray-300" />
            <p className="text-sm font-medium text-gray-900">No file work records yet</p>
            <p className="text-xs text-gray-600">Click "Add Record" to get started</p>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="overflow-y-auto fixed inset-0 z-50 flex justify-center items-center p-4 bg-black bg-opacity-50">
          <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-xl">
            <div className="flex justify-between items-center p-4 border-b border-gray-200 md:p-6">
              <h2 className="text-xl font-bold text-gray-900 md:text-2xl">Add File Work Record</h2>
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
                    Completed By *
                  </label>
                  <input
                    type="text"
                    name="completedBy"
                    value={formData.completedBy}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Completion Date *
                  </label>
                  <input
                    type="date"
                    name="completionDate"
                    value={formData.completionDate}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Completion Time
                  </label>
                  <input
                    type="time"
                    name="completionTime"
                    value={formData.completionTime}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    File Status
                  </label>
                  <select
                    name="fileStatus"
                    value={formData.fileStatus}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Complete">Complete</option>
                    <option value="Incomplete">Incomplete</option>
                    <option value="Pending">Pending</option>
                    <option value="Under Review">Under Review</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Documents Checked
                  </label>
                  <input
                    type="text"
                    name="documentsChecked"
                    value={formData.documentsChecked}
                    onChange={handleInputChange}
                    placeholder="e.g., Lab reports, X-rays, Prescriptions"
                    className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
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
    </div>
  );
};

export default CompleteFileWork;