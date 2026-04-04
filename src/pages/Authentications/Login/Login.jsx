import React, { useState } from "react";
import authimage from "../../../assets/auth-cover-login-bg.jpg";
// import logo from "../../../../public/assets/LogicAbsolute-Inverse-48x48.png";
import { useNavigate } from "react-router-dom";
import { saveRecords } from "../../../services/api.service";
import { useCustomAlert } from "../../../components/common/CustomModal/useCustomAlert";
import CustomModal from "../../../components/common/CustomModal/CustomModal";
import { validate } from "../../../components/Valadations/Validate";
import { Eye, EyeOff } from "react-feather";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const fieldError = validate("Login", {
      [name]: value,
    });

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: fieldError[name] || null,
    }));

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const handleSubmit = async (e) => {
    //localStorage.setItem("schema", "public");
    e.preventDefault();
    setLoading(true);
    const newErrors = validate("Login", formData);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      return;
    }
    setErrors({});

    const payload = {
      modelName: "user_masters",
      whereCondition: {
        username: formData?.username,
        password: formData?.password,
        is_active: true,
      },
    };

    try {
      const response = await saveRecords(payload, "/auth/login");
      if (response?.code == 1) {
        localStorage.setItem("authUser", JSON.stringify(response?.data));
        localStorage.setItem("token", response?.data?.token);
        localStorage.setItem("loginTime", Date.now().toString());
        localStorage.setItem("tenantId", response?.data?.user?.tenant_id);
        localStorage.setItem("userId", response?.data?.user?.id);
        localStorage.setItem("roleId", response?.data?.user?.role_id);
        localStorage.setItem("schema", response?.data?.schema);

        await showAlert({
          title: "Success",
          message: "Login successful!",
          icon: "success",
          confirmText: "",
          cancelText: "",
        });
        navigate("/");
      } else {
        await showAlert({
          title: "Error",
          message: response?.message || "Login failed!",
          icon: "error",
          confirmText: "OK",
          cancelText: "",
        });
        // setErrors("Login failed");
      }
    } catch (error) {
      console.error("error", error);
      await showAlert({
        title: "Error",
        message: "An error occurred!",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
      // setErrors("An error occurred");
    } finally {
      setLoading(false); // Hide loader in all cases
    }
  };
  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center overflow-hidden login-container">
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
        <div className="col-md-8 col-md-7 d-none d-lg-flex align-items-center justify-content-center login-image-container">
          <img
            src={authimage}
            alt="bg-image"
            className="img-fluid login-image"
          />
        </div>
        <div className="col-md-12 col-lg-4 d-flex justify-content-center align-item-center flex-column p-0 p-lg-5 login-form-container">
          <div className="d-flex justify-content-start mb-5">
            {/* <img src={logo} alt="Logo" width={50} height={50} /> */}
          </div>
          <h4 className="fs-20 fw-bolder mb-4 login-title">Login</h4>
          <h6 className="fs-13 fw-bold mb-2 login-subtitle">
            Login to your account
          </h6>
          <p className="text-muted mb-4 login-description">
            Unlock a smarter way to handle your manufacturing projects and
            collaborations.
          </p>

          <form onSubmit={handleSubmit}>
            {/* Username Field */}
            <div className="mb-3" style={{ width: "100%" }}>
              <div style={{ position: "relative", width: "100%" }}>
                <input
                  name="username"
                  type="text"
                  className={`form-control${errors?.username ? " is-invalid" : ""
                    }`}
                  placeholder="Username"
                  value={formData?.username}
                  onChange={handleChange}
                  style={{ width: "100%" }}
                  autoComplete="off"
                />
                {!formData?.username && (
                  <span
                    style={{
                      position: "absolute",
                      left: "85px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "red",
                      pointerEvents: "none",
                    }}>
                    *
                  </span>
                )}
              </div>
              <div className="custom-error-message">
                {errors?.username && (
                  <div className="text-danger">{errors?.username}</div>
                )}
              </div>
            </div>

            {/* Password Field */}
            <div className="mb-3" style={{ width: "100%" }}>
              <div style={{ position: "relative", width: "100%" }}>
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className={`form-control${errors?.password ? " is-invalid" : ""}`}
                  placeholder="Password"
                  value={formData?.password}
                  onChange={handleChange}
                  style={{ width: "100%", paddingRight: "40px" }}
                  autoComplete="off"
                />

                {/* Password toggle icon */}
                <div
                  onClick={togglePasswordVisibility}
                  style={{
                    position: "absolute",
                    right: "10px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                    width: "24px",
                    height: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "transparent",
                    zIndex: 2, // ensures icon stays above input
                  }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </div>

                {!formData?.password && (
                  <span
                    style={{
                      position: "absolute",
                      left: "80px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "red",
                      pointerEvents: "none",
                    }}
                  >
                    *
                  </span>
                )}
              </div>

              <div className="custom-error-message">
                {errors?.password && (
                  <div className="text-danger">{errors?.password}</div>
                )}
              </div>
            </div>

            {/* <div className="mb-3 d-flex">
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-decoration-none ms-auto forgot-password-btn">
                Forgot Password?
              </button>
            </div> */}
            {/* <button type="submit" className="btn w-100 login-btn btn-primary">
              LOGIN
            </button> */}
            <button type="submit" className="btn w-100 login-btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Logging in...
                </>
              ) : (
                "LOGIN"
              )}
            </button>
          </form>
          <div className="mt-5 d-flex justify-content-center">
            <span className="signup-text">
              Don't have an account?{" "}
              <a href="#" className="fw-bold text-decoration-none signup-link">
                Create an Account
              </a>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
