import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AboutUs from './views/AboutUs';
import ContactUs from './views/ContactUs';
import Faq from './views/Faq';
import Landing from './views/Landing';
import NotFound from './views/NotFound';

class AppRoutes extends Component {
    render() {
        return (
            <Router>
                <Routes>
                    <Route path="/about-us" element={<AboutUs />} />
                    <Route path="/contact-us" element={<ContactUs />} />
                    <Route path="/faq" element={<Faq />} />
                    <Route path="/" element={<Landing />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Router>
        );
    };
};

export default AppRoutes;
