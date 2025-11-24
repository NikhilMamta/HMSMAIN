import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, CheckCircle, User, Stethoscope, Droplets, Heart, Clock } from 'lucide-react';

const PicuTaskDetails = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [taskData, setTaskData] = useState({
    babyReceived: false,
    counseling: { completed: false, doctor: '', remark: '', assessment: '' },
    piccline: false,
    ffpPrp: false,
    prbc: false,
    treatmentEnd: false
  });

  useEffect(() => {
    loadTask();
  }, [taskId]);

  const loadTask = () => {
    try {
      const storedTasks = localStorage.getItem('picuTasks');
      const tasks = storedTasks ? JSON.parse(storedTasks) : [];
      const currentTask = tasks.find(t => t.id === taskId);
      
      if (currentTask) {
        setTask(currentTask);
        setTaskData(currentTask.tasks || {
          babyReceived: false,
          counseling: { completed: false, doctor: '', remark: '', assessment: '' },
          piccline: false,
          ffpPrp: false,
          prbc: false,
          treatmentEnd: false
        });
      }
    } catch (error) {
      console.log('Error loading task:', error);
    }
  };

  const handleTaskUpdate = (field, value) => {
    if (field.startsWith('counseling.')) {
      const counselingField = field.replace('counseling.', '');
      setTaskData(prev => ({
        ...prev,
        counseling: {
          ...prev.counseling,
          [counselingField]: value
        }
      }));
    } else {
      setTaskData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSave = () => {
    try {
      const storedTasks = localStorage.getItem('picuTasks');
      const tasks = storedTasks ? JSON.parse(storedTasks) : [];
      
      const updatedTasks = tasks.map(t => {
        if (t.id === taskId) {
          const updatedTask = {
            ...t,
            tasks: taskData,
            updatedAt: new Date().toISOString()
          };

          // Check if all tasks are completed
          const allTasksCompleted = 
            taskData.babyReceived &&
            taskData.counseling.completed &&
            taskData.piccline &&
            taskData.ffpPrp &&
            taskData.prbc &&
            taskData.treatmentEnd;

          if (allTasksCompleted && !t.completed) {
            updatedTask.completed = true;
            updatedTask.completedAt = new Date().toISOString();
          }

          return updatedTask;
        }
        return t;
      });

      localStorage.setItem('picuTasks', JSON.stringify(updatedTasks));
      navigate('/admin/picu/task');
    } catch (error) {
      console.log('Error saving task:', error);
    }
  };

  const allTasksCompleted = 
    taskData.babyReceived &&
    taskData.counseling.completed &&
    taskData.piccline &&
    taskData.ffpPrp &&
    taskData.prbc &&
    taskData.treatmentEnd;

  if (!task) {
    return (
      <div className="p-6 text-center">
        <p>Loading task details...</p>
      </div>
    );
  }

  return (
    <div className="p-3 space-y-6 md:p-6 bg-gray-50 min-h-[75vh]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/picu/task')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Tasks
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">PICU Task Checklist</h1>
            <p className="text-gray-600">Complete all tasks for {task.patientName}</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-sm text-gray-600">Admission No: <span className="font-medium">{task.admissionNo}</span></p>
          <p className="text-sm text-gray-600">PICU No: <span className="font-medium">{task.picuNo}</span></p>
        </div>
      </div>

      {/* Patient Info Card */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">Patient Name</p>
              <p className="font-medium text-gray-900">{task.patientName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Stethoscope className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">Case Type</p>
              <p className="font-medium text-gray-900">{task.caseType}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Droplets className="w-5 h-5 text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">Status</p>
              <p className="font-medium text-gray-900">{task.status}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-red-600" />
            <div>
              <p className="text-sm text-gray-600">Weight</p>
              <p className="font-medium text-gray-900">{task.weight} kg</p>
            </div>
          </div>
        </div>
      </div>

      {/* Task Checklist */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6 space-y-6">
          {/* Baby Received */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-900">Baby Received</h3>
              <p className="text-sm text-gray-600">Confirm baby has been received in PICU</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={taskData.babyReceived}
                onChange={(e) => handleTaskUpdate('babyReceived', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Counseling by Dr */}
          <div className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-medium text-gray-900">Counseling by Dr</h3>
                <p className="text-sm text-gray-600">Doctor counseling and assessment</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={taskData.counseling.completed}
                  onChange={(e) => handleTaskUpdate('counseling.completed', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
            
            {taskData.counseling.completed && (
              <div className="grid grid-cols-1 gap-4 mt-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Doctor Name</label>
                  <input
                    type="text"
                    value={taskData.counseling.doctor}
                    onChange={(e) => handleTaskUpdate('counseling.doctor', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter doctor name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Remark</label>
                  <input
                    type="text"
                    value={taskData.counseling.remark}
                    onChange={(e) => handleTaskUpdate('counseling.remark', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter remark"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Assessment</label>
                  <textarea
                    value={taskData.counseling.assessment}
                    onChange={(e) => handleTaskUpdate('counseling.assessment', e.target.value)}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter assessment details"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Piccline/Centralline */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-900">Piccline/Centralline</h3>
              <p className="text-sm text-gray-600">Central line placement completed</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={taskData.piccline}
                onChange={(e) => handleTaskUpdate('piccline', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* FFP/PRP */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-900">FFP/PRP</h3>
              <p className="text-sm text-gray-600">Fresh Frozen Plasma / Platelet Rich Plasma administered</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={taskData.ffpPrp}
                onChange={(e) => handleTaskUpdate('ffpPrp', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* PRBC */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-900">PRBC</h3>
              <p className="text-sm text-gray-600">Packed Red Blood Cells administered</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={taskData.prbc}
                onChange={(e) => handleTaskUpdate('prbc', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Treatment END */}
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <h3 className="font-medium text-gray-900">Treatment END</h3>
              <p className="text-sm text-gray-600">All treatments completed</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={taskData.treatmentEnd}
                onChange={(e) => handleTaskUpdate('treatmentEnd', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>

        {/* Progress and Save */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-600" />
                <span className="text-sm text-gray-600">
                  Progress: {Object.values(taskData).filter(v => 
                    typeof v === 'boolean' ? v : v.completed
                  ).length} of 6 tasks completed
                </span>
              </div>
              {allTasksCompleted && (
                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">All tasks completed!</span>
                </div>
              )}
            </div>
            
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PicuTaskDetails;