import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';

import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard/Dashboard';
import AdminLabAdvice from './pages/admin/Lab/Labadvice';
import Admission from './pages/admin/Admission/Admission';
import DepartmentSelection from './pages/admin/Admission/DepartmentSelection';
import IPDAdmission from './pages/admin/IPD/IPDAdmission';
import NursesTask from './pages/admin/PMS/Nursestask';
//import RMOTask from './pages/admin/PMS/RMOTask';
import LabPaymentSlip from './pages/admin/Lab/Labpaymentslip';
import LabXray from './pages/admin/Lab/Labxray';
import LabCT from './pages/admin/Lab/LabCT';
import LabUSG from './pages/admin/Lab/Labusg';
import AdminLayout from './layouts/AdminLayout';
import NotFound from './pages/NotFound';
import Pathology from './pages/admin/Lab/Pathology';
import PharmacyIndent from './pages/admin/Pharmacy/PharmacyIndent';
import PharmacyApproval from './pages/admin/Pharmacy/PharmacyApproval';
import PharmacyStore from './pages/admin/Pharmacy/PharmacyStore';
import DischargePatient from './pages/admin/Discharge/Dischargepatient';
import InitiationRMO from './pages/admin/Discharge/InitiationRMO';
import CompleteFileWork from './pages/admin/Discharge/CompleteFileWork';
import ConcernDepartment from './pages/admin/Discharge/ConcernDepartment';
import ConcernAuthority from './pages/admin/Discharge/ConcernAuthority';
import DischargeBill from './pages/admin/Discharge/DischargeBill';
import ProfilePatient from './pages/admin/PatientProfile/ProfilePatient';
import ProfilePatientDetails from './pages/admin/PatientProfile/ProfilePatientDetails';
import Picu from './pages/admin/PICU/Picu';
import PicuTask from './pages/admin/PICU/PicuTask';
import NICUPage from './pages/admin/NICU/Nicu';
import NicuTaskDetails from './pages/admin/NICU/NicuTask';

function App() {
  const { user, loading } = useAuth();

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route 
        path="/login" 
        element={
          user ? (
            <Navigate to="/admin/dashboard" replace />
          ) : (
            <Login />
          )
        } 
      />
      
      {/* Admin Routes */}
      <Route 
        path="/admin/*" 
        element={
          <RequireAuth role="admin">
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        
        {/* Patient Profile Routes */}
        <Route path="patient-profile" element={<ProfilePatient />} />
        <Route path="patient-profile/:id" element={<ProfilePatientDetails />} />
        
        {/* Admission Routes */}
        <Route path="admission/add-patient" element={<Admission />} />
        <Route path="admission/department-selection" element={<DepartmentSelection />} />
        
        {/* IPD Routes */}
        <Route path="ipd/admission" element={<IPDAdmission />} />
        <Route path="ipd/nurses-task" element={<NursesTask />} />
        
        {/* PMS Routes */}
        <Route path="pms/nurses-task" element={<NursesTask />} />
       {/* <Route path="pms/rmo-task" element={<RMOTask />} /> */}
        
        {/* Lab Routes */}
        <Route path="lab/advice" element={<AdminLabAdvice />} />
        <Route path="lab/payment-slip" element={<LabPaymentSlip />} />
        <Route path="lab/xray" element={<LabXray />} />
        <Route path="lab/ct-scan" element={<LabCT />} />
        <Route path="lab/usg" element={<LabUSG />} />
        <Route path="lab/pathology" element={<Pathology />} />
        
        {/* Pharmacy Routes */}
        <Route path="pharmacy/indent" element={<PharmacyIndent />} />
        <Route path="pharmacy/approval" element={<PharmacyApproval />} />
        <Route path="pharmacy/store" element={<PharmacyStore />} />
        
        {/* Discharge Routes */}
        <Route path="discharge/patient" element={<DischargePatient />} />
        <Route path="discharge/initiation" element={<InitiationRMO />} />
        <Route path="discharge/complete-file" element={<CompleteFileWork />} />
        <Route path="discharge/concern-department" element={<ConcernDepartment />} />
        <Route path="discharge/concern-authority" element={<ConcernAuthority />} />
        <Route path="discharge/bill" element={<DischargeBill />} />

        {/* PICU Routes */}
        <Route path="picu" element={<Picu />} />
        <Route path="picu/task" element={<PicuTask />} />

        {/* NICU Routes */}
        <Route path="nicu" element={<NICUPage />} />
        <Route path="nicu/task" element={<NicuTaskDetails />} />
      </Route>
      
      {/* Root route */}
      <Route 
        path="/" 
        element={
          <Navigate to={user ? '/admin/dashboard' : '/login'} replace />
        } 
      />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

// Authentication guard component
function RequireAuth({ children, role }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (role && user.role !== role) {
    return <Navigate to="/admin/dashboard" replace />;
  }
  
  return children;
}

export default App;