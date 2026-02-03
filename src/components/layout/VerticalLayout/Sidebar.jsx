import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faChevronDown,
    faChevronRight,
} from '@fortawesome/free-solid-svg-icons';
import smlogo from '../../../assets/LogicAbsolute-48x48.png';
import '../../../style/fonts.css';
import feather from 'feather-icons';

const Sidebar = ({ isOpen, isMobile }) => {
    const [openMenus, setOpenMenus] = useState({
        clientManagement: false,
    });
    const [hoverOpen, setHoverOpen] = useState(false);

    const location = useLocation();
    const pathName = location.pathname;

    useEffect(() => {
        feather.replace();
    }, []);

    const toggleMenu = (menu) => {
        setOpenMenus((prev) => ({
            ...prev,
            [menu]: !prev[menu],
        }));
    };

    const handleMouseEnter = () => {
        if (window.innerWidth > 992 && !isOpen) {
            setHoverOpen(true);
        }
    };

    const handleMouseLeave = () => {
        if (window.innerWidth > 992 && hoverOpen) {
            setHoverOpen(false);
        }
    };

    return (
        <div
            className={`sidebar ${isOpen || hoverOpen ? 'sidebar-open' : 'sidebar-closed'}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* LOGO / TITLE */}
            <div className="d-flex justify-content-between align-items-center logobox px-3 py-2">
                {isOpen || hoverOpen ? (
                    <div style={{ fontFamily: "'Inter','Poppins',sans-serif", fontWeight: 700, letterSpacing: '0.5px' }}>
                        <div style={{
                            fontSize: '22px',
                            fontWeight: '700',
                            color: '#1f2937',
                            lineHeight: '1.2'
                        }}>
                            Library
                        </div>
                        <div style={{
                            fontSize: '14px',
                            fontWeight: '500',
                            color: '#6b7280',
                            letterSpacing: '0.5px'
                        }}>
                            Student Management
                        </div>
                    </div>
                ) : (
                    <img
                        src={smlogo}
                        alt="Logo"
                        className="img-fluid"
                        style={{ width: '40px', height: '40px' }}
                    />
                )}
            </div>

            {/* MENU */}
            <div className="flex-grow-1 custom-scroll p-1">
                <ul className="nav flex-column">

                    <li className={`nav-item-li ${pathName === '/' ? 'active' : ''}`}>
                        <Link to="/" className="nav-link d-flex align-items-center text-muted">
                            <i data-feather="grid" className="me-2 custom-icon"></i>
                            {(isOpen || hoverOpen) && 'Dashboard'}
                        </Link>
                    </li>

                    <li className={`nav-item-li ${pathName === '/seat-booking' ? 'active' : ''}`}>
                        <Link to="/seat-booking" className="nav-link d-flex align-items-center text-muted">
                            <i data-feather="layout" className="me-2 custom-icon"></i>
                            {(isOpen || hoverOpen) && 'Seat Booking Management'}
                        </Link>
                    </li>

                    {/* REPORTS */}
                    <li className="nav-item-li">
                        <Link
                            to="#"
                            className="nav-link d-flex align-items-center text-muted"
                            onClick={(e) => {
                                e.preventDefault();
                                toggleMenu('clientManagement');
                            }}
                        >
                            <i data-feather="bar-chart-2" className="me-2 custom-icon"></i>
                            {(isOpen || hoverOpen) && 'Reports'}
                            <span className="ms-auto">
                                <FontAwesomeIcon
                                    icon={openMenus.clientManagement ? faChevronDown : faChevronRight}
                                />
                            </span>
                        </Link>
                    </li>

                    {openMenus.clientManagement && (
                        <ul className="nav flex-column ms-3">
                            <li className={`nav-item-li ${pathName === '/expenses-report' ? 'active' : ''}`}>
                                <Link
                                    to="/expenses-report"
                                    className="nav-link d-flex align-items-center text-muted"
                                >
                                    <i data-feather="file-text" className="me-2 custom-icon"></i>
                                    {(isOpen || hoverOpen) && 'Expenses Report'}
                                </Link>
                            </li>
                        </ul>
                    )}

                </ul>
            </div>
        </div>
    );
};

export default Sidebar;
