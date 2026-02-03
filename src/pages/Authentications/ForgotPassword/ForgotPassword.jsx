import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import authimage from '../../../assets/auth-cover-login-bg.jpg';
// import logo from "../../../../public/assets/LogicAbsolute-Inverse-48x48.png";
import { saveRecords } from "../../../services/api.service";
import CustomModal from "../../../components/common/CustomModal/CustomModal";
import { useCustomAlert } from "../../../components/common/CustomModal/useCustomAlert";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const [schema, setSchema] = useState(""); 
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const handleSendOTP = async (e) => {
    e.preventDefault();
    setEmailError(""); // Reset error before validating

    if (!email) {
      setEmailError("Email is required.");
      return;
    }
    setLoading(true);
    const payload = {
      email: email,
      modelName: "user_masters",
    };

    try {
      const response = await saveRecords(payload, "/auth/forget_password");
      if (response?.code === 1) {
        setLoading(false);
        setOtpSent(true);
        setSchema(response?.data?.schema || "");
          localStorage.setItem("schema", response?.data?.schema);
      } else {
        setLoading(false);
        await showAlert({
          title: "Error",
          message: response?.message || "Failed to send OTP.",
          icon: "error",
          confirmText: "OK",
          cancelText: "",
        });
      }
    } catch (error) {
      console.error("OTP Send Error:", error);
      setLoading(false);
      await showAlert({
        title: "Error",
        message: "An error occurred while sending OTP.",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    console.log("Schema",schema);
    if (!otp) {
      await showAlert({
        title: "Error",
        message: "Please enter the OTP.",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
      return;
    }

    if (!newPassword || !confirmPassword) {
      await showAlert({
        title: "Error",
        message: "Please fill in both password fields.",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      await showAlert({
        title: "Error",
        message: "Passwords do not match!",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
      return;
    }

    const payload = {
      schema: schema,
      email: email,
      otp: otp,
      newPassword: newPassword,
      confirmPassword: confirmPassword,
    };
    try {
      const response = await saveRecords(payload, "/auth/reset_password");
      if (response?.code == 1) {
        await showAlert({
          title: "Success",
          message: "Password updated successfully!",
          icon: "success",
          confirmText: "",
          cancelText: "",
        });
        navigate("/login");
      } else {
        await showAlert({
          title: "Error",
          message: response?.message || "Failed to reset password",
          icon: "error",
          confirmText: "OK",
          cancelText: "",
        });
      }
    } catch (error) {
      console.error("Password Reset Error:", error);
      await showAlert({
        title: "Error",
        message: "An error occurred while updating the password.",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center password-container">
      <CustomModal
        isOpen={alertState.isOpen}
        onClose={closeAlert}
        title={alertState.title}
        message={alertState.message}
        icon={alertState.icon}
        confirmText={alertState.confirmText}
        cancelText={alertState.cancelText}
        resolve={alertState.resolve}
      />
      <div className="row w-100">
        <div className="col-md-8 col-md-7 d-none d-lg-flex align-items-center justify-content-center image-container">
          <img src={authimage} alt="bg-image" className="img-fluid" />
        </div>
        <div className="col-md-12 col-lg-4 d-flex justify-content-center align-item-center flex-column p-0 p-lg-4 form-container">
          <div className="d-flex justify-content-start mb-5">
            {/* <img src={logo} alt="Logo" width={50} height={50} /> */}
          </div>
          <h4 className="fs-20 fw-bolder mb-4 page-title">
            Forgot Password
          </h4>

          <form>
            <div className="mb-3">
              <label className="form-label">Email Address:</label>
              <input
                type="email"
                className={`form-control ${emailError ? "is-invalid" : ""}`}
                placeholder="Enter your e-mail"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                disabled={otpSent}
              />
              {emailError && <div className="invalid-feedback">{emailError}</div>}
            </div>
            
            {!otpSent ? (
              <button
                className="btn w-30 mx-auto d-block handle-btn btn-primary"
                onClick={handleSendOTP}
              >
                {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Sending...
                </>
              ) : (
                " SEND OTP"
              )}
              </button>
            ) : (
              <>
                <div className="mb-3">
                  <label className="form-label">Enter OTP:</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">New Password:</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="New Password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Confirm Password:</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Retype Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <button
                   className="btn btn-primary btn-sm d-block mx-auto handle-btn"
                   style={{ whiteSpace: "nowrap", width: "auto" }}
                   onClick={handleResetPassword}
                >
                  RESET PASSWORD
                </button>
              </>
            )}
          </form>
          <div className="mt-3">
            <span className="d-flex justify-content-center align-items-center">
              <button
                onClick={() => navigate("/login")}
                className="fw-bold text-decoration-none d-flex justify-content-center align-items-center back-to-login-btn"
              >
                Back to Login
              </button>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;