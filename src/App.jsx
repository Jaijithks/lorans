import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import DashboardLayout from './layouts/DashboardLayout';
import Gallery from './pages/Gallery';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Gallery />} />
          <Route path="/gallery" element={<Gallery />} />
        </Route>
      </Routes>
      <Toaster position="top-right" toastOptions={{ className: 'bg-[#1F1F1F] text-[#FAF8F5]' }} />
    </BrowserRouter>
  );
}

export default App;
