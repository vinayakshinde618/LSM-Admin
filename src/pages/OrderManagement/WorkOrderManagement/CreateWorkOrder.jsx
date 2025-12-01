import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import { Trash2 } from "react-feather";
import { toast } from "react-toastify";
import CustomBreadcrumb from "../../../components/common/Breadcrumb/Breadcrumb";
import useFetchById from "../../../utils/useFetchById";
import { getRecords, saveRecords } from "../../../services/api.service";
import CreatableSelect from "react-select/creatable";

const CreateWorkOrder = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    client_id: null,
    branch_id: null,
    order_no: "",
    order_date: "",
    delivery_date: "",
    address: "",
    is_active: true,
    work_order_items: [
      {
        item_category: "",
        item_name: "",
        drawing_no: "",
        material: "",
        size: "",
        description: "",
        quantity: "",
        unit_price: "",
        total_price: "0",
      },
    ],
  });
  const [errors, setErrors] = useState({});
  const [clientSelect, setClientSelect] = useState("");
  const [clientOptions, setClientOptions] = useState([]);

  const [branchSelect, setBranchSelect] = useState([]);
  const [branchOptions, setBranchOptions] = useState([]);

  const [itemCategorySelect, setItemCategorySelect] = useState([]);
  const [itemCategoryOptions, setItemCategoryOptions] = useState([]);

  const [itemSelect, setItemSelect] = useState([]);
  const [itemOptions, setItemOptions] = useState([]);

 
  const payload = {
    modelName: "state_masters",
    schema: "public",
    whereCondition: { id: parseInt(id) },
    relations: [
      {
        module: "country_masters",
        moduleAs: "country",
      },
      {
        module: "user_masters",
        moduleAs: "createdBy",
      },
      {
        module: "user_masters",
        moduleAs: "updatedBy",
      },
    ],
  };

  const { data, loading, error } = useFetchById("/getRecords", payload);

  useEffect(() => {
    if (data && Array.isArray(data) && data?.length > 0) {
      const state = data[0];
      getClientData(state?.country_id);
      setFormData({
        state_name: state?.state_name || "",
        country_id: state?.country_id || null,
        is_active: state?.is_active === "Active",
      });
    }
  }, [data]);

  useEffect(() => {
    getClientData();
    getBrnachData();
    getItemCategories();
    getItems();
  }, []);

  const getClientData = async (c_id) => {
    try {
      const payload = {
        modelName: "client_masters",
        schema: "public",
        relations: [
          {
            module: "user_masters",
            moduleAs: "createdBy",
          },
          {
            module: "user_masters",
            moduleAs: "updatedBy",
          },
        ],
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.client_name,
          value: item?.id,
        }));

        if (id && c_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == c_id);
          if (selectedCountry) {
            setClientSelect(selectedCountry);
          } else {
            console.warn(`No country found with id: ${c_id}`);
          }
        }
        setClientOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const getBrnachData = async (b_id) => {
    try {
      const payload = {
        modelName: "branch_masters",
        schema: "public",
      };

      const responseData = await getRecords(payload, "/listBranch");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.branch_name,
          value: item?.id,
        }));

        if (id && b_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == b_id);
          if (selectedCountry) {
            setBranchSelect(selectedCountry);
          } else {
            console.warn(`No brnach found with id: ${b_id}`);
          }
        }
        setBranchOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getItemCategories = async (b_id) => {
    try {
      const payload = {
        modelName: "item_category_masters",
        schema: "public",
        relations: [
          {
            module: "organization_masters",
            moduleAs: "organization",
          },
          {
            module: "user_masters",
            moduleAs: "createdBy",
          },
          {
            module: "user_masters",
            moduleAs: "updatedBy",
          },
        ],
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.item_category_name,
          value: item?.id,
        }));

        if (id && b_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == b_id);
          if (selectedCountry) {
            setItemCategorySelect(selectedCountry);
          } else {
            console.warn(`No item category found with id: ${b_id}`);
          }
        }
        setItemCategoryOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getItems = async (b_id) => {
    try {
      const payload = {
        modelName: "item_masters",
        schema: "public",
        relations: [
          {
            module: "organization_masters",
            moduleAs: "organization",
          },
          {
            module: "item_category_masters",
            moduleAs: "itemCategory",
          },
          {
            module: "item_documents",
            moduleAs: "itemDocuments",
          },
          {
            module: "user_masters",
            moduleAs: "createdBy",
          },
          {
            module: "user_masters",
            moduleAs: "updatedBy",
          },
        ],
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.item_name,
          value: item?.id,
        }));

        if (id && b_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == b_id);
          if (selectedCountry) {
            setItemSelect(selectedCountry);
          } else {
            console.warn(`No item found with id: ${b_id}`);
          }
        }
        setItemOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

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

  const handleAddRow = () => {
    setFormData((prev) => ({
      ...prev,
      work_order_items: [
        ...prev.work_order_items,
        {
          item_category: null,
          item_name: null,
          drawing_no: "",
          material: "",
          size: "",
          description: "",
          quantity: "",
          unit_price: "",
          total_price: "0",
          is_active: "Active",
        },
      ],
    }));
  };

  const handleDeleteRow = (index) => {
    if (formData.work_order_items.length <= 1) {
      toast.warning("At least one item is required");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      work_order_items: prev.work_order_items.filter((_, i) => i !== index),
    }));
  };

  const handleClientSelect = () => {};

  const handleBranchSelect = () => {};

 const handleCreateCategory = async (inputValue) => {
   try {
     const payload = {
       modelName: "item_category_masters",
       schema: "public",
       inputData: {
         organization_id: 1,
         item_category_name: inputValue,
         is_active: "Active",
         created_by: 1,
         updated_by: 1,
       },
     };

     const response = await saveRecords(payload, "/updaterelationaldata");

     if (response?.code !== 0) {
       // Refresh the categories list
       await getItemCategories();

       // Find and select the newly created category
       const newCategory = response?.data; // Assuming the API returns the created record
       if (newCategory) {
         const newOption = {
           label: newCategory.item_category_name,
           value: newCategory.id,
         };

         // Update the form data for the current row
         setFormData((prev) => {
           const updatedItems = [...prev.work_order_items];
           const currentIndex = updatedItems.length - 1; // Assuming we're working with the last row
           updatedItems[currentIndex] = {
             ...updatedItems[currentIndex],
             item_category: newOption,
           };
           return { ...prev, work_order_items: updatedItems };
         });

         // Also update the select state if needed
         setItemCategorySelect(newOption);
       }

       toast.success("Item category created successfully");
     } else {
       toast.error(response?.message || "Failed to create item category");
     }
   } catch (error) {
     console.error("Error creating item category:", error);
     toast.error("Failed to create item category");
   }
 };

 const handleCreateItem = async (inputValue) => {
   try {
     const payload = {
       modelName: "item_masters",
       schema: "public",
       inputData: {
         organization_id: 1,
         item_category_id:1,
         item_name: inputValue,
         is_active: "Active",
       },
     };

     const response = await saveRecords(payload, "/updaterelationaldata");

     if (response?.code !== 0) {
       // Refresh the items list
       await getItems();

       // Find and select the newly created item
       const newItem = response?.data; // Assuming the API returns the created record
       if (newItem) {
         const newOption = {
           label: newItem.item_name,
           value: newItem.id,
         };

         // Update the form data for the current row
         setFormData((prev) => {
           const updatedItems = [...prev.work_order_items];
           const currentIndex = updatedItems.length - 1; // Assuming we're working with the last row
           updatedItems[currentIndex] = {
             ...updatedItems[currentIndex],
             item: newOption,
           };
           return { ...prev, work_order_items: updatedItems };
         });

         // Also update the select state if needed
         setItemSelect(newOption);
       }

       toast.success("Item created successfully");
     } else {
       toast.error(response?.message || "Failed to create item");
     }
   } catch (error) {
     console.error("Error creating item:", error);
     toast.error("Failed to create item");
   }
 };

 const handleCategoryChange = (index, selectedOption) => {
   setFormData((prev) => {
     const updatedItems = [...prev.work_order_items];
     updatedItems[index] = {
       ...updatedItems[index],
       item_category: selectedOption,
       // Reset other fields when category changes
       item_name: null,
       drawing_no: "",
       material: "",
       size: "",
       description: "",
     };
     return { ...prev, work_order_items: updatedItems };
   });
   setItemCategorySelect(selectedOption);
 };

 const handleItemChange = (index, selectedOption) => {
   setFormData((prev) => {
     const updatedItems = [...prev.work_order_items];
     updatedItems[index] = {
       ...updatedItems[index],
       item_name: selectedOption,
       // You can set default values for other fields if needed
       drawing_no: selectedOption?.drawing_no || "",
       material: selectedOption?.material || "",
       size: selectedOption?.size || "",
       description: selectedOption?.description || "",
     };
     return { ...prev, work_order_items: updatedItems };
   });
   setItemSelect(selectedOption);
 };

  const handleInputChange = (index, e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updatedItems = [...prev.work_order_items];
      updatedItems[index] = {
        ...updatedItems[index],
        [name]: value,
      };

      // Calculate total amount if quantity or unit_price changes
      if (name === "quantity" || name === "unit_price") {
        const quantity = parseFloat(updatedItems[index].quantity) || 0;
        const rate = parseFloat(updatedItems[index].unit_price) || 0;
        updatedItems[index].total_price = quantity * rate;
      }

      return {
        ...prev,
        work_order_items: updatedItems,
      };
    });
  };

  // const handleCreateOption = (inputValue) => {
  //   console.log("inputValue", inputValue);

  //   const newOption = { label: inputValue, value: inputValue.toLowerCase() };
  //   setOptions([...options, newOption]);
  //   setSelectedOption(newOption);
  //   console.log("Added item:", newOption);
  // };

  // const handleSelectChange = (index, name, selectedOption) => {
  //   setFormData((prev) => {
  //     const updatedItems = [...prev.work_order_items];
  //     updatedItems[index] = {
  //       ...updatedItems[index],
  //       [name]: selectedOption,
  //     };
  //     return {
  //       ...prev,
  //       work_order_items: updatedItems,
  //     };
  //   });
  // };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};
    let valid = true;

    if (!formData?.country_id) {
      newErrors.country_id = "Country can't be blank.";
      valid = false;
    }

    if (!formData?.state_name?.trim()) {
      newErrors.state_name = "State can't be blank.";
      valid = false;
    }

    // if (!valid) {
    //   setErrors(newErrors);
    //   return;
    // }

    const payload = {
      client_id: formData.client_id,
      branch_id: formData.branch_id,
      order_no: formData.order_no,
      order_date: formData.order_date,
      delivery_date: formData.delivery_date,
      address: formData.address,
      is_active: formData.is_active,
      work_order_items: formData.work_order_items.map((item) => ({
        item_category: item.item_category?.label,
        item_name: item.item_name.label,
        drawing_no: item.drawing_no,
        material: item.material,
        size: item.size,
        description: item.description,
        quantity: parseFloat(item.quantity),
        unit_price: parseFloat(item.unit_price),
        total_price: parseFloat(item.total_price),
        is_active: item.is_active,
      })),
    };

    console.log("payload", payload);
    return;

    try {
      let response;
      let action = id ? "updated" : "created";
      let successMessage = `State ${action} successfully!`;
      if (id) {
        payload.id = parseInt(id);
        response = await saveRecords(payload, "/updaterelationaldata");
      } else {
        response = await saveRecords(payload, "/updaterelationaldata");
      }

      if (response?.code == 0) {
        toast.error(response?.message || "Validation error occurred!", {
          position: "top-right",
        });
        return;
      }

      toast.success(successMessage, { position: "top-right" });
      navigate("/state-masters");
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(
        response?.message || "Something went wrong. Please try again.",
        { position: "top-right" }
      );
    }
  };
  return (
    <>
      <CustomBreadcrumb />
      <div className="maincontainerwrapper">
        <div className="card">
          <div className="container p-4">
            <p className="text-muted pb-1">
              Fields marked with <span className="text-danger fw-bold">*</span>{" "}
              are required.
            </p>
            <form onSubmit={handleFormSubmit}>
              <div className="row g-3 align-items-start">
                <div className="col-12 col-sm-6 d-flex flex-column">
                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Client <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${
                        errors?.country_id ? "is-invalid" : ""
                      }`}
                      options={clientOptions}
                      value={clientSelect}
                      onChange={(Option) => handleClientSelect(Option)}
                      placeholder="Select Client"
                      isSearchable
                      isClearable
                      onMenuOpen={() => {}}
                      styles={{
                        control: (base, client) => ({
                          ...base,
                          borderColor: errors?.client_id
                            ? "#dee2e6"
                            : base.borderColor,
                          boxShadow: errors?.client_id
                            ? "0 0 0 0.5px red"
                            : base.boxShadow,
                          "&:hover": {
                            borderColor: errors?.client_id
                              ? "#dee2e6"
                              : base.borderColor,
                          },
                        }),
                      }}
                    />
                    {errors?.client_id && (
                      <div className="invalid-feedback">
                        {errors?.client_id}
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label className="form-label custom-label">
                      Branch <span className="text-danger">*</span>
                    </label>
                    <Select
                      className={`font-size-13 ${
                        errors?.branch_id ? "is-invalid" : ""
                      }`}
                      options={branchOptions}
                      value={branchSelect}
                      onChange={(Option) => handleBranchSelect(Option)}
                      placeholder="Select Branch"
                      isSearchable
                      isClearable
                      onMenuOpen={() => {}}
                      styles={{
                        control: (base, branch) => ({
                          ...base,
                          borderColor: errors?.branch_id
                            ? "#dee2e6"
                            : base.borderColor,
                          boxShadow: errors?.branch_id
                            ? "0 0 0 0.5px red"
                            : base.boxShadow,
                          "&:hover": {
                            borderColor: errors?.branch_id
                              ? "#dee2e6"
                              : base.borderColor,
                          },
                        }),
                      }}
                    />
                    {errors?.branch_id && (
                      <div className="invalid-feedback">
                        {errors?.branch_id}
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="city_name"
                      className="form-label custom-label">
                      Order No. <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      name="order_no"
                      placeholder="Enter Order No."
                      className={`form-control font-size-13 ${
                        errors?.order_no ? "is-invalid" : ""
                      }`}
                      value={formData?.order_no}
                      onChange={handleChange}
                    />
                    {errors?.order_no && (
                      <div className="invalid-feedback">{errors?.order_no}</div>
                    )}
                  </div>
                </div>

                <div className="col-12 col-sm-6 d-flex flex-column">
                  <div className="mb-3">
                    <label
                      htmlFor="order_date"
                      className="form-label custom-label">
                      Order Date <span className="text-danger">*</span>
                    </label>
                    <input
                      type="date"
                      name="order_date"
                      placeholder="DD/MM/YYYY"
                      className={`form-control font-size-13 ${
                        errors?.order_date ? "is-invalid" : ""
                      }`}
                      value={formData?.order_date}
                      onChange={handleChange}
                    />
                    {errors?.order_date && (
                      <div className="invalid-feedback">
                        {errors?.order_date}
                      </div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="delivery_date"
                      className="form-label custom-label">
                      Delivery Date <span className="text-danger">*</span>
                    </label>
                    <input
                      type="date"
                      name="delivery_date"
                      placeholder="DD/MM/YYYY"
                      className={`form-control font-size-13 ${
                        errors?.delivery_date ? "is-invalid" : ""
                      }`}
                      value={formData?.delivery_date}
                      onChange={handleChange}
                    />
                    {errors?.delivery_date && (
                      <div className="invalid-feedback">
                        {errors?.delivery_date}
                      </div>
                    )}
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="address"
                      className="form-label custom-label">
                      Address <span className="text-danger">*</span>
                    </label>
                    <textarea
                      name="address"
                      col={3}
                      row={4}
                      placeholder="Enter Address"
                      className={`form-control font-size-13 ${
                        errors?.address ? "is-invalid" : ""
                      }`}
                      value={formData?.address}
                      onChange={handleChange}
                    />
                    {errors?.address && (
                      <div className="invalid-feedback">{errors?.address}</div>
                    )}
                  </div>
                </div>
                <div className="form-check form-switch ms-3">
                  <input
                    type="checkbox"
                    name="is_active"
                    className="form-check-input"
                    id="is_active"
                    checked={formData?.is_active}
                    onChange={handleChange}
                  />
                  <label htmlFor="is_active" className="form-check-label ms-2">
                    Status
                  </label>
                </div>
              </div>

              <div className="mt-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h4 className="mb-0">Item Details</h4>
                  <button
                    type="button"
                    className="btn btn-primary text-nowrap"
                    style={{ width: "70px", fontSize: "13px" }}
                    onClick={handleAddRow}>
                    ADD
                  </button>
                </div>

                <div
                  className="table"
                  style={{
                    overflowX: "auto",
                    overflowY: "auto",
                    maxHeight: "500px",
                    width: "100%",
                    scrollBehavior: "smooth",
                    scrollbarWidth: "thin",
                    msOverflowStyle: "none",
                    zIndex: 0,
                  }}>
                  <table
                    className="table table-bordered table-hover"
                    style={{
                      // tableLayout: "fixed",
                      // width: "100%",
                      // borderCollapse:"separate",
                      // borderSpacing:"10px"
                    }}>
                    <thead>
                      <tr>
                        <th
                          className="backgroundColor text-nowrap"
                          style={{
                            width: "100px",
                          
                          }}>
                          Sr. No
                        </th>
                        <th className="backgroundColor text-nowrap">
                          Item Category
                        </th>
                        <th className="backgroundColor text-nowrap">Item</th>
                        <th className="backgroundColor text-nowrap">
                          Drawing No
                        </th>
                        <th className="backgroundColor text-nowrap">
                          MAT
                        </th>
                        <th className="backgroundColor text-nowrap">Size</th>
                        <th className="backgroundColor text-nowrap">
                          Description
                        </th>
                        <th className="backgroundColor text-nowrap">
                          Quantity
                        </th>
                        <th className="backgroundColor text-nowrap">
                          Unit Rate
                        </th>
                        <th className="backgroundColor text-nowrap">
                          Total Amount
                        </th>
                        <th className="backgroundColor text-nowrap">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {formData &&
                        formData?.work_order_items.map((item, index) => (
                          <tr key={index}>
                            <td className="bgColor">{index + 1}</td>
                            <td
                              className="bgColor"
                              style={{ minWidth: "150px" }}>
                              <CreatableSelect
                                isSearchable
                                options={itemCategoryOptions}
                                onCreateOption={handleCreateCategory}
                                value={itemCategorySelect}
                                onChange={(option) =>
                                  handleCategoryChange(index, option)
                                }
                                placeholder="Category"
                                isClearable
                                menuPortalTarget={document.body}
                                styles={{
                                  control: (base, role) => ({
                                    ...base,
                                    borderColor: errors?.role_id
                                      ? "#dee2e6"
                                      : base.borderColor,
                                    boxShadow: errors?.role_id
                                      ? "0 0 0 0.5px red"
                                      : base.boxShadow,
                                    "&:hover": {
                                      borderColor: errors?.role_id
                                        ? "#dee2e6"
                                        : base.borderColor,
                                    },
                                  }),
                                }}
                              />
                            </td>
                            <td
                              className="bgColor"
                              style={{ minWidth: "140px" }}>
                              <CreatableSelect
                                options={itemOptions}
                                isSearchable
                                onCreateOption={handleCreateItem}
                                value={itemSelect}
                                onChange={(option) =>
                                  handleItemChange(index, option)
                                }
                                placeholder="Item"
                                isClearable
                                menuPortalTarget={document.body}
                                styles={{
                                  control: (base, item) => ({
                                    ...base,
                                    borderColor: errors?.item_name
                                      ? "#dee2e6"
                                      : base.borderColor,
                                    boxShadow: errors?.item_name
                                      ? "0 0 0 0.5px red"
                                      : base.boxShadow,
                                    "&:hover": {
                                      borderColor: errors?.item_name
                                        ? "#dee2e6"
                                        : base.borderColor,
                                    },
                                  }),
                                }}
                              />
                            </td>
                            <td className="bgColor">
                              <input
                                style={{ minWidth: "110px" }}
                                type="text"
                                name="drawing_no"
                                placeholder="Drawing No"
                                className="form-control font-size-13"
                                value={item?.drawing_no}
                                onChange={(e) => handleInputChange(index, e)}
                              />
                            </td>
                            <td className="bgColor">
                              <input
                                style={{ minWidth: "110px" }}
                                type="text"
                                name="material"
                                placeholder="MAT"
                                className="form-control font-size-13"
                                value={item?.material}
                                onChange={(e) => handleInputChange(index, e)}
                              />
                            </td>

                            <td className="bgColor">
                              <input
                                style={{ minWidth: "100px" }}
                                type="number"
                                name="size"
                                placeholder="Quantity"
                                className={`form-control font-size-13 ${
                                  errors[`size_${index}`] ? "is-invalid" : ""
                                }`}
                                value={item?.size}
                                onChange={(e) => handleInputChange(index, e)}
                                min="1"
                              />
                            </td>
                            <td className="bgColor">
                              <input
                                style={{ minWidth: "110px" }}
                                type="text"
                                name="description"
                                placeholder="Description"
                                className="form-control font-size-13"
                                value={item?.description}
                                onChange={(e) => handleInputChange(index, e)}
                              />
                            </td>
                            <td className="bgColor">
                              <input
                                style={{ minWidth: "100px" }}
                                type="number"
                                name="quantity"
                                placeholder="Quantity"
                                className={`form-control font-size-13 ${
                                  errors[`quantity_${index}`]
                                    ? "is-invalid"
                                    : ""
                                }`}
                                value={item?.quantity}
                                onChange={(e) => handleInputChange(index, e)}
                                min="1"
                              />
                            </td>
                            <td className="bgColor">
                              <input
                                style={{ minWidth: "100px" }}
                                type="number"
                                name="unit_price"
                                className={`form-control font-size-13 ${
                                  errors[`unit_price_${index}`]
                                    ? "is-invalid"
                                    : ""
                                }`}
                                value={item?.unit_price}
                                placeholder="Unit Rate"
                                onChange={(e) => handleInputChange(index, e)}
                                min="1"
                              />
                            </td>
                            <td className="bgColor">
                              <input
                                style={{ minWidth: "100px" }}
                                type="text"
                                className="form-control font-size-13 bg-light"
                                value={item?.total_price}
                                readOnly
                              />
                            </td>
                            <td className="bgColor">
                              <Trash2
                                className="custom-icon text-danger"
                                onClick={() => handleDeleteRow(index)}
                                style={{ cursor: "pointer" }}
                              />
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-3">
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: "100px", fontSize: "13px" }}>
                  {id ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateWorkOrder;
