import { useEffect, useState } from "react";
import feather from "feather-icons";
import profilePic from "../../../assets/profile.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faArrowRight,
    faChevronDown,
    faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getRecords } from "../../../services/api.service";

const Header = ({ toggleSidebar, isMobile }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [show, setShow] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [isMounted, setIsMounted] = useState(false);
    const [activeMenu, setActiveMenu] = useState("Administrator");
    const [activeTab, setActiveTab] = useState(0);
    const [menus, setMenus] = useState({});
    const [loading, setLoading] = useState(true);
    const [showOrganizationModal, setShowOrganizationModal] = useState(false);
    const [branches, setBranches] = useState([]);
    const [selectedBranch, setSelectedBranch] = useState(
        Number(localStorage.getItem("branchId")) || ""
    );


    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Auto-logout after 1 day of inactivity
    useEffect(() => {
        const ONE_DAY_MS = 24 * 60 * 60 * 1000;
        const checkExpiry = () => {
            const loginTime = localStorage.getItem("loginTime");
            if (!loginTime || Date.now() - Number(loginTime) > ONE_DAY_MS) {
                localStorage.clear();
                window.location.replace("/login");
            }
        };
        checkExpiry();
        const interval = setInterval(checkExpiry, 60 * 1000); // check every minute
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        feather.replace(); // Initialize Feather icons
    }, [showDropdown, activeMenu]);

    useEffect(() => {
        fetchBranches();
    }, []);

    const authUser = localStorage.getItem("authUser");
    const userData = authUser ? JSON.parse(authUser) : null;
    const roleId = userData?.user?.role_id;
    const firstName = userData?.user?.name || "";
    const email = userData?.user?.email_id || "";

    const fetchBranches = async () => {
        try {
            const schema = localStorage.getItem("schema");

            const payload = {
                modelName: "branch_masters",
                schema,
                whereCondition: {
                    is_active: true
                },
                orderBy: {
                    field: "branch_name",
                    order: "ASC"
                }
            };

            const res = await getRecords(payload, "/getRecords");
            const branchList = res?.data || [];
            setBranches(branchList);

            // ✅ AUTO SELECT 0th BRANCH
            if (!selectedBranch && branchList.length > 0) {
                const defaultBranchId = branchList[0].id;

                localStorage.setItem("branchId", defaultBranchId);
                setSelectedBranch(defaultBranchId);

                window.location.reload();
            }
        } catch (error) {
            console.error("Failed to fetch branches", error);
        }
    };

    const fetchMenuData = async () => {
        try {
            const schema = localStorage.getItem("schema");
            const payload = {
                modelName: "menu_masters",
                schema: schema,
                roleId: roleId,
                modifyResponse: "addMenuAccessInfo",
                whereCondition: {
                    menu_name: {
                        in: ["Admin & Insights"],
                    },
                    is_active: true
                },
                include: [
                    {
                        model: "menu_masters",
                        as: "childMenus",

                        where: {
                            is_active: true
                        },
                        include: [
                            {
                                model: "menu_masters",
                                as: "childMenus",

                                where: {
                                    is_active: true
                                }
                            },
                        ],
                    },
                ],
                orderBy: {
                    field: "id",
                    order: "ASC",
                },
            };

            const response = await getRecords(payload, "/getRecords");
            const transformedMenus = transformMenuData(response.data);
            setMenus(transformedMenus);

            // Set the first menu as active by default if available
            const firstMenuKey = Object.keys(transformedMenus)[0];
            if (firstMenuKey) {
                setActiveMenu(firstMenuKey);
            }
        } catch (error) {
            console.error("Error fetching menu data:", error);
            setMenus({});
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchMenuData();
    }, [])
    // Listen for navigation state change to refetch
    useEffect(() => {
        if (location.state?.refreshMenu) {
            fetchMenuData();
            navigate(location.pathname, { replace: true });
        }
    }, [location.state]);

    const transformMenuData = (apiData) => {
        const transformedMenus = {};
        if (!apiData || !apiData.length) return transformedMenus;
        const adminInsightsMenu = apiData.find(menu => menu.menu_name === "Admin & Insights");

        if (!adminInsightsMenu || !adminInsightsMenu.childMenus) return transformedMenus;
        const sortedChildMenus = [...adminInsightsMenu.childMenus].sort((a, b) => a.sequence - b.sequence);
        sortedChildMenus.forEach(menu => {
            if (menu.hasAccess) {
                // Sort submenus by sequence
                const sortedSubMenus = menu.childMenus
                    .filter(subMenu => subMenu.hasAccess)
                    .sort((a, b) => a.sequence - b.sequence)
                    .map(subMenu => ({
                        name: subMenu.menu_name,
                        path: subMenu.menu_url
                    }));

                transformedMenus[menu.menu_name] = {
                    icon: menu.menu_icon || 'circle', // default icon if none provided
                    items: sortedSubMenus
                };
            }
        });

        return transformedMenus;
    };
    const handleLogout = async (e) => {
        e.preventDefault();
        localStorage.clear();
        window.location.replace("/login");
    };

    const toggleAdminSidebar = () => setShow(!show);

    const handleMenuClick = (menu) => {
        setActiveMenu(menu);
        setActiveTab(0);
    };

    const handleBranchChange = (e) => {
        const branchId = Number(e.target.value);

        localStorage.setItem("branchId", branchId);
        setSelectedBranch(branchId);

        window.location.reload();
    };


    return (
        <nav className="navbar navbar-expand-lg bg-white border py-3 px-3 headercontainer">
            <div className="container-fluid">
                {/* Left Side: Hamburger & Home Button */}
                <div className="d-flex align-items-center">
                    <button className="btn" onClick={toggleSidebar}>
                        <i data-feather="align-left"></i>
                    </button>
                    {!isMobile && (
                        <a href="/" className="text-black ms-2 text-decoration-none">
                            <div className="d-flex align-items-center justify-content-center rounded-circle bg-primary text-white icon-wrapper">
                                <i data-feather="home" className="custom-icon"></i>
                            </div>
                        </a>
                    )}
                    {isMobile ? (
                        <>
                            <button className="btn" onClick={toggleAdminSidebar}>
                                <i data-feather="align-left"></i>
                            </button>
                            {show && (
                                <div className="overlay" onClick={toggleAdminSidebar}></div>
                            )}
                            <div className={`admin-sidebar ${show ? "open" : "closed"}`}>
                                <div className="d-flex align-items-center">
                                    <button
                                        className="d-flex align-items-center text-decoration-none fw-semibold text-dark border-0 bg-transparent"
                                        onClick={toggleAdminSidebar}>
                                        <i data-feather="arrow-left" className="me-2"></i>
                                        Back
                                    </button>
                                </div>
                                <div className="adminmenu-container">
                                    <ul className="adminmenu-list">
                                        {Object.keys(menus).map((menu) => (
                                            <li
                                                key={menu}
                                                className={`adminmenu-item d-flex align-items-center justify-content-between ${activeMenu === menu ? "adminmenu-item-active" : ""
                                                    } fw-bold text-primary-dark fs-6 text-muted cursor-pointer`}
                                                onClick={() => handleMenuClick(menu)}>
                                                <div className="d-flex align-items-center">
                                                    <i
                                                        data-feather={menus[menu].icon}
                                                        className="me-2 custom-icon"></i>
                                                    <span>{menu}</span>
                                                </div>
                                                {/* Right container with arrow icon */}
                                                <div>
                                                    <FontAwesomeIcon icon={faChevronRight} />
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div
                                    className={`adminsubmenu-container ${activeMenu ? "justify-start" : "justify-center"
                                        }`}>
                                    {activeMenu ? (
                                        menus[activeMenu]?.type === "tabs" ? (
                                            <div
                                                style={{
                                                    width: "100%",
                                                }}>
                                                {/* Tab header row */}
                                                <div className="admintab-header d-flex mb-3">
                                                    {menus[activeMenu].tabs.map((tab, index) => (
                                                        <div
                                                            key={tab.label}
                                                            className={`admintab-item ${index === activeTab ? "active" : ""
                                                                }`}
                                                            onClick={() => setActiveTab(index)}>
                                                            <i
                                                                data-feather={tab.icon}
                                                                className="me-2 custom-icon"></i>
                                                            {tab.label}
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Items for the active tab */}
                                                <div className="adminsubmenu-wrapper">
                                                    {menus[activeMenu].tabs[activeTab].items.map(
                                                        (subItem) => (
                                                            <Link
                                                                to={subItem.path}
                                                                key={subItem.name}
                                                                className="no-link-style adminsubmenu-item">
                                                                <span className="fw-semibold text-primary-dark small">
                                                                    <span className="adminsubmenu-dot">
                                                                        &#9679;
                                                                    </span>
                                                                    {subItem.name}
                                                                </span>
                                                                <span className="me-2">
                                                                    <FontAwesomeIcon
                                                                        icon={faArrowRight}
                                                                        className="me-2 custom-icon"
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
                                            <div className="adminsubmenu-wrapper">
                                                {menus[activeMenu]?.items?.map((submenu) => {
                                                    const { name, path } = submenu;
                                                    return (
                                                        <Link
                                                            to={path}
                                                            key={name}
                                                            className="no-link-style adminsubmenu-item">
                                                            <span className="fw-semibold text-primary-dark small">
                                                                <span className="adminsubmenu-dot">
                                                                    &#9679;
                                                                </span>
                                                                {name}
                                                            </span>
                                                            <span className="me-2">
                                                                <FontAwesomeIcon
                                                                    icon={faArrowRight}
                                                                    className="me-2 custom-icon"
                                                                />
                                                            </span>
                                                        </Link>
                                                    );
                                                })}
                                            </div>
                                        )
                                    ) : (
                                        <></>
                                    )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div
                                className="position-relative ms-3"
                                onMouseEnter={() => setShowDropdown(true)}
                                onMouseLeave={() => setShowDropdown(false)}>
                                <button className="btn btn-light-brand border">
                                    Admin & Insights
                                </button>
                                {showDropdown && <div className="dropdown-spacer"></div>}
                                {showDropdown && (
                                    <div
                                        className={`dropdown-menu-custom ${showDropdown ? "show" : "hide"
                                            }`}>
                                        <>
                                            <div className="menu-container">
                                                <ul className="menu-list">
                                                    {Object.keys(menus).map((menu) => (
                                                        <li
                                                            key={menu}
                                                            className={`menu-item d-flex align-items-center justify-content-between ${activeMenu === menu ? "menu-item-active" : ""
                                                                } fw-bold text-primary-dark fs-6 text-muted cursor-pointer`}
                                                            onClick={() => handleMenuClick(menu)}>
                                                            <div className="d-flex align-items-center">
                                                                <i
                                                                    data-feather={menus[menu].icon}
                                                                    className="me-2 custom-icon"></i>
                                                                <span>{menu}</span>
                                                            </div>
                                                            {/* Right container with arrow icon */}
                                                            <div>
                                                                <FontAwesomeIcon icon={faChevronRight} />
                                                            </div>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div
                                                className={`submenu-container ${activeMenu ? "justify-start" : "justify-center"
                                                    }`}>
                                                {activeMenu ? (
                                                    menus[activeMenu]?.type === "tabs" ? (
                                                        <div
                                                            style={{
                                                                width: "100%",
                                                            }}>
                                                            {/* Tab header row */}
                                                            <div className="tab-header d-flex mb-3">
                                                                {menus[activeMenu].tabs.map((tab, index) => (
                                                                    <div
                                                                        key={tab.label}
                                                                        className={`tab-item ${index === activeTab ? "active" : ""
                                                                            }`}
                                                                        onClick={() => setActiveTab(index)}>
                                                                        <i
                                                                            data-feather={tab.icon}
                                                                            className="me-2 custom-icon"></i>
                                                                        {tab.label}
                                                                    </div>
                                                                ))}
                                                            </div>

                                                            {/* Items for the active tab */}
                                                            <div className="submenu-wrapper">
                                                                {menus[activeMenu].tabs[activeTab].items.map(
                                                                    (subItem) => (
                                                                        <Link
                                                                            to={subItem.path}
                                                                            key={subItem.name}
                                                                            className="no-link-style submenu-item">
                                                                            <span className="fw-semibold text-primary-dark small">
                                                                                <span className="submenu-dot">
                                                                                    &#9679;
                                                                                </span>
                                                                                {subItem.name}
                                                                            </span>
                                                                            <span className="me-2">
                                                                                <FontAwesomeIcon
                                                                                    icon={faArrowRight}
                                                                                    className="me-2 custom-icon"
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
                                                        <div className="submenu-wrapper">
                                                            {menus[activeMenu]?.items?.map((submenu) => {
                                                                const { name, path } = submenu;
                                                                return (
                                                                    <Link
                                                                        to={path}
                                                                        key={name}
                                                                        className="no-link-style submenu-item"
                                                                        onClick={() => setShowDropdown(false)}>
                                                                        <span className="fw-semibold text-primary-dark small">
                                                                            <span className="submenu-dot">&#9679;</span>
                                                                            {name}
                                                                        </span>
                                                                        <span className="me-2">
                                                                            <FontAwesomeIcon
                                                                                icon={faArrowRight}
                                                                                className="me-2 custom-icon"
                                                                            />
                                                                        </span>
                                                                    </Link>
                                                                );
                                                            })}
                                                        </div>
                                                    )
                                                ) : (
                                                    // <p style={{ color: '#888' }}>
                                                    //     Select a menu to see options
                                                    // </p>
                                                    <></>
                                                )}
                                            </div>
                                        </>
                                    </div>
                                )}
                            </div>

                            <div className="ms-3">
                                <select
                                    className="form-select form-select-sm"
                                    style={{ minWidth: "180px" }}
                                    value={selectedBranch}
                                    onChange={handleBranchChange}
                                >
                                    <option value="">Select Branch</option>

                                    {branches.map(branch => (
                                        <option key={branch.id} value={branch.id}>
                                            {branch.branch_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                        </>
                    )}
                </div>

                <div className="dropdown d-flex align-items-center cursor-pointer">
                    {/* Profile Picture & Username */}
                    <div
                        className="d-flex align-items-center"
                        data-bs-toggle="dropdown"
                        aria-expanded="false">
                        <div className="rounded-circle profile-wrapper">
                            <img src={profilePic} alt="Profile" className="profile-pic" />
                        </div>
                        <span className="d-none d-xl-inline-block ms-1 text-transform">
                            {firstName}
                        </span>
                        <FontAwesomeIcon
                            icon={faChevronDown}
                            className="ms-2"
                            style={{ width: "12px", height: "12px" }}
                        />
                    </div>

                    {/* Dropdown Menu */}
                    <ul
                        className="dropdown-menu dropdown-menu-end"
                        style={{
                            minWidth: "260px",
                            borderRadius: "10px",
                            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                        }}>

                        {/* Logout Option */}
                        <li>
                            <a
                                className="dropdown-item text-danger"
                                href="/logout"
                                onClick={handleLogout}>
                                <i className="ri-shut-down-line align-middle me-1 text-danger"></i>{" "}
                                Logout
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
            {showOrganizationModal && <div className="modal-backdrop fade show"></div>}
        </nav>

    );
};

export default Header;
