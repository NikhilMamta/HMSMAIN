import React, { useState, useEffect } from 'react';
import { Plus, X, Building2 } from 'lucide-react';

const ConcernDepartment = () => {
  const [records, setRecords] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    admissionNo: '',
    department: '',
    concernDate: '',
    remarks: ''
  });

  useEffect(() => {
    const stored = localStorage.getItem('concernDepartment');
    if (stored) setRecords(JSON.parse(stored));
  }, []);

  const handleSubmit = () => {
    if (!formData.patientName || !formData.admissionNo || !formData.department) {
      alert('Please fill all required fields');
      return;
    }
    const newRecord = { id: Date.now(), ...formData };
    const updated = [newRecord, ...records];
    setRecords(updated);
    localStorage.setItem('concernDepartment', JSON.stringify(updated));
    setShowModal(false);
    setFormData({ patientName: '', admissionNo: '', department: '', concernDate: '', remarks: '' });
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Concern Department</h1>
          <p className="text-sm text-gray-600">Manage department concerns</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg">
          <Plus className="w-5 h-5" />
          Add Record
        </button>
      </div>

      <div className="bg-white rounded-lg border">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Admission No</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Patient</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
            </tr>
          </thead>
          <tbody>
            {records.length > 0 ? records.map(r => (
              <tr key={r.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-3 text-sm">{r.admissionNo}</td>
                <td className="px-4 py-3 text-sm">{r.patientName}</td>
                <td className="px-4 py-3 text-sm">{r.department}</td>
                <td className="px-4 py-3 text-sm">{r.concernDate}</td>
              </tr>
            )) : (
              <tr><td colSpan="4" className="px-4 py-8 text-center"><Building2 className="mx-auto mb-2 w-12 h-12 text-gray-300" /><p>No records yet</p></td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
          <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Add Department Concern</h2>
              <button onClick={() => setShowModal(false)}><X className="w-6 h-6" /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block mb-1 text-sm font-medium">Patient Name *</label><input type="text" value={formData.patientName} onChange={(e) => setFormData({...formData, patientName: e.target.value})} className="px-3 py-2 w-full border rounded-lg" /></div>
              <div><label className="block mb-1 text-sm font-medium">Admission No *</label><input type="text" value={formData.admissionNo} onChange={(e) => setFormData({...formData, admissionNo: e.target.value})} className="px-3 py-2 w-full border rounded-lg" /></div>
              <div><label className="block mb-1 text-sm font-medium">Department *</label><input type="text" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} className="px-3 py-2 w-full border rounded-lg" /></div>
              <div><label className="block mb-1 text-sm font-medium">Concern Date</label><input type="date" value={formData.concernDate} onChange={(e) => setFormData({...formData, concernDate: e.target.value})} className="px-3 py-2 w-full border rounded-lg" /></div>
              <div className="col-span-2"><label className="block mb-1 text-sm font-medium">Remarks</label><textarea value={formData.remarks} onChange={(e) => setFormData({...formData, remarks: e.target.value})} rows="3" className="px-3 py-2 w-full border rounded-lg" /></div>
            </div>
            <div className="flex gap-3 justify-end mt-6">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 bg-gray-100 rounded-lg">Cancel</button>
              <button onClick={handleSubmit} className="px-4 py-2 text-white bg-blue-600 rounded-lg">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConcernDepartment;

