import React, { useEffect, useState } from "react";
import "./CustomModal.css";
import {
  HelpCircle,
  CheckCircle,
  AlertCircle,
  Info,
  XCircle,
} from "react-feather";

const getIconComponent = (iconName) => {
  const iconStyle = {
    width: "5em",
    height: "5em",
    margin: "1.25rem auto 1.875rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  switch (iconName) {
    case "success":
      return (
        <div style={{ ...iconStyle, color: "#4CAF50" }}>
          <CheckCircle size={80} />
        </div>
      );
    case "error":
      return (
        <div style={{ ...iconStyle, color: "#f44336" }}>
          <XCircle size={80} />
        </div>
      );
    case "warning":
      return (
        <div style={{ ...iconStyle, color: "#FFA726" }}>
          <AlertCircle size={80} />
        </div>
      );
    case "info":
      return (
        <div style={{ ...iconStyle, color: "#2196F3" }}>
          <Info size={80} />
        </div>
      );
    case "question":
      return (
        <div style={{ ...iconStyle, color: "#90A4AE" }}>
          <HelpCircle size={80} />
        </div>
      );
    default:
      return null;
  }
};

const CustomModal = ({
  isOpen,
  onClose,
  title,
  message,
  confirmText = "",
  cancelText = "",
  denyText = "", // Add denyText prop
  showDenyButton = false, // Add showDenyButton prop
  onConfirm,
  footerContent,
  icon,
  width = "32em",
  resolve,
  actions = [], //add for action buttons
}) => {
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    if (!confirmText && !cancelText) {
      const timer = setTimeout(() => {
        handleClose();
      }, 1100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, confirmText, cancelText]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      resolve({
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
        dismiss: isClosing ? "close" : "auto",
      });
      onClose?.();
      setIsClosing(false);
    }, 150);
  };

  const handleConfirm = () => {
    setIsClosing(true);
    setTimeout(() => {
      resolve({
        isConfirmed: true,
        isDenied: false,
        isDismissed: false,
      });
      onConfirm?.();
      onClose?.();
      setIsClosing(false);
    }, 150);
  };
