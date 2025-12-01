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

const Sidebar = ({ isOpen,isMobile}) => {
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
            className={`sidebar ${
                isOpen || hoverOpen ? 'sidebar-open' : 'sidebar-closed'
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
                    <li className='nav-item'>
                        <span
                            className={`text-muted fw-bold font-inter ${
                                isOpen || hoverOpen
                                    ? ''
                                    : 'd-flex align-items-center justify-content-center fs-4'
                            }`}
                        >
                            {isOpen || hoverOpen
                                ? 'CUSTOMER MANAGEMENT'
                                : '...'}
                        </span>
                    </li>
                    <li className='nav-item-li'>
                        <Link
                            to=''
                            className='nav-link d-flex align-items-center text-black text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevents navigation
                                toggleMenu('clientManagement');
                            }}
                        >
                            <i
                                data-feather='users'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Client Management'}
                            <span className='ms-auto'>
                                <FontAwesomeIcon
                                    icon={
                                        openMenus.clientManagement
                                            ? faChevronDown
                                            : faChevronRight
                                    }
                                    className='cursor-pointer'
                                />
                            </span>
                        </Link>
                    </li>
                    {openMenus.clientManagement && (
                        <ul className='nav flex-column'>
                            <li
                                className={`nav-item-li ${
                                    pathName === '/client-masters'
                                        ? 'active'
                                        : ''
                                }`}
                            >
                                <Link
                                    to='/client-masters'
                                    className='nav-link d-flex align-items-center text-black text-muted'
                                >
                                    {(isOpen || hoverOpen) && 'Client Masters'}
                                </Link>
                            </li>
                        </ul>
                    )}
                    <li className='nav-item'>
                        <span
                            className={`text-muted fw-bold font-inter ${
                                isOpen || hoverOpen
                                    ? ''
                                    : 'd-flex align-items-center justify-content-center fs-4'
                            }`}
                        >
                            {isOpen || hoverOpen ? 'ORDER MANAGEMENT' : '...'}
                        </span>
                    </li>
                    <li
                        className={`nav-item-li ${
                            pathName === '/work-order' ? 'active' : ''
                        }`}
                    >
                        <Link
                            to='/work-order'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i
                                data-feather='clipboard'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Work Order Management'}
                        </Link>
                    </li>
                    <li className='nav-item-li'>
                        <Link
                            to=''
                            className='nav-link d-flex align-items-center text-black text-muted'
                            onClick={(e) => {
                                e.preventDefault(); // Prevents navigation
                                toggleMenu('operationsManagement');
                            }}
                        >
                            <i
                                data-feather='activity'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Operations Management'}
                            <span className='ms-auto'>
                                <FontAwesomeIcon
                                    icon={
                                        openMenus.operationsManagement
                                            ? faChevronDown
                                            : faChevronRight
                                    }
                                    className='cursor-pointer'
                                />
                            </span>
                        </Link>
                    </li>
                    {openMenus.operationsManagement && (
                        <ul className='nav flex-column'>
                            <li
                                className={`nav-item-li ${
                                    pathName === '/projects' ? 'active' : ''
                                }`}
                            >
                                <Link
                                    to='/projects'
                                    className='nav-link d-flex align-items-center text-black text-muted'
                                >
                                    {(isOpen || hoverOpen) &&
                                        'Order Operation Mappings'}
                                </Link>
                            </li>
                        </ul>
                    )}
                    <li className='nav-item'>
                        <span
                            className={`text-muted fw-bold font-inter ${
                                isOpen || hoverOpen
                                    ? ''
                                    : 'd-flex align-items-center justify-content-center fs-4'
                            }`}
                        >
                            {isOpen || hoverOpen ? 'PRODUCTION' : '...'}
                        </span>
                    </li>
                    <li
                        className={`nav-item-li ${
                            pathName === '/customers' ? 'active' : ''
                        }`}
                    >
                        <Link
                            to='/customers'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i
                                data-feather='layers'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Production Schedule'}
                        </Link>
                    </li>
                    <li
                        className={`nav-item-li ${
                            pathName === '/customers' ? 'active' : ''
                        }`}
                    >
                        <Link
                            to='/customers'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i
                                data-feather='briefcase'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Job Card'}
                        </Link>
                    </li>
                    <li
                        className={`nav-item-li ${
                            pathName === '/customers' ? 'active' : ''
                        }`}
                    >
                        <Link
                            to='/customers'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i
                                data-feather='check-circle'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Quality Assurance'}
                        </Link>
                    </li>
                    <li
                        className={`nav-item-li ${
                            pathName === '/customers' ? 'active' : ''
                        }`}
                    >
                        <Link
                            to='/customers'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i
                                data-feather='send'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Dispatch'}
                        </Link>
                    </li>
                    <li className='nav-item'>
                        <span
                            className={`text-muted fw-bold font-inter ${
                                isOpen || hoverOpen
                                    ? ''
                                    : 'd-flex align-items-center justify-content-center fs-4'
                            }`}
                        >
                            {isOpen || hoverOpen
                                ? 'MACHINE MAINTENANCE'
                                : '...'}
                        </span>
                    </li>
                    <li
                        className={`nav-item-li ${
                            pathName === '/customers' ? 'active' : ''
                        }`}
                    >
                        <Link
                            to='/customers'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i
                                data-feather='tool'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) &&
                                'Preventive Maintenance Schedule'}
                        </Link>
                    </li>
                    <li
                        className={`nav-item-li ${
                            pathName === '/customers' ? 'active' : ''
                        }`}
                    >
                        <Link
                            to='/customers'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i
                                data-feather='shield'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Preventive Maintenance'}
                        </Link>
                    </li>
                    <li
                        className={`nav-item-li ${
                            pathName === '/customers' ? 'active' : ''
                        }`}
                    >
                        <Link
                            to='/customers'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i
                                data-feather='alert-triangle'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Breakdown Maintenance'}
                        </Link>
                    </li>
                    <li
                        className={`nav-item-li ${
                            pathName === '/customers' ? 'active' : ''
                        }`}
                    >
                        <Link
                            to='/customers'
                            className='nav-link d-flex align-items-center text-black text-muted'
                        >
                            <i
                                data-feather='file-text'
                                className='me-2 custom-icon'
                            ></i>{' '}
                            {(isOpen || hoverOpen) && 'Maintenance Job Card'}
                        </Link>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Sidebar;
