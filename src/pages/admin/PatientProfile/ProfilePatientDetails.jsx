import React, { useState } from 'react';
import {
  Clock,
  MapPin,
  Phone,
  Calendar,
  User,
  Stethoscope,
  Pill,
  FileText,
  AlertCircle,
  CheckCircle,
  Activity,
  Bed,
  Users,
  DollarSign,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Download,
  Heart,
  Zap,
  ArrowLeft,
} from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';

// Sample comprehensive patient data
const allPatientData = {
  1: {
    id: 1,
    personalInfo: {
      name: 'LACHHAMAN PUTEL',
      uhid: 'MSH0251457',
      ipd: 'IP003232-25',
      age: 49,
      gender: 'Male',
      phone: '9876543210',
      address: 'AYUDHYA NAGAR, VIDISHA',
      bloodGroup: 'O+',
      allergies: 'Penicillin, Dairy',
      emergencyContact: 'Rajesh Putel - 9876543211',
    },

    admissionInfo: {
      admissionDate: '2025-11-13 12:54:56',
      admissionType: 'Emergency',
      admissionMode: 'Ambulance',
      reasonForAdmission: 'Acute Chest Pain & Diabetes',
      status: 'Active',
    },

    departmentInfo: {
      department: 'Cardiology',
      ward: 'GENERAL WARD 5TH FLOOR',
      bedNumber: 6,
      bedStatus: 'Occupied',
    },

    doctorInfo: {
      primaryDoctor: 'Dr. NITIN SHARMA',
      specialty: 'GENERAL MEDICINE AND DIABETOLOGIST',
      consultants: ['Dr. Ramesh Kumar', 'Dr. Priya Singh'],
      doctorPhone: '9876543200',
      officeHours: '10:00 AM - 4:00 PM',
    },

    staffAssigned: {
      rmo: {
        name: 'Dr. Vikram Singh',
        designation: 'Resident Medical Officer',
        contact: '9876543250',
        assignedDate: '2025-11-13',
      },
      nurses: [
        { name: 'Nurse Priya', shift: 'Morning (6 AM - 2 PM)', assignedDate: '2025-11-13' },
        { name: 'Nurse Anjali', shift: 'Evening (2 PM - 10 PM)', assignedDate: '2025-11-13' },
        { name: 'Nurse Mohan', shift: 'Night (10 PM - 6 AM)', assignedDate: '2025-11-13' },
      ],
    },

    vitalsMonitoring: {
      lastUpdated: '2025-11-13 14:30:00',
      bloodPressure: '140/90 mmHg',
      heartRate: '82 bpm',
      temperature: '98.6°F',
      respiratoryRate: '20 breaths/min',
      oxygenSaturation: '98%',
      status: 'Stable',
    },

    treatmentPlan: {
      diagnosis: 'Acute Myocardial Infarction (AMI) with Type 2 Diabetes',
      procedures: [
        { name: 'Angiography', date: '2025-11-13', status: 'Completed', notes: 'Normal coronary arteries' },
        { name: 'ECG', date: '2025-11-13', status: 'Completed', notes: 'No ST elevation' },
        { name: 'Coronary Stent Placement', date: '2025-11-14', status: 'Scheduled', notes: 'Pending' },
      ],
      medications: [
        { name: 'Aspirin', dose: '75mg', frequency: 'Once daily', status: 'Active', startDate: '2025-11-13' },
        { name: 'Metoprolol', dose: '50mg', frequency: 'Twice daily', status: 'Active', startDate: '2025-11-13' },
        { name: 'Atorvastatin', dose: '40mg', frequency: 'Once daily', status: 'Active', startDate: '2025-11-13' },
        { name: 'Metformin', dose: '500mg', frequency: 'Twice daily', status: 'Active', startDate: '2025-11-13' },
      ],
    },

    nurseTasks: [
      { id: 1, task: 'Vital Signs Monitoring', status: 'Completed', time: '14:30', assignedTo: 'Nurse Priya', dueDate: '2025-11-13' },
      { id: 2, task: 'Medication Administration', status: 'Completed', time: '13:00', assignedTo: 'Nurse Priya', dueDate: '2025-11-13' },
      { id: 3, task: 'Blood Sample Collection', status: 'Completed', time: '09:30', assignedTo: 'Nurse Anjali', dueDate: '2025-11-13' },
      { id: 4, task: 'Wound Dressing', status: 'Pending', time: 'N/A', assignedTo: 'Nurse Mohan', dueDate: '2025-11-13' },
      { id: 5, task: 'Patient Hygiene Care', status: 'In Progress', time: 'N/A', assignedTo: 'Nurse Priya', dueDate: '2025-11-13' },
      { id: 6, task: 'ECG Monitoring Setup', status: 'Completed', time: '08:00', assignedTo: 'Nurse Anjali', dueDate: '2025-11-13' },
    ],

    labTests: [
      {
        name: 'Complete Blood Count (CBC)',
        type: 'Pathology',
        status: 'Completed',
        requestDate: '2025-11-13',
        reportDate: '2025-11-13',
        results: 'WBC: 8.5, RBC: 4.8, Hb: 14.2',
      },
      {
        name: 'Cardiac Troponin T',
        type: 'Biochemistry',
        status: 'Completed',
        requestDate: '2025-11-13',
        reportDate: '2025-11-13',
        results: 'Elevated - 0.45 ng/mL',
      },
      {
        name: 'Blood Glucose',
        type: 'Pathology',
        status: 'Completed',
        requestDate: '2025-11-13',
        reportDate: '2025-11-13',
        results: '185 mg/dL (Elevated)',
      },
      {
        name: 'Lipid Profile',
        type: 'Biochemistry',
        status: 'Pending',
        requestDate: '2025-11-13',
        reportDate: 'N/A',
        results: 'Awaiting sample analysis',
      },
      {
        name: 'Chest X-Ray',
        type: 'Radiology',
        status: 'Completed',
        requestDate: '2025-11-13',
        reportDate: '2025-11-13',
        results: 'Normal, no acute findings',
      },
    ],

    pharmacyIndent: [
      {
        date: '2025-11-13',
        medicineName: 'Aspirin 75mg',
        quantity: 30,
        status: 'Approved & Dispensed',
        approvedBy: 'Pharmacist Raj Kumar',
      },
      {
        date: '2025-11-13',
        medicineName: 'Metoprolol 50mg',
        quantity: 60,
        status: 'Approved & Dispensed',
        approvedBy: 'Pharmacist Raj Kumar',
      },
      {
        date: '2025-11-13',
        medicineName: 'Atorvastatin 40mg',
        quantity: 30,
        status: 'Approved & Dispensed',
        approvedBy: 'Pharmacist Raj Kumar',
      },
      {
        date: '2025-11-14',
        medicineName: 'Heparin 5000 IU',
        quantity: 10,
        status: 'Pending Approval',
        approvedBy: 'Pending',
      },
    ],

    billing: {
      totalBilledAmount: 45000,
      outstandingAmount: 0,
      paymentMode: 'AYUSHMAN BHARAT (GJAY)',
      insuranceCompany: 'Provided by Government Scheme',
    },
  },
};

