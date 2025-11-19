import React, { useState, useEffect } from 'react';
import { Plus, X, Clock, CheckCircle, AlertCircle, ListChecks, Filter, RefreshCw, Search } from 'lucide-react';

const NursesTask = () => {
  // State for tasks
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalError, setModalError] = useState('');
  const [activeTab, setActiveTab] = useState('pending');
  const [ipdPatients, setIpdPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  
  // State for filters
  const [filters, setFilters] = useState({
    patientName: '',
    patientLocation: '',
    wardType: ''
  });
  
  // State for form data
  const [formData, setFormData] = useState({
    admissionNumber: '',
    ipdNumber: '',
    patientName: '',
    patientLocation: '',
    wardType: '',
    room: '',
    bedNo: '',
    assignedNurse: '',
    department: '',
    task: ''
  });

  // Dropdown options
  const locationOptions = ['Main Building', 'ICU Block', 'Emergency Wing', 'Pediatric Wing', 'General Ward', 'ICU', 'Private Room'];
  const wardTypeOptions = ['General Ward', 'ICU', 'Private Ward', 'Emergency', 'Pediatric'];
  const nurseOptions = ['Nurse Anjali', 'Nurse Kavita', 'Nurse Rekha', 'Nurse Meena', 'Nurse Pooja'];
  const departmentOptions = ['Cardiology', 'Orthopedics', 'General Medicine', 'Pediatrics', 'Emergency', 'Neurology'];
  const taskOptions = ['Check Vitals', 'Administer Medication', 'Change Dressing', 'Monitor IV', 'Patient Assessment', 'Blood Draw'];

  // Load tasks and IPD patients on mount
  useEffect(() => {
    loadTasks();
    loadIpdPatients();
    
    const interval = setInterval(() => {
      loadIpdPatients();
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  // Load IPD patients from localStorage
  const loadIpdPatients = () => {
    try {
      const storedIpdRecords = localStorage.getItem('ipdAdmissionRecords');
      if (storedIpdRecords) {
        const records = JSON.parse(storedIpdRecords);
        setIpdPatients(records);
      }
    } catch (error) {
      console.log('Failed to load IPD patients:', error);
    }
  };

  // Load tasks from localStorage
  const loadTasks = () => {
    try {
      const storedTasks = localStorage.getItem('nurseTasks');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.log('Failed to load tasks:', error);
    }
  };

  // Save tasks to localStorage
  const saveToStorage = (updatedTasks) => {
    try {
      localStorage.setItem('nurseTasks', JSON.stringify(updatedTasks));
    } catch (error) {
      console.error('Failed to save tasks:', error);
    }
  };

  // Calculate task statistics
  const getTaskStats = () => {
    const total = tasks.length;
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    
    const delayed = tasks.filter(t => {
      if (t.status !== 'Pending') return false;
      const assignedTime = new Date(t.assignedAt).getTime();
      const currentTime = new Date().getTime();
      const hoursDiff = (currentTime - assignedTime) / (1000 * 60 * 60);
      return hoursDiff > 24;
    }).length;

    return { total, pending, completed, delayed };
  };

  const stats = getTaskStats();

  // Filter patients based on search term
  const filteredPatients = ipdPatients.filter(patient => {
    const searchLower = searchTerm.toLowerCase();
    return (
      patient.admissionNumber?.toLowerCase().includes(searchLower) ||
      patient.ipdNumber?.toLowerCase().includes(searchLower) ||
      patient.patientName?.toLowerCase().includes(searchLower)
    );
  });

  // Handle patient selection from dropdown
  const handlePatientSelect = (patient) => {
    setFormData({
      ...formData,
      admissionNumber: patient.admissionNumber,
      ipdNumber: patient.ipdNumber,
      patientName: patient.patientName,
      patientLocation: patient.locationStatus || patient.bedLocation || '',
      wardType: patient.wardType || '',
      room: patient.room || patient.roomNo || '',
      bedNo: patient.bedNo || ''
    });
    setSearchTerm('');
    setShowDropdown(false);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Clear filters
  const clearFilters = () => {
    setFilters({
      patientName: '',
      patientLocation: '',
      wardType: ''
    });
  };

  // Submit task
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.admissionNumber || !formData.assignedNurse || !formData.department || !formData.task) {
      setModalError('Please fill all required fields marked with *');
      return;
    }

    const newTask = {
      id: Date.now(),
      taskId: `TASK-${String(tasks.length + 1).padStart(3, '0')}`,
      ...formData,
      status: 'Pending',
      assignedAt: new Date().toLocaleString(),
      completedAt: null
    };

    const updatedTasks = [newTask, ...tasks];
    setTasks(updatedTasks);
    saveToStorage(updatedTasks);
    
    setShowModal(false);
    resetForm();
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      admissionNumber: '',
      ipdNumber: '',
      patientName: '',
      patientLocation: '',
      wardType: '',
      room: '',
      bedNo: '',
      assignedNurse: '',
      department: '',
      task: ''
    });
    setModalError('');
    setSearchTerm('');
  };

  // Mark task as complete
  const markComplete = (taskId) => {
    const updatedTasks = tasks.map(task => 
      task.id === taskId 
        ? { ...task, status: 'Completed', completedAt: new Date().toLocaleString() }
        : task
    );
    setTasks(updatedTasks);
    saveToStorage(updatedTasks);
  };

  // Filter tasks
  const getFilteredTasks = (taskList) => {
    return taskList.filter(task => {
      const matchesName = !filters.patientName || 
        task.patientName?.toLowerCase().includes(filters.patientName.toLowerCase());
      const matchesLocation = !filters.patientLocation || 
        task.patientLocation === filters.patientLocation;
      const matchesWard = !filters.wardType || 
        task.wardType === filters.wardType;
      
      return matchesName && matchesLocation && matchesWard;
    });
  };

  // Get pending and completed tasks
  const pendingTasks = getFilteredTasks(tasks.filter(t => t.status === 'Pending'));
  const completedTasks = getFilteredTasks(tasks.filter(t => t.status === 'Completed'));

  // Check if task is delayed
  const isTaskDelayed = (assignedAt) => {
    const assignedTime = new Date(assignedAt).getTime();
    const currentTime = new Date().getTime();
    const hoursDiff = (currentTime - assignedTime) / (1000 * 60 * 60);
    return hoursDiff > 24;
  };

  return (
    <div className="p-3 space-y-4 md:p-6 bg-white min-h-screen">
      {/* Page Header */}
      <div className="flex flex-col gap-3 justify-between items-start sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Nurses Task Management
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Assign and track nursing tasks efficiently
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex gap-2 items-center justify-center px-4 py-2.5 w-full text-white bg-green-600 rounded-lg shadow-sm transition-colors hover:bg-green-700 sm:w-auto"
        >
          <Plus className="w-5 h-5" />
          Add Task
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Tasks</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <ListChecks className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="mt-1 text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-full">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Delayed</p>
              <p className="mt-1 text-2xl font-bold text-red-600">{stats.delayed}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="mt-1 text-2xl font-bold text-green-600">{stats.completed}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        </div>
        
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Patient Name
            </label>
            <input
              type="text"
              name="patientName"
              value={filters.patientName}
              onChange={handleFilterChange}
              placeholder="Search by name..."
              className="px-3 py-2 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Patient Location
            </label>
            <select
              name="patientLocation"
              value={filters.patientLocation}
              onChange={handleFilterChange}
              className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">All Locations</option>
              {locationOptions.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Ward Type
            </label>
            <select
              name="wardType"
              value={filters.wardType}
              onChange={handleFilterChange}
              className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">All Ward Types</option>
              {wardTypeOptions.map(ward => (
                <option key={ward} value={ward}>{ward}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2">
            <button
              onClick={clearFilters}
              className="flex gap-2 items-center justify-center px-4 py-2 w-full text-gray-700 bg-gray-100 rounded-lg transition-colors hover:bg-gray-200"
            >
              <X className="w-4 h-4" />
              Clear
            </button>
            <button
              onClick={() => {
                loadTasks();
                loadIpdPatients();
              }}
              className="flex gap-2 items-center justify-center px-4 py-2 w-full text-white bg-green-600 rounded-lg transition-colors hover:bg-green-700"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Tabs and Table Section */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        {/* Tab Headers */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('pending')}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative ${
              activeTab === 'pending'
                ? 'text-yellow-600 border-b-2 border-yellow-600 bg-yellow-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <Clock className="w-5 h-5" />
            Pending
            <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
              activeTab === 'pending'
                ? 'bg-yellow-600 text-white'
                : 'bg-yellow-100 text-yellow-700'
            }`}>
              {pendingTasks.length}
            </span>
          </button>
          
          <button
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative ${
              activeTab === 'history'
                ? 'text-green-600 border-b-2 border-green-600 bg-green-50'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <CheckCircle className="w-5 h-5" />
            History
            <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
              activeTab === 'history'
                ? 'bg-green-600 text-white'
                : 'bg-green-100 text-green-700'
            }`}>
              {completedTasks.length}
            </span>
          </button>
        </div>

        {/* Table Content with Fixed Header */}
        <div className="overflow-hidden">
          <div className="overflow-x-auto overflow-y-auto max-h-[60vh]">
            {activeTab === 'pending' ? (
              // Pending Tasks Table
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-green-600 text-white sticky top-0 z-10 shadow-md">
                  <tr>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Task ID</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Admission No.</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">IPD Number</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Patient Name</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Location</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Ward Type</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Room</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Bed No</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Assigned Nurse</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Department</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Task</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Status</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Assigned At</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {pendingTasks.length > 0 ? (
                    pendingTasks.map((task) => {
                      const isDelayed = isTaskDelayed(task.assignedAt);
                      return (
                        <tr key={task.id} className={isDelayed ? 'bg-red-50' : 'hover:bg-green-50'}>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">{task.taskId}</td>
                          <td className="px-4 py-3 text-sm text-green-600 font-semibold whitespace-nowrap">{task.admissionNumber}</td>
                          <td className="px-4 py-3 text-sm text-purple-600 font-semibold whitespace-nowrap">{task.ipdNumber}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.patientName}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.patientLocation}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.wardType}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.room}</td>
                          <td className="px-4 py-3 text-sm text-green-600 font-semibold whitespace-nowrap">{task.bedNo}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.assignedNurse}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.department}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.task}</td>
                          <td className="px-4 py-3 text-sm whitespace-nowrap">
                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                              isDelayed ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {isDelayed ? 'Delayed' : 'Pending'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.assignedAt}</td>
                          <td className="px-4 py-3 text-sm whitespace-nowrap">
                            <button
                              onClick={() => markComplete(task.id)}
                              className="flex gap-1 items-center px-3 py-1.5 text-white bg-green-600 rounded-lg shadow-sm hover:bg-green-700"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Complete
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="14" className="px-4 py-16 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <Clock className="w-16 h-16 mb-4 text-gray-300" />
                          <p className="text-lg font-medium text-gray-900">No pending tasks</p>
                          <p className="mt-1 text-sm text-gray-500">Pending tasks will appear here</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            ) : (
              // Completed Tasks Table (History)
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-green-600 text-white sticky top-0 z-10 shadow-md">
                  <tr>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Task ID</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Admission No.</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">IPD Number</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Patient Name</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Location</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Ward Type</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Assigned Nurse</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Department</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Task</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Assigned At</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Completed At</th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-left uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {completedTasks.length > 0 ? (
                    completedTasks.map((task) => (
                      <tr key={task.id} className="hover:bg-green-50">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">{task.taskId}</td>
                        <td className="px-4 py-3 text-sm text-green-600 font-semibold whitespace-nowrap">{task.admissionNumber}</td>
                        <td className="px-4 py-3 text-sm text-purple-600 font-semibold whitespace-nowrap">{task.ipdNumber}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.patientName}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.patientLocation}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.wardType}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.assignedNurse}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.department}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.task}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.assignedAt}</td>
                        <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">{task.completedAt}</td>
                        <td className="px-4 py-3 text-sm whitespace-nowrap">
                          <span className="px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                            Completed
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="12" className="px-4 py-16 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <CheckCircle className="w-16 h-16 mb-4 text-gray-300" />
                          <p className="text-lg font-medium text-gray-900">No completed tasks</p>
                          <p className="mt-1 text-sm text-gray-500">Completed tasks will appear here</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {showModal && (
        <div className="overflow-y-auto fixed inset-0 z-50 flex justify-center items-center p-4 bg-black bg-opacity-50 transition-opacity duration-300">
          <div className="relative w-full max-w-3xl bg-white rounded-lg shadow-xl animate-scale-in">
            <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-green-700 rounded-t-lg md:p-6">
              <h2 className="text-xl font-bold text-white md:text-2xl">Assign New Task</h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="text-white rounded-full p-1 hover:text-gray-300 hover:bg-green-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-4 md:p-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Admission Number with Search Dropdown */}
                <div className="relative">
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Admission Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchTerm || formData.admissionNumber}
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setShowDropdown(true);
                      }}
                      onFocus={() => setShowDropdown(true)}
                      placeholder="Search admission number, IPD number, or patient name..."
                      className="px-3 py-2 pr-10 w-full rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                      required
                    />
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  </div>
                  
                  {/* Dropdown */}
                  {showDropdown && filteredPatients.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {filteredPatients.map((patient) => (
                        <div
                          key={patient.id}
                          onClick={() => handlePatientSelect(patient)}
                          className="px-4 py-3 hover:bg-green-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-semibold text-gray-900">{patient.patientName}</p>
                              <p className="text-xs text-green-600 font-medium">Admission: {patient.admissionNumber}</p>
                              <p className="text-xs text-purple-600 font-medium">IPD: {patient.ipdNumber}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-gray-600">{patient.bedNo}</p>
                              <p className="text-xs text-gray-500">{patient.wardType}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {showDropdown && searchTerm && filteredPatients.length === 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-4 text-center">
                      <p className="text-sm text-gray-500">No patients found</p>
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    IPD Number
                  </label>
                  <input
                    type="text"
                    name="ipdNumber"
                    value={formData.ipdNumber}
                    className="px-3 py-2 w-full bg-gray-100 rounded-lg border border-gray-300 cursor-not-allowed"
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Patient Name
                  </label>
                  <input
                    type="text"
                    name="patientName"
                    value={formData.patientName}
                    className="px-3 py-2 w-full bg-gray-100 rounded-lg border border-gray-300 cursor-not-allowed"
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Patient Location
                  </label>
                  <input
                    type="text"
                    name="patientLocation"
                    value={formData.patientLocation}
                    className="px-3 py-2 w-full bg-gray-100 rounded-lg border border-gray-300 cursor-not-allowed"
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Ward Type
                  </label>
                  <input
                    type="text"
                    name="wardType"
                    value={formData.wardType}
                    className="px-3 py-2 w-full bg-gray-100 rounded-lg border border-gray-300 cursor-not-allowed"
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Room
                  </label>
                  <input
                    type="text"
                    name="room"
                    value={formData.room}
                    className="px-3 py-2 w-full bg-gray-100 rounded-lg border border-gray-300 cursor-not-allowed"
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Bed No.
                  </label>
                  <input
                    type="text"
                    name="bedNo"
                    value={formData.bedNo}
                    className="px-3 py-2 w-full bg-gray-100 rounded-lg border border-gray-300 cursor-not-allowed"
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Assign Nurse <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="assignedNurse"
                    value={formData.assignedNurse}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select Nurse</option>
                    {nurseOptions.map(nurse => (
                      <option key={nurse} value={nurse}>{nurse}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Department <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select Department</option>
                    {departmentOptions.map(dept => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Task <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="task"
                    value={formData.task}
                    onChange={handleInputChange}
                    className="px-3 py-2 w-full bg-white rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select Task</option>
                    {taskOptions.map(task => (
                      <option key={task} value={task}>{task}</option>
                    ))}
                  </select>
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
                  type="submit"
                  className="px-4 py-2 w-full font-medium text-white bg-green-600 rounded-lg transition-colors hover:bg-green-700 sm:w-auto"
                >
                  Assign Task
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

export default NursesTask;