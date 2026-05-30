import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import Candidates from './pages/Candidates';
import MatchingResults from './pages/MatchingResults';

function App() {
    return (
        <Router>
            <div className="min-h-screen">
                <Navbar />
                <main className="max-w-7xl mx-auto px-6 py-8">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/jobs" element={<Jobs />} />
                        <Route path="/candidates" element={<Candidates />} />
                        <Route path="/matching" element={<MatchingResults />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
