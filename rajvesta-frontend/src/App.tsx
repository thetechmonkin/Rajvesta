import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";
import Home from "./pages/Home";
import PackageDetail from "./pages/PackageDetail";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/package/:id" element={<PackageDetail />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
