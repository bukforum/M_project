import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/home';
import Aa from './components/Aa';
import Bb from './components/Bb';
import Cc from './components/Cc';
import NoPage from './components/NoPage';
import Aaa from './components/Aaa';
import Aab from './components/Aab';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="aa" element={<Aa />}>
            <Route index element={<Navigate to="aaa" replace />} />
            <Route path="aaa" element={<Aaa />} />
            <Route path="aab" element={<Aab />} />
          </Route>
          <Route path="bb" element={<Bb />} />
          <Route path="cc" element={<Cc />} />
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
