import React, { useState } from 'react';
import { Eye, Trash2, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Sample patient data
const patientsData = [
  {
    id: 1,
    name: 'LACHHAMAN PUTEL',
    doctor: 'Dr. NITIN SHARMA',
    specialty: 'GENERAL MEDICINE AND DIABETOLOGIST',
    age: 49,
    gender: 'Male',
    ward: 'GENERAL WARD 5TH FLOOR',
    bedNumber: 6,
    forms: 0,
    timeInWard: '4 Hours',
    uhidNo: 'MSH0251457',
    ipdNo: 'IP003232-25',
    patientCategory: 'AYUSHMAN BHARAT (GJAY)',
    doa: '2025/11/13 12:54:56',
    mobile: '0000000000',
    address: 'AYUDHYA NAGAR',
    pkgCode: 'Not Available',
    tpaStatus: 'Not Available'
  },
  {
    id: 2,
    name: 'SARJU PRASAD SAHU',
    doctor: 'Dr. DANESHWAR VERMA',
    specialty: 'CARDIOLOGY',
    age: 48,
    gender: 'Male',
    ward: 'GENERAL WARD 5TH FLOOR',
    bedNumber: 7,
    forms: 0,
    timeInWard: '2 Days',
    uhidNo: 'MSH0251380',
    ipdNo: 'IP003212-25',
    patientCategory: 'PRIVATE',
    doa: '2025/11/11 17:06:41',
    mobile: '6269881111',
    address: 'BHATGAON',
    pkgCode: 'Not Available',
    tpaStatus: 'Not Available'
  },
  {
    id: 3,
    name: 'DHANU TANDI',
    doctor: 'Dr. RUPESH VERMA',
    specialty: 'ORTHOPEDICS',
    age: 47,
    gender: 'Male',
    ward: 'GENERAL WARD 5TH FLOOR',
    bedNumber: 14,
    forms: 0,
    timeInWard: '3 Days',
    uhidNo: 'MSH0251343',
    ipdNo: 'IP003201-25',
    patientCategory: 'AYUSHMAN BHARAT (GJAY)',
    doa: '2025/11/10 22:24:00',
    mobile: '6371537324',
    address: 'VIDISHA',
    pkgCode: 'Not Available',
    tpaStatus: 'Not Available'
  },
  {
    id: 4,
    name: 'DHARAM MARHI',
    doctor: 'Dr. NITIN SHARMA',
    specialty: 'GENERAL MEDICINE AND DIABETOLOGIST',
    age: 57,
    gender: 'Male',
    ward: 'GENERAL WARD 5TH FLOOR',
    bedNumber: 15,
    forms: 0,
    timeInWard: '7 Days',
    uhidNo: 'MSH0251143',
    ipdNo: 'IP003153-25',
    patientCategory: 'AYUSHMAN BHARAT (GJAY)',
    doa: '2025/11/06 14:02:12',
    mobile: '7847066206',
    address: 'SAPALAHAR',
    pkgCode: 'Not Available',
    tpaStatus: 'Not Available'
  },
  {
    id: 5,
    name: 'BAHADUR RAM SAHU',
    doctor: 'Dr. DANESHWAR VERMA',
    specialty: 'CARDIOLOGY',
    age: 65,
    gender: 'Male',
    ward: 'GENERAL WARD 5TH FLOOR',
    bedNumber: 12,
    forms: 0,
    timeInWard: '9 Days',
    uhidNo: 'MSH0251089',
    ipdNo: 'IP003098-25',
    patientCategory: 'AYUSHMAN BHARAT (GJAY)',
    doa: '2025/11/04 10:15:30',
    mobile: '9876543210',
    address: 'RAISEN',
    pkgCode: 'Not Available',
    tpaStatus: 'Not Available'
  },
  {
    id: 6,
    name: 'SANGEETA MEHER',
    doctor: 'Dr. ARJIT KUMAR PATRIA',
    specialty: 'GYNECOLOGY',
    age: 35,
    gender: 'Female',
    ward: 'GENERAL WARD 5TH FLOOR',
    bedNumber: 1,
    forms: 0,
    timeInWard: '9 Days',
    uhidNo: 'MSH0251001',
    ipdNo: 'IP003050-25',
    patientCategory: 'PRIVATE',
    doa: '2025/11/03 08:20:15',
    mobile: '8765432109',
    address: 'BINA',
    pkgCode: 'Not Available',
    tpaStatus: 'Not Available'
  }
];

// Status Badge Component
const StatusBadge = ({ status }) => {
  const getColors = () => {
    if (status === 'PRIVATE') {
      return 'bg-purple-100 text-purple-700';
    } else if (status === 'AYUSHMAN BHARAT (GJAY)') {
      return 'bg-green-100 text-green-700';
    }
    return 'bg-blue-100 text-blue-700';
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getColors()}`}>
      {status}
    </span>
  );
};

// Patient Card Component
const PatientCard = ({ patient, onViewDetails, onEdit, onDelete }) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow-md hover:shadow-lg border border-blue-200 p-5 transition-all duration-300 hover:scale-105">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900">{patient.name}</h3>
          <p className="text-sm text-gray-600">{patient.doctor}</p>
        </div>
        <div className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold flex-shrink-0">
          {patient.age}
        </div>
      </div>
      
      <div className="space-y-2 mb-4 border-t pt-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Ward/Bed:</span>
          <span className="font-semibold text-gray-900">{patient.ward} / {patient.bedNumber}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">UHID:</span>
          <span className="font-semibold text-gray-900">{patient.uhidNo}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Time in Ward:</span>
          <span className="font-semibold text-green-600">{patient.timeInWard}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-3 border-t mb-4">
        <StatusBadge status={patient.patientCategory} />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={() => onViewDetails(patient.id)}
          className="flex-1 flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded-lg transition-colors font-medium text-sm"
        >
          <Eye className="w-4 h-4" />
          View Details
        </button>
        <button
          onClick={() => onEdit(patient.id)}
          className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg transition-colors"
          title="Edit"
        >
          <Edit className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(patient.id)}
          className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg transition-colors"
          title="Delete"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// Main Component
export default function PatientProfile() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredPatients = patientsData.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.uhidNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.doctor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || patient.patientCategory === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', ...new Set(patientsData.map(p => p.patientCategory))];

  const handleViewDetails = (patientId) => {
    navigate(`/admin/patient-profile/${patientId}`);
  };

  const handleEdit = (patientId) => {
    // You can implement edit navigation here
    alert(`Edit functionality for patient ${patientId}`);
    // Example: navigate(`/admin/patient-profile/${patientId}/edit`);
  };

  const handleDelete = (patientId) => {
    if (window.confirm('Are you sure you want to delete this patient record?')) {
      alert(`Patient ${patientId} deleted`);
      // Implement delete API call here
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Patient Profiles</h1>
          <p className="text-gray-600">Manage and view patient information and complete medical history</p>
        </div>

        {/* Search & Filter Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Patient</label>
              <input
                type="text"
                placeholder="Search by name, UHID, or doctor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 text-sm text-gray-600">
            Showing <span className="font-semibold text-gray-900">{filteredPatients.length}</span> patient(s)
          </div>
        </div>

        {/* Patients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPatients.length > 0 ? (
            filteredPatients.map(patient => (
              <PatientCard
                key={patient.id}
                patient={patient}
                onViewDetails={handleViewDetails}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No patients found matching your criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}