import { useEffect, useState } from "react";
import feather from 'feather-icons';
import profilePic from '../../../assets/profile.png';
import clientLogo from '../../../assets/logo.jpg';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";


const Header = ({ toggleSidebar, isMobile }) => {
    const [show, setShow] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [activeMenu, setActiveMenu] = useState('Administrator');
    const [activeTab, setActiveTab] = useState(0); // Default to first tab (index 0)
    useEffect(() => {
        setIsMounted(true);
    }, []);
    useEffect(() => {
        feather.replace(); // Initialize Feather icons
    }, [showDropdown, activeMenu]);
    const toggleAdminSidebar = () => setShow(!show);
    const menus = {
        Administrator: {
            icon: 'user-check',
            items: [
                { name: 'Menu Masters', path: '/menu-masters' },
                { name: 'Menu Access Masters', path: '/menu-access-masters' },
                { name: 'Branch Master', path: '/branch-masters' },
                { name: 'Floor Masters', path: '/floor-masters' },
                { name: 'Seat Masters', path: '/seat-masters' },
            ],
        },
        'User Management': {
            icon: 'users',
            items: [
                { name: 'Role Masters', path: '/role-masters' },
                { name: 'User Masters', path: '/users-masters' },
                { name: 'Country Masters', path: '/country-masters' },
                { name: 'State Masters', path: '/state-masters' },
                { name: 'City Masters', path: '/city-masters' },
            ],
        },
        'Machine & Operation': {
            icon: 'tool',
            items: [
                {
                    name: 'Machine Masters',
                    path: '/machine-masters',
                },
                {
                    name: 'Operation Type Masters',
                    path: '/operation-type-masters',
                },
                { name: 'Operation Masters', path: '/operation-masters' },
                {
                    name: 'Machine Operation Mappings',
                    path: '/machine-operation-mappings',
                },
            ],
        },
        'Item Management': {
            icon: 'box',
            items: [
                { name: 'Item Categories', path: '/item-categories' },
                { name: 'Item Masters', path: '/item-masters' },
                { name: 'Item Boms', path: '/item-boms' },
                {
                    name: 'Item design documents',
                    path: '/item-design-documents',
                },
            ],
        },
        'Quality Assurance': {
            icon: 'check-circle',
            items: [
                { name: 'QA Checklist Types', path: '/quality-checlist-types' },
                { name: 'QA Checklists', path: '/quality-checlists' },
            ],
        },
        // 'Quality Assurance': {
        //     icon: 'bar-chart-2',
        //     type: 'tabs',
        //     tabs: [
        //         {
        //             label: 'Projects',
        //             icon: 'briefcase',
        //             items: [
        //                 {
        //                     name: 'Internal Schedule Reports',
        //                     path: '/internal-schedule-report',
        //                 },
        //                 {
        //                     name: 'External Schedule Reports',
        //                     path: '/external-schedule-report',
        //                 },
        //             ],
        //         },
        //         {
        //             label: 'Task Management',
        //             icon: 'check-square',
        //             items: [
        //                 {
        //                     name: 'Task Management Report',
        //                     path: '/task-management-report',
        //                 },
        //                 {
        //                     name: 'External Customer Complaint Report',
        //                     path: '/external-customer-complaint-report',
        //                 },
        //                 {
        //                     name: 'ECR Report',
        //                     path: '/ecr-report',
        //                 },
        //             ],
        //         },
        //         {
        //             label: 'Maintenance',
        //             icon: 'tool',
        //             items: [
        //                 {
        //                     name: 'Maintenance Calendar',
        //                     path: '/maintenance-calendar',
        //                 },
        //                 {
        //                     name: 'Tool Preventive Schedule',
        //                     path: '/tool-preventive-schedule',
        //                 },
        //                 {
        //                     name: 'Tool Calibration Schedule',
        //                     path: '/tool-calibration-schedule',
        //                 },
        //                 {
        //                     name: 'Maintenance Analysis',
        //                     path: '/maintenance-analysis',
        //                 },
        //                 {
        //                     name: 'Graphical Maintenance Analysis',
        //                     path: '/graphical-maintenance-analysis',
        //                 },
        //             ],
        //         },
        //     ],
        // },
    };
    const handleMenuClick = (menu) => {
        setActiveMenu(activeMenu === menu ? null : menu); // Toggle submenu visibility
        setActiveTab(0);
    };
    return (
        <nav className='navbar navbar-expand-lg bg-white border py-3 px-3 headercontainer'>
            <div className='container-fluid'>
                {/* Left Side: Hamburger & Home Button */}
                <div className='d-flex align-items-center'>
                    <button className='btn' onClick={toggleSidebar}>
                        <i data-feather='align-left'></i>
                    </button>
                    {!isMobile && (
                        <a
                            href='/'
                            className='text-black ms-2 text-decoration-none'
                        >
                            <div className='d-flex align-items-center justify-content-center rounded-circle bg-primary text-white icon-wrapper'>
                                <i
                                    data-feather='home'
                                    className='custom-icon'
                                ></i>
                            </div>
                        </a>
                    )}
                    {isMobile ? (
                        <>
                            <button
                                className='btn'
                                onClick={toggleAdminSidebar}
                            >
                                <i data-feather='align-left'></i>
                            </button>
                            {show && (
                                <div
                                    className='overlay'
                                    onClick={toggleAdminSidebar}
                                ></div>
                            )}
                            <div
                                className={`admin-sidebar ${show ? 'open' : 'closed'
                                    }`}
                            >
                                <div className='d-flex align-items-center'>
                                    <button
                                        className='d-flex align-items-center text-decoration-none fw-semibold text-dark border-0 bg-transparent'
                                        onClick={toggleAdminSidebar}
                                    >
                                        <i
                                            data-feather='arrow-left'
                                            className='me-2'
                                        ></i>
                                        Back
                                    </button>
                                </div>
                                <div className='adminmenu-container'>
                                    <ul className='adminmenu-list'>
                                        {Object.keys(menus).map((menu) => (
                                            <li
                                                key={menu}
                                                className={`adminmenu-item d-flex align-items-center justify-content-between ${activeMenu === menu
                                                    ? 'adminmenu-item-active'
                                                    : ''
                                                    } fw-bold text-primary-dark fs-6 text-muted cursor-pointer`}
                                                onClick={() =>
                                                    handleMenuClick(menu)
                                                }
                                            >
                                                <div className='d-flex align-items-center'>
                                                    <i
                                                        data-feather={
                                                            menus[menu].icon
                                                        }
                                                        className='me-2 custom-icon'
                                                    ></i>
                                                    <span>{menu}</span>
                                                </div>
                                                {/* Right container with arrow icon */}
                                                <div>
                                                    <FontAwesomeIcon
                                                        icon={faChevronRight}
                                                    />
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div
                                    className={`adminsubmenu-container ${activeMenu
                                        ? 'justify-start'
                                        : 'justify-center'
                                        }`}
                                >
                                    {activeMenu ? (
                                        menus[activeMenu]?.type === 'tabs' ? (
                                            <div
                                                style={{
                                                    width: '100%',
                                                }}
                                            >
                                                {/* Tab header row */}
                                                <div className='admintab-header d-flex mb-3'>
                                                    {menus[activeMenu].tabs.map(
                                                        (tab, index) => (
                                                            <div
                                                                key={tab.label}
                                                                className={`admintab-item ${index ===
                                                                    activeTab
                                                                    ? 'active'
                                                                    : ''
                                                                    }`}
                                                                onClick={() =>
                                                                    setActiveTab(
                                                                        index
                                                                    )
                                                                }
                                                            >
                                                                <i
                                                                    data-feather={
                                                                        tab.icon
                                                                    }
                                                                    className='me-2 custom-icon'
                                                                ></i>
                                                                {tab.label}
                                                            </div>
                                                        )
                                                    )}
                                                </div>

                                                {/* Items for the active tab */}
                                                <div className='adminsubmenu-wrapper'>
                                                    {menus[activeMenu].tabs[
                                                        activeTab
                                                    ].items.map((subItem) => (
                                                        <Link
                                                            to={subItem.path}
                                                            key={subItem.name}
                                                            className='no-link-style adminsubmenu-item'
                                                        >
                                                            <span className='fw-semibold text-primary-dark small'>
                                                                <span className='adminsubmenu-dot'>
                                                                    &#9679;
                                                                </span>
                                                                {subItem.name}
                                                            </span>
                                                            <span className='me-2'>
                                                                <FontAwesomeIcon
                                                                    icon={
                                                                        faArrowRight
                                                                    }
                                                                    className='me-2 custom-icon'
                                                                />
                                                            </span>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        ) : (
                                            /**
                                             *  Normal (non-tab) submenu rendering
                                             */
                                            <div className='adminsubmenu-wrapper'>
                                                {menus[activeMenu]?.items?.map(
                                                    (submenu) => {
                                                        const { name, path } =
                                                            submenu;
                                                        return (
                                                            <Link
                                                                to={path}
                                                                key={name}
                                                                className='no-link-style adminsubmenu-item'
                                                            >
                                                                <span className='fw-semibold text-primary-dark small'>
                                                                    <span className='adminsubmenu-dot'>
                                                                        &#9679;
                                                                    </span>
                                                                    {name}
                                                                </span>
                                                                <span className='me-2'>
                                                                    <FontAwesomeIcon
                                                                        icon={
                                                                            faArrowRight
                                                                        }
                                                                        className='me-2 custom-icon'
                                                                    />
                                                                </span>
                                                            </Link>
                                                        );
                                                    }
                                                )}
                                            </div>
                                        )
                                    ) : (
                                        <></>
                                    )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <div
                            className='position-relative ms-3'
                            onMouseEnter={() => setShowDropdown(true)}
                            onMouseLeave={() => setShowDropdown(false)}
                        >
                            <button className='btn btn-light-brand border'>
                                Admin & Insights
                            </button>
                            {showDropdown && (
                                <div className='dropdown-spacer'></div>
                            )}
                            {showDropdown && (
                                <div
                                    className={`dropdown-menu-custom ${showDropdown ? 'show' : 'hide'
                                        }`}
                                >
                                    <>
                                        <div className='menu-container'>
                                            <ul className='menu-list'>
                                                {Object.keys(menus).map((menu) => (
                                                    <li
                                                        key={menu}
                                                        className={`menu-item d-flex align-items-center justify-content-between ${activeMenu === menu
                                                            ? 'menu-item-active'
                                                            : ''
                                                            } fw-bold text-primary-dark fs-6 text-muted cursor-pointer`}
                                                        onClick={() =>
                                                            handleMenuClick(menu)
                                                        }
                                                    >
                                                        <div className='d-flex align-items-center'>
                                                            <i
                                                                data-feather={
                                                                    menus[menu].icon
                                                                }
                                                                className='me-2 custom-icon'
                                                            ></i>
                                                            <span>{menu}</span>
                                                        </div>
                                                        {/* Right container with arrow icon */}
                                                        <div>
                                                            <FontAwesomeIcon
                                                                icon={
                                                                    faChevronRight
                                                                }
                                                            />
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div
                                            className={`submenu-container ${activeMenu
                                                ? 'justify-start'
                                                : 'justify-center'
                                                }`}
                                        >
                                            {activeMenu ? (
                                                menus[activeMenu]?.type ===
                                                    'tabs' ? (
                                                    <div
                                                        style={{
                                                            width: '100%',
                                                        }}
                                                    >
                                                        {/* Tab header row */}
                                                        <div className='tab-header d-flex mb-3'>
                                                            {menus[
                                                                activeMenu
                                                            ].tabs.map(
                                                                (tab, index) => (
                                                                    <div
                                                                        key={
                                                                            tab.label
                                                                        }
                                                                        className={`tab-item ${index ===
                                                                            activeTab
                                                                            ? 'active'
                                                                            : ''
                                                                            }`}
                                                                        onClick={() =>
                                                                            setActiveTab(
                                                                                index
                                                                            )
                                                                        }
                                                                    >
                                                                        <i
                                                                            data-feather={
                                                                                tab.icon
                                                                            }
                                                                            className='me-2 custom-icon'
                                                                        ></i>
                                                                        {tab.label}
                                                                    </div>
                                                                )
                                                            )}
                                                        </div>

                                                        {/* Items for the active tab */}
                                                        <div className='submenu-wrapper'>
                                                            {menus[activeMenu].tabs[
                                                                activeTab
                                                            ].items.map(
                                                                (subItem) => (
                                                                    <Link
                                                                        to={
                                                                            subItem.path
                                                                        }
                                                                        key={
                                                                            subItem.name
                                                                        }
                                                                        className='no-link-style submenu-item'
                                                                    >
                                                                        <span className='fw-semibold text-primary-dark small'>
                                                                            <span className='submenu-dot'>
                                                                                &#9679;
                                                                            </span>
                                                                            {
                                                                                subItem.name
                                                                            }
                                                                        </span>
                                                                        <span className='me-2'>
                                                                            <FontAwesomeIcon
                                                                                icon={
                                                                                    faArrowRight
                                                                                }
                                                                                className='me-2 custom-icon'
                                                                            />
                                                                        </span>
                                                                    </Link>
                                                                )
                                                            )}
                                                        </div>
                                                    </div>
                                                ) : (
                                                    /**
                                                     *  Normal (non-tab) submenu rendering
                                                     */
                                                    <div className='submenu-wrapper'>
                                                        {menus[
                                                            activeMenu
                                                        ]?.items?.map((submenu) => {
                                                            const { name, path } =
                                                                submenu;
                                                            return (
                                                                <Link
                                                                    to={path}
                                                                    key={name}
                                                                    className='no-link-style submenu-item'
                                                                >
                                                                    <span className='fw-semibold text-primary-dark small'>
                                                                        <span className='submenu-dot'>
                                                                            &#9679;
                                                                        </span>
                                                                        {name}
                                                                    </span>
                                                                    <span className='me-2'>
                                                                        <FontAwesomeIcon
                                                                            icon={
                                                                                faArrowRight
                                                                            }
                                                                            className='me-2 custom-icon'
                                                                        />
                                                                    </span>
                                                                </Link>
                                                            );
                                                        })}
                                                    </div>
                                                )
                                            ) : (
                                                <p style={{ color: '#888' }}>
                                                    Select a menu to see options
                                                </p>
                                            )}
                                        </div>
                                    </>
                                </div>
                            )}
                        </div>
                    )}
                </div>
                <div className='d-flex align-items-center cursor-pointer'>
                    {/* Client Logo */}
                    {/* <img
                        src={clientLogo}
                        alt='Client Logo'
                        className='client-logo me-2'
                    /> */}

                    {/* Profile Picture */}
                    <div className='rounded-circle profile-wrapper'>
                        <img
                            src={profilePic}
                            alt='Profile'
                            className='profile-pic'
                        />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Header;
