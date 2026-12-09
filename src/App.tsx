import { ThemeProvider } from '@mui/system';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router'
import Footer from './components/top-level/Footer'
import Navbar from './components/top-level/Navbar'
import About from './routes/About'
import Home from './routes/Home'
import Work from './routes/Work'
import { theme } from './utils/theme';
import Paper from '@mui/material/Paper';

const App = () => (
  <ThemeProvider theme={theme}>
    {window.location.pathname !== '/' && (<Navbar />)}
    <Paper square sx={{flexGrow: 1}}>
    <Router basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="work" element={<Work />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
    </Paper>
    <Footer />
  </ThemeProvider>
);

export default App;
