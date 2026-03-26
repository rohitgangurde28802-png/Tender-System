import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import AppLayout from './pages/AppLayout';
import Dashboard from './pages/Dashboard';
import TenderList from './pages/Tenders/TenderList';
import TenderDetail from './pages/Tenders/TenderDetail';
import TenderCreate from './pages/Tenders/TenderCreate';
import BidManagement from './pages/Bids/BidManagement';
import Evaluation from './pages/Evaluation';
import Approvals from './pages/Approvals';
import VendorManagement from './pages/VendorManagement';
import ExecutiveDashboard from './pages/Dashboards/ExecutiveDashboard';
import FinanceDashboard from './pages/Dashboards/FinanceDashboard';
import VendorAnalytics from './pages/Dashboards/VendorAnalytics';
import AuditDashboard from './pages/Dashboards/AuditDashboard';
import AuditTrail from './pages/AuditTrail';
import Reports from './pages/Reports';
import Notifications from './pages/Notifications';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
}

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />
      <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="tenders" element={<TenderList />} />
        <Route path="tenders/create" element={<TenderCreate />} />
        <Route path="tenders/:id" element={<TenderDetail />} />
        <Route path="bids" element={<BidManagement />} />
        <Route path="evaluation" element={<Evaluation />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="vendors" element={<VendorManagement />} />
        <Route path="dashboard/executive" element={<ExecutiveDashboard />} />
        <Route path="dashboard/finance" element={<FinanceDashboard />} />
        <Route path="dashboard/vendor-analytics" element={<VendorAnalytics />} />
        <Route path="dashboard/audit" element={<AuditDashboard />} />
        <Route path="audit-trail" element={<AuditTrail />} />
        <Route path="reports" element={<Reports />} />
        <Route path="notifications" element={<Notifications />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
