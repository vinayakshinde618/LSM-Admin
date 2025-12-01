import { useState } from "react";

export const useCustomAlert = () => {
  const [alertState, setAlertState] = useState({
    isOpen: false,
    title: "",
    message: "",
    icon: null,
    confirmText: "",
    cancelText: "",
    denyText: "", // Add for third button
    showDenyButton: false, // Add to control third button visibility
    resolve: null,
    actions: [],//add for action buttons
  });

  const showAlert = ({
    title = "",
    message = "",
    icon = null,
    confirmText = "OK",
    denyText = "No", // Default for third button
    showDenyButton = false, // Control whether to show third button
    cancelText = "Cancel",
    actions = [],//add for action buttons
  }) => {
    return new Promise((resolve) => {
      setAlertState({
        isOpen: true,
        title,
        message,
        icon,
        confirmText,
        cancelText,
        denyText,
        showDenyButton,
        resolve,
        actions,//add for action buttons
      });
    });
  };

  const closeAlert = () => {
    setAlertState((prev) => ({
      ...prev,
      isOpen: false,
      resolve: null,
      actions: [],//add for action buttons
    }));
  };

  return {
    alertState,
    showAlert,
    closeAlert,
  };
};
