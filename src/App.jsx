import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import AllLabs from './components/AllLabs';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/labs" element={<AllLabs />} />
      </Routes>
    </Router>
  );
}

export default App;
