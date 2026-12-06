import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Materi from './pages/Materi';
import DetailMateri from './pages/DetailMateri';
import BacaMateri from './pages/BacaMateri';
import Quiz from './pages/Quiz';
import About from './pages/About';
import Credits from './pages/Credits';
import BottomNav from './components/BottomNav';

const PlaceholderPage = ({ title }) => (
  <div className="min-h-screen max-w-[430px] mx-auto bg-amber-50 flex flex-col items-center justify-center p-6 pb-24 text-center">
    <h1 className="font-game text-2xl font-bold text-amber-900">Halaman {title}</h1>
    <p className="text-sm text-amber-700 mt-2">Siap di-slicing pada tahap berikutnya!</p>
    <BottomNav />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/materi" element={<Materi />} />
        <Route path="/materi/:temaId" element={<DetailMateri />} />
        <Route path="/materi/:temaId/:modulId" element={<BacaMateri />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/about" element={<About />} />
        <Route path="/credits" element={<Credits />} />
        <Route path="/credits" element={<PlaceholderPage title="Credits" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;