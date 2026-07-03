import './App.css'
import { Hashrouter as Router, Routes, Route } from 'react-router-dom';
import { App } from './App.jsx'
import { AboutUs } from './AboutUs.jsx'

function AboutUsRoute() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/about" element={<AboutUsRoute />} />
            </Routes>
        </Router>
    );
};