// Status Badge Component
const StatusBadge = ({ status, type = 'default' }) => {
  const getColors = () => {
    if (status === 'Completed' || status === 'Active' || status === 'Approved & Dispensed') {
      return 'bg-green-100 text-green-700 border-green-300';
    } else if (status === 'Pending' || status === 'Pending Approval') {
      return 'bg-yellow-100 text-yellow-700 border-yellow-300';
    } else if (status === 'In Progress') {
      return 'bg-blue-100 text-blue-700 border-blue-300';
    } else if (status === 'Emergency' || status === 'Occupied') {
      return 'bg-red-100 text-red-700 border-red-300';
    } else if (status === 'Stable') {
      return 'bg-emerald-100 text-emerald-700 border-emerald-300';
    }
    return 'bg-gray-100 text-gray-700 border-gray-300';
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getColors()}`}>
      {status}
    </span>
  );
};

// Expandable Section Component
const ExpandableSection = ({ title, icon: Icon, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
        {isOpen ? <ChevronUp className="w-5 h-5 text-gray-600" /> : <ChevronDown className="w-5 h-5 text-gray-600" />}
      </button>
      {isOpen && <div className="px-6 py-4 border-t border-gray-200">{children}</div>}
    </div>
  );
};

// Information Grid Component
const InfoGrid = ({ data }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {Object.entries(data).map(([key, value]) => (
      <div key={key} className="bg-gray-50 p-4 rounded-lg">
        <p className="text-sm text-gray-600 font-medium">{key}</p>
        <p className="text-base font-semibold text-gray-900 mt-1">{value}</p>
      </div>
    ))}
  </div>
);

// Main Component
export default function PatientProfileDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  // Get patient data or show 404
  const data = allPatientData[id];

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Patient Not Found</h1>
          <p className="text-gray-600 mb-6">The patient you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/admin/patient-profile')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Patients
          </button>
        </div>
      </div>
    );
  }

  const getAdmissionTypeColor = (type) => {
    switch (type) {
      case 'Emergency':
        return 'bg-red-100 text-red-700';
      case 'Planned':
        return 'bg-green-100 text-green-700';
      case 'Urgent':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/admin/patient-profile')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Patients
        </button>

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow-lg p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{data.personalInfo.name}</h1>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2">
                  <Bed className="w-4 h-4" />
                  <span>UHID: {data.personalInfo.uhid}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span>IPD: {data.personalInfo.ipd}</span>
                </div>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-lg p-4">
              <div className="text-center">
                <p className="text-sm opacity-90">Admission Type</p>
                <p className="text-xl font-bold">{data.admissionInfo.admissionType}</p>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm opacity-80">Age</p>
              <p className="text-2xl font-bold">{data.personalInfo.age}y</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Blood Group</p>
              <p className="text-2xl font-bold">{data.personalInfo.bloodGroup}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Department</p>
              <p className="text-lg font-bold">{data.departmentInfo.department}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Days in Hospital</p>
              <p className="text-2xl font-bold">2 days</p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-8 bg-white p-2 rounded-lg shadow-sm border border-gray-200">
          {['overview', 'treatment', 'nursing', 'lab', 'pharmacy', 'billing'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Sections */}
        <div className="space-y-6">
          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <>
              <ExpandableSection title="Personal Information" icon={User} defaultOpen={true}>
                <InfoGrid
                  data={{
                    'Full Name': data.personalInfo.name,
                    'UHID No.': data.personalInfo.uhid,
                    'IPD No.': data.personalInfo.ipd,
                    'Age': `${data.personalInfo.age} years`,
                    'Gender': data.personalInfo.gender,
                    'Blood Group': data.personalInfo.bloodGroup,
                    'Phone': data.personalInfo.phone,
                    'Address': data.personalInfo.address,
                    'Allergies': data.personalInfo.allergies,
                    'Emergency Contact': data.personalInfo.emergencyContact,
                  }}
                />
              </ExpandableSection>

              <ExpandableSection title="Admission Information" icon={Calendar} defaultOpen={true}>
                <InfoGrid
                  data={{
                    'Admission Date': data.admissionInfo.admissionDate,
                    'Admission Type': data.admissionInfo.admissionType,
                    'Mode of Admission': data.admissionInfo.admissionMode,
                    'Reason': data.admissionInfo.reasonForAdmission,
                    'Status': data.admissionInfo.status,
                    'Duration': '2 days',
                  }}
                />
              </ExpandableSection>

              <ExpandableSection title="Department & Ward Information" icon={Bed} defaultOpen={true}>
                <InfoGrid
                  data={{
                    'Department': data.departmentInfo.department,
                    'Ward': data.departmentInfo.ward,
                    'Bed Number': `${data.departmentInfo.bedNumber}`,
                    'Bed Status': data.departmentInfo.bedStatus,
                  }}
                />
              </ExpandableSection>

              <ExpandableSection title="Doctor Information" icon={Stethoscope} defaultOpen={true}>
                <div className="space-y-4">
                  <InfoGrid
                    data={{
                      'Primary Doctor': data.doctorInfo.primaryDoctor,
                      'Specialty': data.doctorInfo.specialty,
                      'Phone': data.doctorInfo.doctorPhone,
                      'Office Hours': data.doctorInfo.officeHours,
                    }}
                  />
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Consultants</h4>
                    <div className="flex flex-wrap gap-2">
                      {data.doctorInfo.consultants.map((consultant, idx) => (
                        <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                          {consultant}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ExpandableSection>

              <ExpandableSection title="Staff Assigned" icon={Users} defaultOpen={true}>
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <Stethoscope className="w-4 h-4 text-blue-600" />
                      Resident Medical Officer (RMO)
                    </h4>
                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <div>
                        <p className="text-xs text-gray-600">Name</p>
                        <p className="font-semibold text-gray-900">{data.staffAssigned.rmo.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Designation</p>
                        <p className="font-semibold text-gray-900">{data.staffAssigned.rmo.designation}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Contact</p>
                        <p className="font-semibold text-gray-900">{data.staffAssigned.rmo.contact}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Assigned Date</p>
                        <p className="font-semibold text-gray-900">{data.staffAssigned.rmo.assignedDate}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Heart className="w-4 h-4 text-pink-600" />
                      Assigned Nurses
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {data.staffAssigned.nurses.map((nurse, idx) => (
                        <div key={idx} className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                          <p className="font-semibold text-gray-900">{nurse.name}</p>
                          <p className="text-sm text-gray-600 mt-1">{nurse.shift}</p>
                          <p className="text-xs text-gray-500 mt-2">Assigned: {nurse.assignedDate}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ExpandableSection>

              <ExpandableSection title="Current Vitals Monitoring" icon={Activity} defaultOpen={true}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-gray-600">Last Updated: {data.vitalsMonitoring.lastUpdated}</p>
                    <StatusBadge status={data.vitalsMonitoring.status} />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-gradient-to-br from-red-50 to-pink-50 p-4 rounded-lg border border-red-200">
                      <p className="text-xs text-gray-600 mb-1">Blood Pressure</p>
                      <p className="text-2xl font-bold text-red-600">{data.vitalsMonitoring.bloodPressure}</p>
                    </div>
                    <div className="bg-gradient-to-br from-orange-50 to-red-50 p-4 rounded-lg border border-orange-200">
                      <p className="text-xs text-gray-600 mb-1">Heart Rate</p>
                      <p className="text-2xl font-bold text-orange-600">{data.vitalsMonitoring.heartRate}</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-200">
                      <p className="text-xs text-gray-600 mb-1">Temperature</p>
                      <p className="text-2xl font-bold text-blue-600">{data.vitalsMonitoring.temperature}</p>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                      <p className="text-xs text-gray-600 mb-1">Respiratory Rate</p>
                      <p className="text-2xl font-bold text-green-600">{data.vitalsMonitoring.respiratoryRate}</p>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-lg border border-purple-200">
                      <p className="text-xs text-gray-600 mb-1">Oxygen Saturation</p>
                      <p className="text-2xl font-bold text-purple-600">{data.vitalsMonitoring.oxygenSaturation}</p>
                    </div>
                  </div>
                </div>
              </ExpandableSection>
            </>
          )}

          {/* TREATMENT TAB */}
          {activeTab === 'treatment' && (
            <ExpandableSection title="Treatment Plan Details" icon={Stethoscope} defaultOpen={true}>
              <div className="space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-gray-900 mb-2">Diagnosis</h4>
                  <p className="text-gray-700">{data.treatmentPlan.diagnosis}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Scheduled Procedures</h4>
                  <div className="space-y-2">
                    {data.treatmentPlan.procedures.map((proc, idx) => (
                      <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-semibold text-gray-900">{proc.name}</p>
                            <p className="text-sm text-gray-600 mt-1">Date: {proc.date}</p>
                            <p className="text-sm text-gray-600">Notes: {proc.notes}</p>
                          </div>
                          <StatusBadge status={proc.status} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Current Medications</h4>
                  <div className="space-y-2">
                    {data.treatmentPlan.medications.map((med, idx) => (
                      <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <div className="flex items-start justify-between mb-2">
                          <p className="font-semibold text-gray-900">{med.name}</p>
                          <StatusBadge status={med.status} />
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-600 mt-2">
                          <div>
                            <span className="font-medium">Dose:</span> {med.dose}
                          </div>
                          <div>
                            <span className="font-medium">Frequency:</span> {med.frequency}
                          </div>
                          <div>
                            <span className="font-medium">Start Date:</span> {med.startDate}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ExpandableSection>
          )}

          {/* NURSING TAB */}
          {activeTab === 'nursing' && (
            <ExpandableSection title="Nursing Tasks & Updates" icon={Heart} defaultOpen={true}>
              <div className="space-y-3">
                {data.nurseTasks.map((task) => (
                  <div key={task.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{task.task}</p>
                        <p className="text-sm text-gray-600 mt-1">Assigned to: {task.assignedTo}</p>
                      </div>
                      <StatusBadge status={task.status} />
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                      <div>
                        <span className="font-medium">Time:</span> {task.time}
                      </div>
                      <div>
                        <span className="font-medium">Due Date:</span> {task.dueDate}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ExpandableSection>
          )}

          {/* LAB TAB */}
          {activeTab === 'lab' && (
            <ExpandableSection title="Laboratory Tests & Reports" icon={FileText} defaultOpen={true}>
              <div className="space-y-3">
                {data.labTests.map((test, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{test.name}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                          <span className="bg-gray-200 px-2 py-1 rounded text-xs">{test.type}</span>
                          <span>Request Date: {test.requestDate}</span>
                          {test.reportDate !== 'N/A' && <span>Report Date: {test.reportDate}</span>}
                        </div>
                      </div>
                      <StatusBadge status={test.status} />
                    </div>
                    <div className="mt-3 p-3 bg-white rounded border border-gray-300">
                      <p className="text-sm font-medium text-gray-700 mb-1">Results:</p>
                      <p className="text-sm text-gray-600">{test.results}</p>
                    </div>
                    {test.status === 'Completed' && (
                      <button className="mt-3 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm">
                        <Download className="w-4 h-4" />
                        Download Report
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </ExpandableSection>
          )}

          {/* PHARMACY TAB */}
          {activeTab === 'pharmacy' && (
            <ExpandableSection title="Pharmacy Indent & Dispensing" icon={Pill} defaultOpen={true}>
              <div className="space-y-3">
                {data.pharmacyIndent.map((indent, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{indent.medicineName}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                          <span>Date: {indent.date}</span>
                          <span>Quantity: {indent.quantity} units</span>
                        </div>
                      </div>
                      <StatusBadge status={indent.status} />
                    </div>
                    <div className="mt-3 p-3 bg-white rounded border border-gray-300">
                      <p className="text-sm">
                        <span className="font-medium text-gray-700">Approved by:</span> {indent.approvedBy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ExpandableSection>
          )}

          {/* BILLING TAB */}
          {activeTab === 'billing' && (
            <ExpandableSection title="Billing & Payment Information" icon={DollarSign} defaultOpen={true}>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
                    <p className="text-sm text-gray-600 mb-2">Total Billed Amount</p>
                    <p className="text-3xl font-bold text-green-600">₹ {data.billing.totalBilledAmount.toLocaleString()}</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
                    <p className="text-sm text-gray-600 mb-2">Outstanding Amount</p>
                    <p className="text-3xl font-bold text-blue-600">₹ {data.billing.outstandingAmount.toLocaleString()}</p>
                  </div>
                </div>
                <InfoGrid
                  data={{
                    'Payment Mode': data.billing.paymentMode,
                    'Insurance/Scheme': data.billing.insuranceCompany,
                  }}
                />
              </div>
            </ExpandableSection>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-end">
          <button
            onClick={() => window.print()}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
          >
            Print Details
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
          <button className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors">
            Edit Patient Info
          </button>
        </div>
      </div>
    </div>
  );
}