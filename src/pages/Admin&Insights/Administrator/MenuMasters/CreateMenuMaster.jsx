import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import useFetchList from "../../../../utils/useFetchList";
import useFetchById from "../../../../utils/useFetchById";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import Loader from "../../../../components/common/CustomLoader/Loader";
import { saveRecords } from "../../../../services/api.service";
const CreateMenuMaster = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    menuName: "",
    menuUrl: "",
    isChild: false,
    parentMenu: "",
    menuIcon: "",
    sequence: "",
    is_active: false,
    isVisibleOnMobile: false,
  });
  const [errors, setErrors] = useState({});
  const [parentMenuOptions, setParentMenuOptions] = useState([]);
  const [submitLoading, setSubmitLoading] = useState(false);
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const navigate = useNavigate();
  const schema = localStorage.getItem("schema");
  const payload = {
    modelName: "menu_masters",
    schema: schema,
    whereCondition: {
      id: {
        notIn: id ? [id] : null,
      }
    },
  };
  const { data: parentData } = useFetchList(
    "/getRecords",
    payload
  );

  useEffect(() => {
    if (parentData) {
      const options = parentData?.filter(menu => menu.is_child == false) // Ensure we only take null URL menus
        .map(menu => ({
          value: menu.id,
          label: menu.menu_name,
        }));
      setParentMenuOptions(options);
    }
  }, [parentData]);
  const editPayload = {
    modelName: "menu_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
  };

  const {
    data: menusData,
    loading,
    error,
  } = useFetchById("/getRecords", editPayload);

  useEffect(() => {
    if (
      menusData &&
      Array.isArray(menusData) &&
      menusData.length > 0
    ) {
      const menuData = menusData[0]; // Extract the first object from the array
      setFormData({
        menuName: menuData.menu_name || "",
        menuUrl: menuData.menu_url || "",
        isChild: menuData.is_child || false,
        parentMenu: menuData.parent_id || "",
        menuIcon: menuData.menu_icon || "",
        sequence: menuData.sequence || "",
        is_active: menuData.is_active || false,
        isVisibleOnMobile: menuData.is_visible_on_mobile || false,
      });
    }
  }, [menusData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};
    let valid = true;

    if (!String(formData.sequence).trim()) {
      newErrors.sequence = 'Sequence cannot be blank.';
      valid = false;
    }
    if (!formData.menuName.trim()) {
      newErrors.menuName = "Menu Name cannot be blank.";
      valid = false;
    }
    // if (!formData.menuUrl.trim()) {
    //   newErrors.menuUrl = "Menu Url cannot be blank.";
    //   valid = false;
    // }
    // Only validate parentMenu if isChild is true
    if (formData.isChild && !String(formData.parentMenu).trim()) {
      newErrors.parentMenu = "Parent menu is required when Is Child is checked.";
      valid = false;
    }

    if (!valid) {
      setErrors(newErrors);
      return;
    }

    const schema = localStorage.getItem("schema");

    const userId = localStorage.getItem("userId");
    const organization_id = localStorage.getItem("organizationId");
    const payload = {
      modelName: "menu_masters",
      schema: schema,
      inputData: {
        organization_id: organization_id,
        menu_name: formData.menuName,
        menu_url: formData.menuUrl,
        menu_icon: formData.menuIcon,
        is_child: formData.isChild,
        parent_id: formData.parentMenu || null,
        is_visible_on_mobile: formData.isVisibleOnMobile,
        sequence: formData.sequence,
        is_active: formData.is_active, // Ensure correct values
        created_by: userId,
        updated_by: userId,
      },
    };
    try {
      setSubmitLoading(true);
      let response;
      let action = id ? "updated" : "created";
      let successMessage = `Menu ${action} successfully!`;

      if (id) {
        payload.id = parseInt(id); // Include id for updates
      }
      response = await saveRecords(payload, "/updaterelationaldata");

      if (response?.code == 0) {
        setSubmitLoading(false);
        await showAlert({
          title: "Error",
          message: response?.message || "Validation error occurred!",
          icon: "error",
          confirmText: "OK",
          cancelText: "",
        });
        return;
      }

      setSubmitLoading(false);
      await showAlert({
        title: "Success",
        message: successMessage,
        icon: "success",
        confirmText: "",
        cancelText: "",
      });
      navigate("/menu-masters",{ state: { refreshMenu: true }}); // Redirect to listing page
    } catch (error) {
      setSubmitLoading(false);
      await showAlert({
        title: "Error",
        message: "Something went wrong. Please try again.",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
    } finally {
      setSubmitLoading(false);
    }
  };
console.log("MenuOptions",parentMenuOptions);
  return (
    <>
      <CustomBreadcrumb />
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
      <div className="maincontainerwrapper">
        <div className="card">
          <div className="container-fluid p-4">
            <p className="text-muted pb-1">
              Fields marked with <span className="text-danger fw-bold">*</span>{" "}
              are required.
            </p>

            <form onSubmit={handleFormSubmit}>
              {(submitLoading || loading) && (
                <Loader color="blue" size={60} blur={true} />
              )}
              <div className="row g-3 align-items-start">
                {/* Left Column */}
                <div className="col-12 col-sm-6 d-flex flex-column">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Menu Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="menuName"
                      placeholder="Enter Menu Name"
                      className={`form-control font-size-13 ${errors.menuName ? "is-invalid" : ""
                        }`}
                      value={formData.menuName}
                      onChange={handleChange}
                    />
                    {errors.menuName && (
                      <div className="invalid-feedback">{errors.menuName}</div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Menu Icon 
                    </label>
                    <input
                      type="text"
                      name="menuIcon"
                      placeholder="Enter Menu Icon"
                      className={`form-control font-size-13 ${errors.menuIcon ? "is-invalid" : ""
                        }`}
                      value={formData.menuIcon}
                      onChange={handleChange}
                    />
                    {/* {errors.menuIcon && (
                      <div className="invalid-feedback">{errors.menuIcon}</div>
                    )} */}
                  </div>
                  <div className="mb-3 d-flex align-items-center">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        name="isChild"
                        type="checkbox"
                        checked={formData.isChild}
                        onChange={handleChange}
                      />
                    </div>
                    <label className="form-label me-2 custom-label">
                      Is Child 
                    </label>
                  </div>
                  <div className="mb-3 d-flex align-items-center">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        name="isVisibleOnMobile"
                        type="checkbox"
                        checked={formData.isVisibleOnMobile}
                        onChange={handleChange}
                      />
                    </div>
                    <label className="form-label me-2 custom-label">
                      Is Visible On Mobile
                    </label>
                  </div>
                  <div className="mb-3 d-flex align-items-center">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        name="is_active"
                        type="checkbox"
                        checked={formData.is_active}
                        onChange={handleChange}
                      />
                    </div>
                    <label className="form-label me-2 custom-label">
                      Is Active
                    </label>
                  </div>
                </div>

                {/* Right Column */}
                <div className="col-12 col-sm-6 d-flex flex-column">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Menu URL 
                    </label>
                    <input
                      type="text"
                      name="menuUrl"
                      placeholder="Enter Menu URL"
                      className={`form-control font-size-13 ${errors.menuUrl ? "is-invalid" : ""
                        }`}
                      value={formData.menuUrl}
                      onChange={handleChange}
                    />
                    {/* {errors.menuUrl && (
                      <div className="invalid-feedback">{errors.menuUrl}</div>
                    )} */}
                  </div>
                  <div className='mb-3'>
                    <label className='form-label custom-label'>
                      Sequence <span className="text-danger">*</span>
                    </label>
                    <input
                      type='text'
                      name='sequence'
                      placeholder='Enter Sequence'
                      className={`form-control font-size-13 ${errors.sequence ? 'is-invalid' : ''
                        }`}
                      value={formData.sequence}
                      onChange={handleChange}
                    />
                    {errors.sequence && (
                      <div className="invalid-feedback">{errors.sequence}</div>
                    )}
                  </div>

                  {/* Conditionally render parent field */}
                  {formData.isChild && (
                    <div className="mb-3">
                      <label className="form-label custom-label">
                        Parent <span className="text-danger">*</span>
                      </label>
                      <Select
                        className={`font-size-13 ${errors.parentMenu ? "is-invalid" : ""
                          }`}
                        options={parentMenuOptions}
                        value={parentMenuOptions.find(
                          (option) => option.value === formData.parentMenu
                        )}
                        onChange={(selectedOption) =>
                          handleChange({
                            target: {
                              name: "parentMenu",
                              value: selectedOption ? selectedOption.value : "",
                            },
                          })
                        }
                        placeholder="Select Parent"
                        isSearchable
                        isClearable
                        menuPortalTarget={document.body}
                        onMenuOpen={() => { }}
                        styles={{
                          control: (base, state) => ({
                            ...base,
                            borderColor: errors.parentMenu
                              ? "#dee2e6"
                              : base.borderColor,
                            boxShadow: errors.parentMenu
                              ? "0 0 0 0.5px red"
                              : base.boxShadow,
                            "&:hover": {
                              borderColor: errors.parentMenu
                                ? "#dee2e6"
                                : base.borderColor,
                            },
                          }),
                        }}
                      />
                      {errors.parentMenu && (
                        <div className="invalid-feedback">
                          {errors.parentMenu}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-3 d-flex gap-3">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitLoading}
                  style={{ width: "100px", fontSize: "13px" }}>
                  {submitLoading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Saving...
                    </>
                  ) : (
                    id ? "Update" : "Create"
                  )}
                </button>
                 <button
                  type="button"
                  onClick={() => navigate("/menu-masters")}
                  className="btn btn-secondary"
                  style={{ width: "100px", fontSize: "13px" }}>
                  {"Cancel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateMenuMaster;