import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/auth/Login";
import ChooseRole from "./pages/auth/ChooseRole";
import AdminHOD from "./pages/auth/Admin(HOD)"; 
import Faculty from "./pages/auth/Faculty";
import MaintenanceStaff from "./pages/auth/Maintenance_Staff";
import Student from "./pages/auth/Student";
import ForgotPassword from "./pages/auth/ForgotPassword";
import OTP_PAGE from "./pages/auth/OTP_PAGE";
import ChangePassword from "./pages/auth/changePassword";
import SuperAdminDashboard from "./pages/superadmin/SuperAdminDashboard";
import ManageDepartments from "./pages/superadmin/ManageDepartments";
import EditDept from "./pages/superadmin/EditDept";
import ManageAdmins from "./pages/superadmin/ManageAdmins";
import EditAdmin from "./pages/superadmin/EditAdmin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import FacultyManagement from "./pages/admin/FacultyManagement";
import TimetableBuilder from "./pages/admin/TimetableBuilder";
import Reports from "./pages/admin/Reports";
import AddFaculty from "./pages/admin/AddFaculty";
import EditFaculty from "./pages/admin/EditFaculty";
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import MyTimetable from "./pages/faculty/MyTimetable";
import ReportIssue from "./pages/faculty/ReportIssue";
import SearchClassroom from "./pages/faculty/SearchClassroom";
import Profile from "./pages/faculty/Profile";
import StudentDashboard from "./pages/student/StudentDashboard";
import ViewTimetable from "./pages/student/ViewTimetable";
import FreeRoomFinder from "./pages/student/FreeRoomFinder";
import StudentReportIssue from "./pages/student/StudentReportIssue";
import MaintenanceDashboard from "./pages/maintenance/MaintenanceDashboard";
import ResolvedRequests from "./pages/maintenance/ResolvedRequests";
import UpdateIssueStatus from "./pages/maintenance/UpdateIssueStatus";
import MaintenanceProfile from "./pages/maintenance/Profile";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />        
        <Route path="/choose-role" element={<ChooseRole />} />
        <Route path="/admin-hod" element={<AdminHOD />} /> 
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/maintenance-staff" element={<MaintenanceStaff />} />
        <Route path="/student" element={<Student />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/otp-verification" element={<OTP_PAGE />} />
        <Route path="/change-password" element={<ChangePassword />} />
        <Route path="/superadmin-dashboard" element={<SuperAdminDashboard />} />
        <Route path="/manage-departments" element={<ManageDepartments />} />
        <Route path="/edit-dept" element={<EditDept />} />
        <Route path="/manage-admins" element={<ManageAdmins />} />
        <Route path="/edit-admin" element={<EditAdmin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/faculty-management" element={<FacultyManagement />} />
        <Route path="/timetable-builder" element={<TimetableBuilder />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/add-faculty" element={<AddFaculty />} />
        <Route path="/edit-faculty" element={<EditFaculty />} />
        <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
        <Route path="/my-timetable" element={<MyTimetable />} />
        <Route path="/report-issue" element={<ReportIssue />} />
        <Route path="/search-classroom" element={<SearchClassroom />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/view-timetable" element={<ViewTimetable />} />
        <Route path="/free-room-finder" element={<FreeRoomFinder />} />
        <Route path="/student-report-issue" element={<StudentReportIssue />} />
        <Route path="/maintenance-dashboard" element={<MaintenanceDashboard />} />
        <Route path="/resolved-requests" element={<ResolvedRequests />} />
        <Route path="/update-issue-status" element={<UpdateIssueStatus />} />
        <Route path="/maintenance-profile" element={<MaintenanceProfile />} />
      </Routes>

    </Router>
  );
};

export default App;
