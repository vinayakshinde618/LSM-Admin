import { useEffect, forwardRef, useImperativeHandle, useState } from "react";

export const CustomDrawer = forwardRef(
  ({ id, title, tabs = [], activeTab, setActiveTab, onClose, children,wide = false }, ref) => {
    

    // Expose drawer open/close functions to parent
    useImperativeHandle(ref, () => ({
      openDrawer: () => {
        const el = document.getElementById(id);
        if (el) {
          const instance = bootstrap.Offcanvas.getOrCreateInstance(el);
          instance.show();
        }
      },
      closeDrawer: () => {
        const el = document.getElementById(id);
        if (el) {
          const instance = bootstrap.Offcanvas.getOrCreateInstance(el);
          instance.hide();
        }
      },
      getActiveTab: () => activeTab,
      setActiveTab: (tab) => setActiveTab(tab),
    }));

    // Cleanup for offcanvas backdrop & onClose callback
    useEffect(() => {
      const offcanvasEl = document.getElementById(id);
      const handleHidden = () => {
        const backdrop = document.querySelector(".offcanvas-backdrop");
        if (backdrop) backdrop.remove();
        if (onClose) onClose();
      };

      if (offcanvasEl) {
        offcanvasEl.addEventListener("hidden.bs.offcanvas", handleHidden);
      }

      return () => {
        if (offcanvasEl) {
          offcanvasEl.removeEventListener("hidden.bs.offcanvas", handleHidden);
        }
      };
    }, [id, onClose]);

    const drawerWidth = wide ? "780px" : "";

    return (
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id={id}
        aria-labelledby={`${id}-label`}
        style={{ zIndex: 9999, width: drawerWidth }}
      >
        <div className="offcanvas-header ">
          {/* Title */}
          {title && tabs.length === 0 && (
            <h5 className="offcanvas-title m-0 text-nowrap" id={`${id}-label`}>
              {title}
            </h5>
          )}
          <div className="w-100" style={{ borderBottom: tabs.length > 0 &&  "2px solid #eee"}}>
            {/* Tabs */}
            {tabs.length > 0 && (
              <ul
                className="nav nav-tabs p-0 "
                style={{ marginBottom: "-1px" }}
              >
                {tabs?.map((tab) => (
                  <li className="nav-item p-0" key={tab} style={{marginRight:"12px", fontFamily:"Arial, sans-serif", fontSize:"15px"}}>
                    <button
                      className={`nav-link ${activeTab === tab ? "text-primary border-primary border-bottom border-2" : "text-secondary"
                        }`}
                      style={{
                        background: "transparent",
                        border: "none",
                        borderBottom:
                          activeTab === tab ? "2px solid #007bff" : "2px solid transparent",
                        fontWeight: activeTab === tab ? "600" : "normal",
                      }}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>

        <div className="offcanvas-body" style={{ overflowY: "auto" }}>
          {children}
        </div>
      </div>
    );
  }
);