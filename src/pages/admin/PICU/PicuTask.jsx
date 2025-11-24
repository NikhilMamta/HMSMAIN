import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, Circle, Save, User, MessageSquare, Calendar, Baby } from 'lucide-react';

const PICUTaskManagement = () => {
  const [currentView, setCurrentView] = useState('list'); // 'list' or 'details'
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [activeTab, setActiveTab] = useState('pending');
  const [picuPatients, setPicuPatients] = useState([]);
  const [picuTasks, setPicuTasks] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    try {
      // Load PICU patients
      const storedPatients = localStorage.getItem('picuPatients');
      if (storedPatients) {
        setPicuPatients(JSON.parse(storedPatients));
      }

      // Load PICU tasks
      const storedTasks = localStorage.getItem('picuTasks');
      if (storedTasks) {
        setPicuTasks(JSON.parse(storedTasks));
      } else {
        // Initialize tasks from patients
        const patients = storedPatients ? JSON.parse(storedPatients) : [];
        const initialTasks = patients.map(patient => ({
          id: patient.id,
          admissionNo: patient.admissionNo,
          picuNo: patient.picuNo,
          patientName: patient.patientName,
          mobileNumber: patient.mobileNumber,
          age: patient.age,
          type: patient.type,
          status: patient.status,
          weight: patient.weight,
          maturity: patient.maturity,
          prematurity: patient.prematurity,
          caseType: patient.caseType,
          babyAge: patient.babyAge,
          completed: false,
          tasks: {
            babyReceived: false,
            counseling: {
              completed: false,
              doctorName: '',
              remark: '',
              assessment: ''
            },
            piccline: false,
            ffpPrp: false,
            prbc: false,
            treatmentEnd: false
          },
          createdAt: new Date().toISOString()
        }));
        localStorage.setItem('picuTasks', JSON.stringify(initialTasks));
        setPicuTasks(initialTasks);
      }
    } catch (error) {
      console.log('Error loading data:', error);
    }
  };

  const handleViewTask = (taskId) => {
    setSelectedTaskId(taskId);
    setCurrentView('details');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedTaskId(null);
    loadData(); // Reload data when going back
  };

  const pendingTasks = picuTasks.filter(task => !task.completed);
  const historyTasks = picuTasks.filter(task => task.completed);

  if (currentView === 'details' && selectedTaskId) {
    return <TaskDetailsView taskId={selectedTaskId} onBack={handleBackToList} />;
  }

  return (
    <div className="p-3 space-y-4 md:p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">PICU Tasks</h1>
        <p className="text-gray-600">Manage PICU patient tasks and treatment progress</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setActiveTab('pending')}
              className={`flex items-center gap-2 py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'pending'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Pending Tasks
              <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                {pendingTasks.length}
              </span>
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 py-4 px-6 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'history'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              History
              <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-full">
                {historyTasks.length}
              </span>
            </button>
          </nav>
        </div>

        {/* Content */}
        <div className="overflow-auto" style={{ maxHeight: 'calc(100vh - 250px)' }}>
          {activeTab === 'pending' ? (
            <TaskTable tasks={pendingTasks} onView={handleViewTask} type="pending" />
          ) : (
            <TaskTable tasks={historyTasks} onView={handleViewTask} type="history" />
          )}
        </div>
      </div>
    </div>
  );
};

// Task Table Component
const TaskTable = ({ tasks, onView, type }) => {
  if (tasks.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500">
        <Baby className="mx-auto mb-2 w-12 h-12 text-gray-300" />
        <p className="text-lg font-medium text-gray-900">
          {type === 'pending' ? 'No pending tasks' : 'No completed tasks'}
        </p>
        <p className="text-sm">
          {type === 'pending' ? 'All PICU tasks are completed' : 'Completed tasks will appear here'}
        </p>
      </div>
    );
  }

  return (
    <table className="min-w-full divide-y divide-gray-200">
      <thead className="bg-gray-50 sticky top-0 z-10">
        <tr>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Action</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Admission No.</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">PICU No</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Type</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Mother Name</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Mobile Number</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Status</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Weight</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Maturity</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Prematurity</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Case Type</th>
          <th className="px-4 py-3 text-xs font-semibold tracking-wider text-left text-gray-700 uppercase">Age</th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {tasks.map((task) => (
          <tr key={task.id} className="hover:bg-gray-50">
            <td className="px-4 py-3 whitespace-nowrap">
              <button
                onClick={() => onView(task.id)}
                className={`flex items-center gap-1 px-3 py-1.5 text-sm text-white rounded-lg shadow-sm transition-colors ${
                  type === 'pending' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'
                }`}
              >
                View
              </button>
            </td>
            <td className="px-4 py-3 text-sm font-medium text-gray-900 whitespace-nowrap">
              {task.admissionNo}
            </td>
            <td className="px-4 py-3 text-sm font-medium text-blue-600 whitespace-nowrap">
              {task.picuNo}
            </td>
            <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
              <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                task.type === 'Inborn' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
              }`}>
                {task.type}
              </span>
            </td>
            <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
              {task.patientName}
            </td>
            <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
              {task.mobileNumber}
            </td>
            <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
              <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
                task.status === 'Maturity' ? 'bg-purple-100 text-purple-800' : 'bg-pink-100 text-pink-800'
              }`}>
                {task.status}
              </span>
            </td>
            <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
              {task.weight} kg
            </td>
            <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
              {task.maturity || 'N/A'}
            </td>
            <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
              {task.prematurity || 'N/A'}
            </td>
            <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
              {task.caseType || 'N/A'}
            </td>
            <td className="px-4 py-3 text-sm text-gray-900 whitespace-nowrap">
              {task.babyAge || task.age}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

// Task Details View Component
const TaskDetailsView = ({ taskId, onBack }) => {
  const [taskData, setTaskData] = useState(null);
  const [tasks, setTasks] = useState({
    babyReceived: false,
    counseling: {
      completed: false,
      doctorName: '',
      remark: '',
      assessment: ''
    },
    piccline: false,
    ffpPrp: false,
    prbc: false,
    treatmentEnd: false
  });

  useEffect(() => {
    loadTaskData();
  }, [taskId]);

  const loadTaskData = () => {
    try {
      const storedTasks = localStorage.getItem('picuTasks');
      if (storedTasks) {
        const allTasks = JSON.parse(storedTasks);
        const task = allTasks.find(t => t.id === taskId);
        
        if (task) {
          setTaskData(task);
          if (task.tasks) {
            setTasks(task.tasks);
          }
        }
      }
    } catch (error) {
      console.log('Error loading task data:', error);
    }
  };

  const handleCheckboxChange = (taskName) => {
    setTasks(prev => ({
      ...prev,
      [taskName]: !prev[taskName]
    }));
  };

  const handleCounselingChange = (field, value) => {
    setTasks(prev => ({
      ...prev,
      counseling: {
        ...prev.counseling,
        [field]: value
      }
    }));
  };

  const handleCounselingComplete = () => {
    if (tasks.counseling.doctorName && tasks.counseling.remark && tasks.counseling.assessment) {
      setTasks(prev => ({
        ...prev,
        counseling: {
          ...prev.counseling,
          completed: !prev.counseling.completed
        }
      }));
    } else {
      alert('Please fill in all counseling fields (Doctor Name, Remark, and Assessment) before marking as complete.');
    }
  };

  const handleSave = () => {
    try {
      const storedTasks = localStorage.getItem('picuTasks');
      const allTasks = storedTasks ? JSON.parse(storedTasks) : [];
      
      const allTasksCompleted = 
        tasks.babyReceived &&
        tasks.counseling.completed &&
        tasks.piccline &&
        tasks.ffpPrp &&
        tasks.prbc &&
        tasks.treatmentEnd;

      const updatedTasks = allTasks.map(task => {
        if (task.id === taskId) {
          return {
            ...task,
            tasks: tasks,
            completed: allTasksCompleted,
            completedAt: allTasksCompleted ? new Date().toISOString() : null,
            updatedAt: new Date().toISOString()
          };
        }
        return task;
      });

      localStorage.setItem('picuTasks', JSON.stringify(updatedTasks));
      
      if (allTasksCompleted) {
        alert('All tasks completed! Patient moved to history.');
      } else {
        alert('Tasks saved successfully!');
      }
      
      onBack();
    } catch (error) {
      console.log('Error saving tasks:', error);
      alert('Error saving tasks. Please try again.');
    }
  };

  if (!taskData) {
    return (
      <div className="p-6 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-gray-500">Loading task details...</p>
        </div>
      </div>
    );
  }

  const allTasksCompleted = 
    tasks.babyReceived &&
    tasks.counseling.completed &&
    tasks.piccline &&
    tasks.ffpPrp &&
    tasks.prbc &&
    tasks.treatmentEnd;

  const completedCount = [
    tasks.babyReceived,
    tasks.counseling.completed,
    tasks.piccline,
    tasks.ffpPrp,
    tasks.prbc,
    tasks.treatmentEnd
  ].filter(Boolean).length;

  return (
    <div className="p-3 space-y-4 md:p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">PICU Task Details</h1>
          <p className="text-gray-600">Manage patient treatment checklist</p>
        </div>
      </div>

      {/* Patient Info Card */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Patient Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-600">Admission No.</p>
            <p className="font-medium text-gray-900">{taskData.admissionNo}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">PICU No.</p>
            <p className="font-medium text-blue-600">{taskData.picuNo}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Mother Name</p>
            <p className="font-medium text-gray-900">{taskData.patientName}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Mobile Number</p>
            <p className="font-medium text-gray-900">{taskData.mobileNumber}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Type</p>
            <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
              taskData.type === 'Inborn' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
            }`}>
              {taskData.type}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-600">Status</p>
            <span className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${
              taskData.status === 'Maturity' ? 'bg-purple-100 text-purple-800' : 'bg-pink-100 text-pink-800'
            }`}>
              {taskData.status}
            </span>
          </div>
          <div>
            <p className="text-sm text-gray-600">Weight</p>
            <p className="font-medium text-gray-900">{taskData.weight} kg</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Maturity</p>
            <p className="font-medium text-gray-900">{taskData.maturity || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Prematurity</p>
            <p className="font-medium text-gray-900">{taskData.prematurity || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Case Type</p>
            <p className="font-medium text-gray-900">{taskData.caseType || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Baby Age</p>
            <p className="font-medium text-gray-900">{taskData.babyAge || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Age</p>
            <p className="font-medium text-gray-900">{taskData.age}</p>
          </div>
        </div>
      </div>

      {/* Task Checklist */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Treatment Checklist</h2>
        
        <div className="space-y-4">
          {/* Baby Received */}
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
               onClick={() => handleCheckboxChange('babyReceived')}>
            {tasks.babyReceived ? (
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
            )}
            <span className={`text-base font-medium ${tasks.babyReceived ? 'text-green-700' : 'text-gray-700'}`}>
              Baby Received
            </span>
          </div>

          {/* Counseling By Dr */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-3 mb-3 cursor-pointer hover:bg-gray-100 p-2 rounded -m-2"
                 onClick={handleCounselingComplete}>
              {tasks.counseling.completed ? (
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
              ) : (
                <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
              )}
              <span className={`text-base font-medium ${tasks.counseling.completed ? 'text-green-700' : 'text-gray-700'}`}>
                Counseling By Dr
              </span>
            </div>
            
            <div className="ml-9 space-y-3">
              {/* Doctor Name */}
              <div>
                <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                  <User className="w-4 h-4" />
                  Doctor Name *
                </label>
                <select
                  value={tasks.counseling.doctorName}
                  onChange={(e) => handleCounselingChange('doctorName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Doctor</option>
                  <option value="Dr. Sharma">Dr. Sharma</option>
                  <option value="Dr. Patel">Dr. Patel</option>
                  <option value="Dr. Kumar">Dr. Kumar</option>
                  <option value="Dr. Singh">Dr. Singh</option>
                  <option value="Dr. Gupta">Dr. Gupta</option>
                </select>
              </div>

              {/* Remark */}
              <div>
                <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                  <MessageSquare className="w-4 h-4" />
                  Remark *
                </label>
                <textarea
                  value={tasks.counseling.remark}
                  onChange={(e) => handleCounselingChange('remark', e.target.value)}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter counseling remarks..."
                />
              </div>

              {/* Assessment */}
              <div>
                <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700">
                  <Calendar className="w-4 h-4" />
                  Assessment *
                </label>
                <textarea
                  value={tasks.counseling.assessment}
                  onChange={(e) => handleCounselingChange('assessment', e.target.value)}
                  rows="3"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter assessment details..."
                />
              </div>
            </div>
          </div>

          {/* Piccline/Centralline */}
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
               onClick={() => handleCheckboxChange('piccline')}>
            {tasks.piccline ? (
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
            )}
            <span className={`text-base font-medium ${tasks.piccline ? 'text-green-700' : 'text-gray-700'}`}>
              Piccline/Centralline
            </span>
          </div>

          {/* FFP/PRP */}
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
               onClick={() => handleCheckboxChange('ffpPrp')}>
            {tasks.ffpPrp ? (
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
            )}
            <span className={`text-base font-medium ${tasks.ffpPrp ? 'text-green-700' : 'text-gray-700'}`}>
              FFP/PRP
            </span>
          </div>

          {/* PRBC */}
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
               onClick={() => handleCheckboxChange('prbc')}>
            {tasks.prbc ? (
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
            )}
            <span className={`text-base font-medium ${tasks.prbc ? 'text-green-700' : 'text-gray-700'}`}>
              PRBC
            </span>
          </div>

          {/* Treatment END */}
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
               onClick={() => handleCheckboxChange('treatmentEnd')}>
            {tasks.treatmentEnd ? (
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
            ) : (
              <Circle className="w-6 h-6 text-gray-400 flex-shrink-0" />
            )}
            <span className={`text-base font-medium ${tasks.treatmentEnd ? 'text-green-700' : 'text-gray-700'}`}>
              Treatment END
            </span>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
            <span className="text-sm font-semibold text-blue-600">
              {completedCount} / 6
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(completedCount / 6) * 100}%` }}
            />
          </div>
        </div>

        {allTasksCompleted && (
          <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-800 font-medium flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              All tasks completed! This patient will be moved to history after saving.
            </p>
          </div>
        )}

        {/* Save Button */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
          >
            <Save className="w-5 h-5" />
            Save Tasks
          </button>
        </div>
      </div>
    </div>
  );
};

export default PICUTaskManagement;