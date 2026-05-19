import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './layout/DashboardLayout';
import Dashboard from './Pages/Dashboard';
import CreateTicket from './Pages/CreateTicket';
import TicketDetail from './Pages/TicketDetail';

function App() {
  return (
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tickets/new" element={<CreateTicket />} />
          <Route path="/tickets/:ticketId" element={<TicketDetail />} />
        </Route>
      </Routes>
  );
}

export default App;
