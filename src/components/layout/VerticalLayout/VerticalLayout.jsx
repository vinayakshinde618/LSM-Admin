import { useEffect, useState } from 'react';
import Footer from '../HorizontalLayout/Footer';
import Header from '../HorizontalLayout/Header';
import Sidebar from './Sidebar';

const VerticalLayout = ({ children }) => {
    const [isSidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024); // Open by default on large screens
    const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);

    useEffect(() => {
        const handleResize = () => {
            const mobileView = window.innerWidth < 1024;
            setIsMobile(mobileView);

            // On mobile, hide sidebar initially; On larger screens, keep it open
            if (mobileView) {
                setSidebarOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return (
        <div className='d-flex flex-column' style={{ minHeight: '100vh' }}>
            <div className='d-flex flex-grow-1 bg-light'>
                {(!isMobile || isSidebarOpen) && (
                    <Sidebar
                        isOpen={isSidebarOpen}
                        className={
                            isSidebarOpen
                                ? 'sidebar sidebar-open'
                                : 'sidebar sidebar-closed'
                        }
                    />
                )}
                {isMobile && isSidebarOpen && (
                    <div
                        className='overlay'
                        onClick={() => setSidebarOpen(false)}
                    ></div>
                )}

                <div className='d-flex flex-column flex-grow-1'>
                    <Header
                        toggleSidebar={() => setSidebarOpen(!isSidebarOpen)}
                        isMobile={isMobile}
                    />
                    {/* <div className='content-container'>
                        <BreadcrumbExample />
                        <main>{children}</main>
                        <Footer className='mt-auto' />
                    </div> */}
                    <div className='content-container'>
                        <div className='content-wrapper flex-grow-1 overflow-auto'>
                            <main>{children}</main>
                        </div>
                        <Footer className='mt-auto' />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerticalLayout;
