import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Gallery from './pages/Gallery';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/album/:id" element={<Gallery />} />
          <Route path="/about" element={<div className="py-20 text-center font-serif text-3xl">About DML Reddy studio</div>} />
          <Route path="/contact" element={<div className="py-20 text-center font-serif text-3xl">Contact Us</div>} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
