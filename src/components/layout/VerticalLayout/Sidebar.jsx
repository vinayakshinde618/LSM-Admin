import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faChevronDown,
    faChevronRight,
} from '@fortawesome/free-solid-svg-icons';
import logo from '../../../assets/lllogo.png';
import smlogo from '../../../assets/LogicAbsolute-48x48.png';
import '../../../style/fonts.css'
import feather from 'feather-icons';

const Sidebar = ({ isOpen, isMobile }) => {
    const [openMenus, setOpenMenus] = useState({
        clientManagement: false,
        operationsManagement: false,
        projectResources: false,
        maintenance: false,
        softManual: false,
        vendorPortalPO: false,
    });
    const [hoverOpen, setHoverOpen] = useState(false);
    const location = useLocation();
    const pathName = location.pathname;
    useEffect(() => {
        feather.replace(); // Initialize Feather icons
    }, []);
    const toggleMenu = (menu) => {
        setOpenMenus((prevState) => ({
            ...prevState,
            [menu]: !prevState[menu],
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
            className={`sidebar ${isOpen || hoverOpen ? 'sidebar-open' : 'sidebar-closed'
                }`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className='d-flex justify-content-between align-items-center logobox'>
                {isOpen || hoverOpen ? (
                    <img
                        src={logo}
                        alt='LOGIC ABSOLUTE'
                        className='img-fluid mb-1'
                    />
                ) : (
                    <img src={smlogo} alt='LA' className='img-fluid' />
                )}
            </div>
            <div className='flex-grow-1 custom-scroll p-1'>
                <ul className='nav flex-column'>
                    <li
                        className={`nav-item-li ${pathName === '/dashboard' ? 'active' : ''}`}
                    >
                        <Link
                            to='/dashboard'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i data-feather='grid' className='me-2 custom-icon'></i> Dashboard
                        </Link>
                    </li>

                    <li
                        className={`nav-item-li ${pathName === '/seat-booking' ? 'active' : ''}`}
                    >
                        <Link
                            to='/seat-booking'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i data-feather='layout' className='me-2 custom-icon'></i> Seat Booking Management
                        </Link>
                    </li>

                    <li className='nav-item-li'>
                        <Link
                            to='#'
                            className='nav-link d-flex align-items-center text-black text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevents navigation
                                toggleMenu('clientManagement');
                            }}
                        >
                            <i data-feather='bar-chart-2' className='me-2 custom-icon'></i> {(isOpen || hoverOpen) && 'Reports'}
                            <span className='ms-auto'>
                                <FontAwesomeIcon
                                    icon={openMenus.clientManagement ? faChevronDown : faChevronRight}
                                    className='cursor-pointer'
                                />
                            </span>
                        </Link>
                    </li>

                    {openMenus.clientManagement && (
                        <ul className='nav flex-column ms-3'>
                            <li className={`nav-item-li ${pathName === '/expenses-report' ? 'active' : ''}`}>
                                <Link
                                    to='/expenses-report'
                                    className='nav-link d-flex align-items-center text-black text-muted'
                                >
                                    <i data-feather='file-text' className='me-2 custom-icon'></i> {(isOpen || hoverOpen) && 'Expenses Report'}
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
