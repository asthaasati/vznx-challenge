import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import ProjectDashboardPage from './pages/ProjectDashboardPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import TeamOverviewPage from './pages/TeamOverviewPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="p-4 md:p-8 max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<ProjectDashboardPage />} />
          <Route path="/project/:projectId" element={<ProjectDetailPage />} />
          <Route path="/team" element={<TeamOverviewPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;