const handleDeny = () => {
    setIsClosing(true);
    setTimeout(() => {
      resolve({
        isConfirmed: false,
        isDenied: true,
        isDismissed: false,
      });
      onClose?.();
      setIsClosing(false);
    }, 150);
  };
  const handleCancel = () => {
    setIsClosing(true);
    setTimeout(() => {
      resolve({
        isConfirmed: false,
        isDenied: false,
        isDismissed: true,
        dismiss: "cancel",
      });
      onClose?.();
      setIsClosing(false);
    }, 150);
  };
 // New function to handle action button clicks (job card card click)
  const handleActionClick = async (action) => {
    try {
      // Don't close the modal immediately, wait for the action to complete
      if (action.onClick) {
        await action.onClick();
      }
      
      // Only close the modal after the action is complete
      setIsClosing(true);
      setTimeout(() => {
        resolve({
          isConfirmed: false,
          isDenied: false,
          isDismissed: false,
          customAction: action.label,
        });
        onClose?.();
        setIsClosing(false);
      }, 150);
    } catch (error) {
      console.error("Action failed:", error);
      // Even if there's an error, we might want to close the modal
      setIsClosing(true);
      setTimeout(() => {
        onClose?.();
        setIsClosing(false);
      }, 150);
    }
  };
  if (!isOpen) return null;

  return (
    <div className="custom-modal-overlay" onClick={handleClose}>
      <div
        className={`custom-modal-content ${isClosing ? "hide" : ""}`}
        style={{ width }}
        onClick={(e) => e.stopPropagation()}>
        {icon && getIconComponent(icon)}

        {title && (
          <h2
            style={{
              fontSize: "1.5em",
              margin: "0 0 0.4em",
              color: "#595959",
              fontWeight: 600,
            }}>
            {title}
          </h2>
        )}

        <div
          style={{
            padding: "0 1rem",
            margin: "0 0 1.25rem",
            fontSize: "1.125em",
            color: "#545454",
            lineHeight: 1.5,
          }}>
          {message}
        </div>

        {footerContent && (
          <div
            style={{
              margin: "1rem auto 0",
              padding: "0.75rem 1rem",
              borderRadius: "0.25rem",
              background: "#f8f9fa",
              color: "#545454",
              fontSize: "0.875em",
            }}>
            {footerContent}
          </div>
        )}

        {/* {(confirmText || cancelText) && (
          <div
            style={{
              margin: "1.25rem auto 0",
              display: "flex",
              justifyContent: "center",
              gap: "0.75rem",
            }}>
            {cancelText && (
              <button
                onClick={handleCancel}
                style={{
                  backgroundColor: "#6c757d",
                  color: "white",
                  border: "none",
                  borderRadius: "0.25rem",
                  padding: "0.625rem 1.5rem",
                  fontSize: "1em",
                  cursor: "pointer",
                  transition: "background-color 0.15s",
                }}>
                {cancelText}
              </button>
            )}
            {confirmText && (
              <button
                onClick={handleConfirm}
                style={{
                  backgroundColor:
                    icon == "error"
                      ? "#f44336"
                      : icon == "info"
                      ? "#2196F3"
                      : icon == "warning"
                      ? "#FFA726"
                      : "#3085d6",
                  color: "white",
                  border: "none",
                  borderRadius: "0.25rem",
                  padding: "0.625rem 1.5rem",
                  fontSize: "1em",
                  cursor: "pointer",
                  transition: "background-color 0.15s",
                }}>
                {confirmText}
              </button>
            )}
          </div>
        )} */}
        {actions && actions.length > 0 ? ( //addFF for action buttons
          <div
            style={{
              margin: "1.25rem auto 0",
              display: "flex",
              justifyContent: "center",
              gap: "0.75rem",
            }}>
            {actions.map((action, index) => (
              <button
                key={index}
                // onClick={async () => {
                //   setIsClosing(true);
                //   try {
                //     const result = await action.onClick(); // If action is async, wait for it to finish
                //     resolve({
                //       isConfirmed: false,
                //       isDenied: false,
                //       isDismissed: false,
                //       customAction: action.label,
                //       result,
                //     });
                //   } catch (error) {
                //     console.error("Action failed:", error);
                //   } finally {
                //     setTimeout(() => {
                //       onClose?.();
                //       setIsClosing(false);
                //     }, 150);
                //   }
                // }}
                onClick={() => handleActionClick(action)}
                style={{
                  backgroundColor:
                    action.variant === "danger"
                      ? "#f44336"
                      : action.variant === "secondary"
                      ? "#6c757d"
                      : "#3085d6",
                  color: "white",
                  border: "none",
                  borderRadius: "0.25rem",
                  padding: "0.625rem 1.5rem",
                  fontSize: "1em",
                  cursor: "pointer",
                  transition: "background-color 0.15s",
                }}>
                {action.label}
              </button>
            ))}
          </div>
        ) : (
          (confirmText || cancelText || (showDenyButton && denyText)) && (
            <div
              style={{
                margin: "1.25rem auto 0",
                display: "flex",
                justifyContent: "center",
                gap: "0.75rem",
              }}>
              {cancelText && (
                <button
                  onClick={handleCancel}
                  style={{
                    backgroundColor: "#6c757d",
                    color: "white",
                    border: "none",
                    borderRadius: "0.25rem",
                    padding: "0.625rem 1.5rem",
                    fontSize: "1em",
                    cursor: "pointer",
                  }}>
                  {cancelText}
                </button>
              )}
                {/* Add Deny Button */}
              {showDenyButton && denyText && (
                <button
                  onClick={handleDeny}
                  style={{
                    backgroundColor: "#FFA726", // Orange color for deny button
                    color: "white",
                    border: "none",
                    borderRadius: "0.25rem",
                    padding: "0.625rem 1.5rem",
                    fontSize: "1em",
                    cursor: "pointer",
                  }}>
                  {denyText}
                </button>
              )}
              {confirmText && (
                <button
                  onClick={handleConfirm}
                  style={{
                    backgroundColor: "#3085d6",
                    color: "white",
                    border: "none",
                    borderRadius: "0.25rem",
                    padding: "0.625rem 1.5rem",
                    fontSize: "1em",
                    cursor: "pointer",
                  }}>
                  {confirmText}
                </button>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default CustomModal;
