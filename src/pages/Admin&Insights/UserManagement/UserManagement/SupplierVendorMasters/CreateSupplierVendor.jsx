import React, { useEffect, useRef, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { baseURL, getRecords, saveRecords } from "../../../../services/api.service";
import Select from "react-select";
import useFetchList from "../../../../utils/useFetchList";
import useFetchById from "../../../../utils/useFetchById";
import Loader from "../../../../components/common/CustomLoader/Loader";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import { validate } from "../../../../components/Valadations/Validate";
import { Trash2 } from "react-feather";
// Define initial form data structures
const initialSupplierData = {
  type: "Supplier",
  company_name: "",
  GST_number: "",
  pan_number: "",
  country: null,
  state: null,
  city: null,
  pincode: "",
  address: "",
  is_active: true,
  supply_all_items: false,
  // Supplier specific field
  supplier_type: "",
  // Common fields
  name: "",
  contact_person: "",
  email: "",
  contact_number: "",
  designation: null,
};

const initialVendorData = {
  type: "Vendor",
  company_name: "",
  GST_number: "",
  pan_number: "",
  country: null,
  state: null,
  city: null,
  pincode: "",
  address: "",
  is_active: true,
  // Common fields
  name: "",
  contact_person: "",
  email: "",
  contact_number: "",
  designation: null,
};

const CreateSupplierVendor = () => {
  const { id } = useParams();
  const [type, setType] = useState({ value: "Supplier", label: "Supplier" });
  const [formData, setFormData] = useState(initialSupplierData);
  const [attachments, setAttachments] = useState([{ name: "", file: null, preview: "" }]);
  const [contactDetails, setContactDetails] = useState([{ name: "", designation: null, email: "", contact_number: "" }]);
  const [supplyItems, setSupplyItems] = useState([
    { 
      item_category: null, 
      item: null,
      rate: "", 
      discount: "",  
      lead_time: "", 
      itemOptions: [] }
    ]);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Dropdown states
  const [countrySelect, setCountrySelect] = useState("");
  const [countryOptions, setCountryOptions] = useState([]);
  const [stateSelect, setStateSelect] = useState("");
  const [stateOptions, setStateOptions] = useState([]);
  const [citySelect, setCitySelect] = useState("");
  const [cityOptions, setCityOptions] = useState([]);
  const [supplierTypeOptions, setSupplierTypeOptions] = useState([]);
  const [designationOptions, setDesignationOptions] = useState([]);
  const [itemCategoryOptions, setItemCategoryOptions] = useState([]);
  const [itemCodeSelect, setItemCodeSelect] = useState(null);
const [itemCodeOptions, setItemCodeOptions] = useState([]);
  // const [itemOptions, setItemOptions] = useState([]);
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [typeOptions] = useState([
    { value: "Supplier", label: "Supplier" },
    { value: "Vendor", label: "Vendor" }
  ]);

  const [submitLoading, setSubmitLoading] = useState(false);
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const schema = localStorage.getItem("schema");

  // Fetch data for edit
  const editPagePayload = {
    modelName: "supplier_vendor_masters",
    schema: schema,
    whereCondition: { id: parseInt(id) },
    include: [
      {
        model: "supplier_type_masters",
        as: "referenceType"
      },
      {
        model: "country_masters",
        as: "country"
      },
      {
        model: "state_masters",
        as: "state"
      },
      {
        model: "city_masters",
        as: "city"
      },
      {
        model: "supplier_vendor_attachments",
        as: "supplier_vendor_attachments"
      },
      {
        model: "supplier_contact_details",
        as: "supplier_contact_details",
        include: [
          {
            model: "designation_masters",
            as: "contactDesignation"
          }
        ]
      },
      {
        model: "supplier_item_details",
        as: "supplier_item_details",
        include: [
          {
            model: "item_category_masters",
            as: "itemCategory"
          },
          {
            model: "item_masters",
            as: "item"
          }
        ]
      }
    ]

  };

  const {
    data: editData,
    loading,
    error,
  } = useFetchById("/getRecords", editPagePayload);

  useEffect(() => {
    if (editData && Array.isArray(editData) && editData.length > 0) {
      const data = editData[0];

      const selectedType = typeOptions.find(opt => opt.value === data.type);
      setType(selectedType);

      const isSupplier = data?.type == "Supplier";

      setFormData({
        ...(isSupplier ? initialSupplierData : initialVendorData),
        company_name: data?.company_name || "",
        GST_number: data?.gst_number || "",
        pan_number: data?.pan_number || "",
        country: data?.country_id || null,
        state: data?.state_id || null,
        city: data?.city_id || null,
        pincode: data?.pincode || "",
        address: data?.address || "",
        is_active: data?.is_active === "Active",
        supply_all_items: data?.supply_all_items,
        supplier_type: data?.referenceType?.id || "", // from nested referenceType
        name: data?.reference_name || "", // assuming this is the supplier/vendor name
        contact_person: data?.primary_contact_person || "",
        email: data?.primary_contact_email || "",
        contact_number: data?.primary_contact_number || "",
        designation: data?.primary_contact_person_designation || null,
      });

      setContactDetails(
        Array.isArray(data?.supplier_contact_details) &&
          data?.supplier_contact_details.length > 0
          ? data.supplier_contact_details
            .filter(item => item.is_active === "Active")
            .map(item => ({
              id: item.id,
              name: item?.name || "",
              designation: item?.designation_id || null, // or item.designation_name if needed
              email: item?.email || "",
              contact_number: item?.contact_number || "",
            }))
            .concat(
              data.supplier_contact_details.filter(item => item.is_active === "Active").length === 0
                ? [{ name: "", designation: null, email: "", contact_number: "" }]
                : []
            )
          : [{ name: "", designation: null, email: "", contact_number: "" }]
      );

      populateSupplyItems(data);
      setAttachments(
        (data.supplier_vendor_attachments || [])
          .filter(item => item.is_active === "Active")
          .map(item => ({
            id: item.id,
            name: item?.attachment_name || "",
            file: item.attachments[0].path,   // File must be uploaded manually
            title: item.attachments?.[0]?.title || "",
            path: item.attachments?.[0]?.path || "",
            is_active: item.is_active || "Active",
            preview: item.attachments?.[0]?.path ? `${item.attachments[0].path}` : "", // Construct preview URL
          }))
          // If no active attachments, provide one empty row
          .concat(
            (data.supplier_vendor_attachments || []).filter(item => item.is_active === "Active").length === 0
              ? [{ name: "", file: null, preview: "", title: "", path: "", is_active: "Active" }]
              : []
          )
      );

      // Country, state, city
      getCountryData(data?.country_id);
      getStateData(data?.country_id, data?.state_id);
      getCityData(data?.state_id, data?.city_id);

    }
  }, [editData]);
  const populateSupplyItems = async (data) => {
    if (
      Array.isArray(data?.supplier_item_details) &&
      data.supplier_item_details.length > 0
    ) {
      const activeItems = data.supplier_item_details.filter(item => item.is_active === "Active");

      const updatedSupplyItems = await Promise.all(
        activeItems.map(async item => {
          const id = item.id;
          const item_category_id = item?.itemCategory?.id || null;
          const item_id = item?.item?.id || null;
          const lead_time = item?.lead_times?.toString() || "";
          const rate = item?.rate?.toString() || ""; // Add rate
          const discount = item?.discount?.toString() || ""; // Add discount

          let itemOptions = [];

          if (item_category_id) {
            itemOptions = await getItemsData(item_category_id);
          }

          return {
            id,
            item_category: item_category_id,
            item: item_id,
            lead_time,
            rate, // Add rate
            discount, // Add discount
            itemOptions,
          };
        })
      );

      setSupplyItems(
        updatedSupplyItems.length > 0
          ? updatedSupplyItems
          : [{ item_category: null, item: null, rate: "", discount: "", lead_time: "", itemOptions: [] }]
      );
    } else {
      setSupplyItems([{ item_category: null, item: null, rate: "", discount: "", lead_time: "", itemOptions: [] }]);
    }
  };
  useEffect(() => {
    getCountryData();
    fetchDropdownOptions();
      getItemCodes();
  }, [type]);
const getItemCodes = async () => {
  try {
    const schema = localStorage.getItem("schema");
    const payload = {
      modelName: "item_masters",
      schema: schema,
      whereCondition: {
        is_active: "Active",
      },
      include: [
        {
          model: "item_category_masters",
          as: "itemCategory",
        }
      ],
    };

    const responseData = await getRecords(payload, "/getRecords");

    if (responseData?.data) {
      const filteredData = responseData.data.map((item) => ({
        label: `${item?.item_code} (${item?.item_name})`,
        value: item.id,
        data: item, // Include full item data for auto-population
      }));
      setItemCodeOptions(filteredData);
    }
  } catch (error) {
    console.error("Error fetching item codes:", error);
  }
};
  const fetchDropdownOptions = async () => {
    try {
      // Fetch supplier types
      const supplierTypePayload = {
        modelName: "supplier_type_masters",
        schema: schema,
        whereCondition: { is_active: "Active" },
      };
      const supplierTypeRes = await getRecords(supplierTypePayload, "/getRecords");
      setSupplierTypeOptions(supplierTypeRes.data.map(item => ({
        label: item.supplier_type,
        value: item.id
      })));

      // Fetch designations
      const designationPayload = {
        modelName: "designation_masters",
        schema: schema,
        whereCondition: { is_active: "Active" },
      };
      const designationRes = await getRecords(designationPayload, "/getRecords");
      setDesignationOptions(designationRes.data.map(item => ({
        label: item.designation_name,
        value: item.id
      })));

      // Fetch item categories
      const itemCategoryPayload = {
        modelName: "item_category_masters",
        schema: schema,
        whereCondition: { is_active: "Active" },
      };
      const itemCategoryRes = await getRecords(itemCategoryPayload, "/getRecords");
      setItemCategoryOptions(itemCategoryRes.data.map(item => ({
        label: item.item_category_name,
        value: item.id
      })));
    } catch (error) {
      console.error("Error fetching dropdown options:", error);
    }
  };

  const getItemsData = async (categoryId) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "item_masters",
        schema: schema,
        whereCondition: {
          is_active: "Active",
          item_category_id: parseInt(categoryId),
          //type: "Item"
        },
      };

      const responseData = await getRecords(payload, "/getRecords");
      return responseData.data.map(item => ({
        label: item.item_name,
        value: item.id
      }));
    } catch (error) {
      console.error("Error fetching data:", error);
      return [];
    }
  };
  const getCountryData = async (c_id) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "country_masters",
        schema: schema,
        whereCondition: {
          is_active: "Active",
        },
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filterdData = responseData?.data?.map((item) => ({
          label: item?.country_name,
          value: item?.id,
        }));

        if (id && c_id) {
          const selectedCountry =
            filterdData && filterdData?.find((item) => item?.value == c_id);
          if (selectedCountry) {
            setCountrySelect(selectedCountry);
          }
        }
        setCountryOptions(filterdData);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const getStateData = async (c_id, s_id = null) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "state_masters",
        schema: schema,
        whereCondition: {
          is_active: "Active",
          country_id: c_id,
        },
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filteredData = responseData.data.map((item) => ({
          label: item.state_name,
          value: item.id,
        }));

        if (id && s_id) {
          const selectedState = filteredData.find((item) => item.value == s_id);
          if (selectedState) {
            setStateSelect(selectedState);
          }
        }
        setStateOptions(filteredData);
      } else {
        setStateOptions([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setStateOptions([]);
    }
  };

  const getCityData = async (s_id, c_id = null) => {
    try {
      const schema = localStorage.getItem("schema");
      const payload = {
        modelName: "city_masters",
        schema: schema,
        whereCondition: {
          is_active: "Active",
          state_id: s_id,
        },
      };

      const responseData = await getRecords(payload, "/getRecords");

      if (responseData?.data && responseData?.data?.length > 0) {
        const filteredData = responseData.data.map((item) => ({
          label: item.city_name,
          value: item.id,
        }));

        if (id && c_id) {
          const selectedCity = filteredData.find((item) => item.value == c_id);
          if (selectedCity) {
            setCitySelect(selectedCity);
          }
        }
        setCityOptions(filteredData);
      } else {
        setCityOptions([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setCityOptions([]);
    }
  };
const handleItemCodeSelect = async (selectedOption) => {
  if (!selectedOption) return;

  setItemCodeSelect(null); // Reset dropdown after selection

  const itemData = selectedOption.data;

  // Check if item already exists in the supply items
  const existingItemIndex = supplyItems.findIndex(
    item => item.item === selectedOption.value
  );

  if (existingItemIndex !== -1) {
    await showAlert({
      title: "Warning",
      message: "This item already exists in the supply items",
      icon: "warning",
      confirmText: "OK",
    });
    return;
  }

  // Find the first empty row (where item is null or empty)
  const emptyRowIndex = supplyItems.findIndex(
    item => !item.item || item.item === null
  );

  // Get item options for the category
  const itemOptions = await getItemsData(itemData.item_category_id);

  // Create new supply item data
  const newSupplyItem = {
    item_category: itemData.item_category_id,
    item: selectedOption.value,
    rate: "",
    discount: "",
    lead_time: "",
    itemOptions: itemOptions,
  };

  // Update supply items - use empty row if available, otherwise add new row
  if (emptyRowIndex !== -1) {
    // Replace the empty row
    const updatedItems = [...supplyItems];
    updatedItems[emptyRowIndex] = newSupplyItem;
    setSupplyItems(updatedItems);
  } else {
    // Add new row if no empty rows
    setSupplyItems(prev => [...prev, newSupplyItem]);
  }
};
  const handleTypeChange = (selectedOption) => {
    setType(selectedOption);

    // Reset location fields
    setCountrySelect("");
    setStateSelect("");
    setCitySelect("");
    setStateOptions([]);
    setCityOptions([]);
    setAttachments([{ name: "", file: null, preview: "" }]);
    setContactDetails([{ name: "", designation: null, email: "", contact_number: "" }]);
    setSupplyItems([{ item_category: null, item: null, lead_time: "" }]);

    // Reset designation
    setFormData(prev => ({
      ...prev,
      designation: null
    }));

    if (selectedOption.value === "Supplier") {
      setFormData({
        ...initialSupplierData,
        country: null,
        state: null,
        city: null,
        designation: null, // Explicitly reset designation
      });
    } else {
      setFormData({
        ...initialVendorData,
        country: null,
        state: null,
        city: null,
        designation: null, // Explicitly reset designation
      });
    }
  };
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // const fieldError = validate("SupplierVendorCreate", {
    //   [name]: type === "checkbox" ? checked : value,
    // });

    // setErrors(prevErrors => ({
    //   ...prevErrors,
    //   [name]: fieldError[name] || null,
    // }));

    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear the error for this field when it changes
    setErrors(prevErrors => ({
      ...prevErrors,
      [name]: null, // Remove the error for this field
    }));
  };

  const handleSelectChange = (name, selectedOption) => {
    const value = selectedOption ? selectedOption.value : null;

    // const fieldError = validate("SupplierVendorCreate", {
    //   [name]: value,
    // });

    // setErrors(prevErrors => ({
    //   ...prevErrors,
    //   [name]: fieldError[name] || null,
    // }));

    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear the error for this field when it changes
    setErrors(prevErrors => ({
      ...prevErrors,
      [name]: null, // Remove the error for this field
    }));
  };
  // Add these handler functions to your component
  const handleCountrySelect = (options) => {
    setStateOptions([]);
    setStateSelect("");
    setCityOptions([]);
    setCitySelect("");

    setFormData((prev) => ({
      ...prev,
      state: null,
      city: null,
    }));

    setCountrySelect(options);

    const selectedValue = options?.value || null;

    // const fieldError = validate("SupplierVendorCreate", {
    //   country: selectedValue,
    // });

    // setErrors((prevErrors) => ({
    //   ...prevErrors,
    //   country: fieldError.country || null,
    // }));

    setFormData((prev) => ({
      ...prev,
      country: selectedValue || null,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      country: null,
    }));

    if (selectedValue) {
      getStateData(selectedValue, null);
    }
  };

  const handleStateSelect = (options) => {
    setCityOptions([]);
    setCitySelect("");
    setFormData((prev) => ({
      ...prev,
      city: null,
    }));
    setStateSelect(options);

    const selectedValue = options?.value || null;

    // const fieldError = validate("SupplierVendorCreate", {
    //   state: selectedValue,
    // });

    // setErrors((prevErrors) => ({
    //   ...prevErrors,
    //   state: fieldError.state || null,
    // }));

    setFormData((prev) => ({
      ...prev,
      state: selectedValue || null,
    }));
    // Clear errors for state and dependent field
    setErrors((prevErrors) => ({
      ...prevErrors,
      state: null,
    }));

    if (selectedValue) {
      getCityData(selectedValue, null);
    }
  };

  const handleCitySelect = (options) => {
    setCitySelect(options);

    const selectedValue = options?.value || null;

    // const fieldError = validate("SupplierVendorCreate", {
    //   city: selectedValue,
    // });

    // setErrors((prevErrors) => ({
    //   ...prevErrors,
    //   city: fieldError.city || null,
    // }));

    setFormData((prev) => ({
      ...prev,
      city: selectedValue || null,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      city: null,
    }));
  };

  const handleAttachmentChange = (index, field, value) => {
    const updatedAttachments = [...attachments];
    updatedAttachments[index][field] = value;
    setAttachments(updatedAttachments);
  };
  const handleFileUpload = async (index, e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const toBase64 = (file) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    setUploading(true);
    try {
      const payload = await Promise.all(
        files.map(async (file) => ({
          filePath: "/supplier-vendor-attachments",
          file: await toBase64(file),
          fileName: file.name,
        }))
      );

      const response = await getRecords(payload, "/saveBase64File", false);

      if (response.code === 1 && Array.isArray(response.data)) {
        const updatedAttachments = [...attachments];
        const uploadedFile = response.data[0]; // assuming single file per upload

        updatedAttachments[index] = {
          ...updatedAttachments[index],
          title: uploadedFile.fileName,
          path: uploadedFile.filePath,
          preview: uploadedFile.filePath, // for preview link
          is_active: "Active",
        };

        setAttachments(updatedAttachments);
        setUploading(false);
        // await showAlert({
        //   title: "Success",
        //   message: `Document uploaded successfully!`,
        //   icon: "success",
        // });
      } else {
        setUploading(false);
        await showAlert({
          title: "Error",
          message: `Document not uploaded`,
          icon: "error",
          confirmText: "OK",
        });
      }
    } catch (err) {
      setUploading(false);
      console.error("Error uploading file:", err);
      await showAlert({
        title: "Error",
        message: "Something went wrong during upload",
        icon: "error",
        confirmText: "OK",
      });
    }
  };
  const addAttachment = () => {
    setAttachments([
      ...attachments,
      {
        name: "",
        file: null,
        preview: "",
      },
    ]);
  };


  const removeAttachment = async (index) => {
    const item = attachments[index];

    try {
      const result = await showAlert({
        title: "Are you sure to delete this attachment?",
        message: "",
        icon: "question",
        confirmText: "Delete",
        cancelText: "No",
      });

      if (!result.isConfirmed) return;

      const userId = localStorage.getItem("userId");
      const schema = localStorage.getItem("schema");

      // If the attachment has an ID, it's already saved — do a soft delete
      if (item.id) {
        const payload = {
          modelName: "supplier_vendor_attachments", // change this to your correct model name
          schema: schema,
          id: parseInt(item.id),
          inputData: {
            is_active: "Inactive",
            updated_by: userId,
            created_by: userId,
          },
        };

        const response = await saveRecords(payload, "/updateRelationalData");

        if (response?.data) {
          setAttachments((prev) =>
            prev.filter((_, i) => i !== index)
          );

          await showAlert({
            title: "Success",
            message: "Attachment deleted successfully!",
            icon: "success",
            confirmText: "",
            cancelText: "",
          });
        }
      } else {
        // No ID, just remove or clear locally
        if (attachments.length === 1) {
          handleAttachmentChange(index, "name", "");
          handleAttachmentChange(index, "file", null);
          handleAttachmentChange(index, "preview", "");
        } else {
          const updatedAttachments = [...attachments];
          updatedAttachments.splice(index, 1);
          setAttachments(updatedAttachments);
        }
      }
    } catch (error) {
      console.error("Error deleting attachment", error);

      await showAlert({
        title: "Error",
        message: "Failed to delete attachment.",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
    }
  };

  const handleContactDetailChange = (index, field, value) => {
    const updatedContacts = [...contactDetails];
    updatedContacts[index][field] = value;
    setContactDetails(updatedContacts);
  };

  const addContactDetail = () => {
    setContactDetails([
      ...contactDetails,
      { name: "", designation: null, email: "", contact_number: "" }
    ]);
  };

  // const removeContactDetail = async (index) => {
  //   const item = contactDetails[index];

  //   try {
  //     const result = await showAlert({
  //       title: "Are you sure to delete this contact detail?",
  //       message: "",
  //       icon: "question",
  //       confirmText: "Delete",
  //       cancelText: "No",
  //     });

  //     if (!result.isConfirmed) return;

  //     const userId = localStorage.getItem("userId");
  //     const schema = localStorage.getItem("schema");

  //     // If the contact has an ID, perform soft delete
  //     if (item.id) {
  //       const payload = {
  //         modelName: "supplier_contact_details", // update if your model name differs
  //         schema: schema,
  //         id: parseInt(item.id),
  //         inputData: {
  //           is_active: "Inactive",
  //           updated_by: userId,
  //           created_by: userId,
  //         },
  //       };

  //       const response = await saveRecords(payload, "/updateRelationalData");

  //       if (response?.data) {
  //         setContactDetails(prev =>
  //           prev.filter((_, i) => i !== index)
  //         );

  //         await showAlert({
  //           title: "Success",
  //           message: "Contact detail deleted successfully!",
  //           icon: "success",
  //           confirmText: "",
  //           cancelText: "",
  //         });
  //       }
  //     } else {
  //       // For unsaved contact detail (no id), just remove it
  //       if (contactDetails.length === 1) return;

  //       const updatedContacts = [...contactDetails];
  //       updatedContacts.splice(index, 1);
  //       setContactDetails(updatedContacts);
  //     }
  //   } catch (error) {
  //     console.error("Error deleting contact detail", error);

  //     await showAlert({
  //       title: "Error",
  //       message: "Failed to delete contact detail.",
  //       icon: "error",
  //       confirmText: "OK",
  //       cancelText: "",
  //     });
  //   }
  // };
const removeContactDetail = async (index) => {
  const item = contactDetails[index];

  try {
    const result = await showAlert({
      title: "Are you sure to delete this contact detail?",
      message: "",
      icon: "question",
      confirmText: "Delete",
      cancelText: "No",
    });

    if (!result.isConfirmed) return;

    const userId = localStorage.getItem("userId");
    const schema = localStorage.getItem("schema");

    // If the contact has an ID, perform soft delete
    if (item.id) {
      const payload = {
        modelName: "supplier_contact_details",
        schema: schema,
        id: parseInt(item.id),
        inputData: {
          is_active: "Inactive",
          updated_by: userId,
        },
      };

      const response = await saveRecords(payload, "/updateRelationalData");

      if (response?.code === 1) {
        setContactDetails(prev =>
          prev.filter((_, i) => i !== index)
        );

        await showAlert({
          title: "Success",
          message: "Contact detail deleted successfully!",
          icon: "success",
          confirmText: "",
            cancelText: "",
        });
      } else {
        throw new Error(response?.message || "Failed to delete contact detail");
      }
    } else {
      // For unsaved contact detail (no id), just remove it
      if (contactDetails.length === 1) {
        // If it's the only row, reset it instead of removing
        const updatedContacts = [...contactDetails];
        updatedContacts[index] = { name: "", designation: null, email: "", contact_number: "" };
        setContactDetails(updatedContacts);
      } else {
        const updatedContacts = [...contactDetails];
        updatedContacts.splice(index, 1);
        setContactDetails(updatedContacts);
      }
    }
  } catch (error) {
    console.error("Error deleting contact detail", error);

    await showAlert({
      title: "Error",
      message: error.message || "Failed to delete contact detail.",
      icon: "error",
      confirmText: "OK",
    });
  }
};
  const handleSupplyItemChange = async (index, field, value) => {
    const updatedItems = [...supplyItems];

    if (field === "item_category") {
      // Clear item selection and fetch new item options for this row
      updatedItems[index].item = null;
      updatedItems[index].item_category = value;

      const items = await getItemsData(value);
      updatedItems[index].itemOptions = items || [];
    } else {
      updatedItems[index][field] = value;
    }

    setSupplyItems(updatedItems);
  };

  const addSupplyItem = () => {
    setSupplyItems(prev => [
      ...prev,
      { item_category: null, item: null, rate: "", discount: "", lead_time: "", itemOptions: [] }
    ]);
  };

  // const removeSupplyItem = async (index) => {
  //   const item = supplyItems[index];

  //   try {
  //     const result = await showAlert({
  //       title: "Are you sure to delete this supply item?",
  //       message: "",
  //       icon: "question",
  //       confirmText: "Delete",
  //       cancelText: "No",
  //     });

  //     if (!result.isConfirmed) return;

  //     const userId = localStorage.getItem("userId");
  //     const schema = localStorage.getItem("schema");

  //     // If the item has an ID, do a soft delete
  //     if (item.id) {
  //       const payload = {
  //         modelName: "supplier_item_details", // update if your model differs
  //         schema: schema,
  //         id: parseInt(item.id),
  //         inputData: {
  //           is_active: "Inactive",
  //           updated_by: userId,
  //           created_by: userId,
  //         },
  //       };

  //       const response = await saveRecords(payload, "/updateRelationalData");

  //       if (response?.data) {
  //         setSupplyItems(prev =>
  //           prev.filter((_, i) => i !== index)
  //         );

  //         await showAlert({
  //           title: "Success",
  //           message: "Supply item deleted successfully!",
  //           icon: "success",
  //           confirmText: "",
  //           cancelText: "",
  //         });
  //       }
  //     } else {
  //       // No ID → local delete only
  //       if (supplyItems.length === 1) return;

  //       const updatedItems = [...supplyItems];
  //       updatedItems.splice(index, 1);
  //       setSupplyItems(updatedItems);
  //     }
  //   } catch (error) {
  //     console.error("Error deleting supply item", error);

  //     await showAlert({
  //       title: "Error",
  //       message: "Failed to delete supply item.",
  //       icon: "error",
  //       confirmText: "OK",
  //       cancelText: "",
  //     });
  //   }
  // };
const removeSupplyItem = async (index) => {
  const item = supplyItems[index];

  try {
    const result = await showAlert({
      title: "Are you sure to delete this supply item?",
      message: "",
      icon: "question",
      confirmText: "Delete",
      cancelText: "No",
    });

    if (!result.isConfirmed) return;

    const userId = localStorage.getItem("userId");
    const schema = localStorage.getItem("schema");

    // If the item has an ID, do a soft delete
    if (item.id) {
      const payload = {
        modelName: "supplier_item_details",
        schema: schema,
        id: parseInt(item.id),
        inputData: {
          is_active: "Inactive",
          updated_by: userId,
        },
      };

      const response = await saveRecords(payload, "/updateRelationalData");

      if (response?.code === 1) {
        setSupplyItems(prev =>
          prev.filter((_, i) => i !== index)
        );

        await showAlert({
          title: "Success",
          message: "Supply item deleted successfully!",
          icon: "success",
          confirmText: "",
            cancelText: "",
        });
      } else {
        throw new Error(response?.message || "Failed to delete supply item");
      }
    } else {
      // No ID → local delete only
      if (supplyItems.length === 1) {
        // If it's the only row, reset it instead of removing
        const updatedItems = [...supplyItems];
        updatedItems[index] = { item_category: null, item: null, rate: "", discount: "", lead_time: "", itemOptions: [] };
        setSupplyItems(updatedItems);
      } else {
        const updatedItems = [...supplyItems];
        updatedItems.splice(index, 1);
        setSupplyItems(updatedItems);
      }
    }
  } catch (error) {
    console.error("Error deleting supply item", error);

    await showAlert({
      title: "Error",
      message: error.message || "Failed to delete supply item.",
      icon: "error",
      confirmText: "OK",
    });
  }
};
  const validateRequiredFields = (formData, type) => {
    const errors = {};

    // Common fields for both Supplier and Vendor
    if (!formData.company_name) errors.company_name = "Company name is required";
    if (!formData.name) errors.name = `${type === "Supplier" ? "Supplier" : "Vendor"} name is required`;
    // if (!formData.contact_person) errors.contact_person = "Contact person is required";
    // if (!formData.email) errors.email = "Email is required";
    // if (!formData.contact_number) errors.contact_number = "Contact number is required";
    // if (!formData.designation) errors.designation = "Designation is required";
    // if (!formData.GST_number) errors.GST_number = "GST number is required";
    // if (!formData.pan_number) errors.pan_number = "PAN number is required";
    // if (!formData.country) errors.country = "Country is required";
    // if (!formData.state) errors.state = "State is required";
    // if (!formData.city) errors.city = "City is required";
    // if (!formData.pincode) errors.pincode = "Pincode is required";
    // if (!formData.address) errors.address = "Address is required";

    // Supplier-specific required field
    if (type === "Supplier" && !formData.supplier_type) {
      errors.supplier_type = "Supplier type is required";
    }

    return errors;
  };
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    console.log("SupplierFormData", formData, attachments, contactDetails, supplyItems)
    // Validate required fields
    const newErrors = validateRequiredFields(formData, type.value);
    setErrors(newErrors);

    // If there are errors, stop submission
    if (Object.keys(newErrors).length > 0) {
      return;
    }
    // Then check for supply items if type is Supplier
    // if (type.value == "Supplier") {
    //   const hasValidSupplyItem = supplyItems.some(item =>
    //     item.item_category && item.item && item.lead_time
    //   );

    //   if (!hasValidSupplyItem) {
    //     await showAlert({
    //       title: "Error",
    //       message: "At least one valid supply item is required",
    //       icon: "error",
    //       confirmText: "OK",
    //     });
    //     return;
    //   }
    // }
    try {
      setSubmitLoading(true);
      const schema = localStorage.getItem("schema");
      const userId = localStorage.getItem("userId");
      const organization_id = localStorage.getItem("organizationId");

      // Prepare the base payload
      const payload = {
        modelName: "supplier_vendor_masters",
        schema: schema,
        inputData: {
          organization_id: organization_id,
          type: formData.type === "Supplier" ? "Supplier" : "Vendor",
          reference_type_id: formData.supplier_type || null, // supplier_type becomes reference_type_id
          reference_name: formData.type === "Supplier" ? formData.name : formData.name,
          primary_contact_person: formData.contact_person,
          primary_contact_number: formData.contact_number,
          primary_contact_email: formData.email,
          primary_contact_person_designation: formData.designation,
          company_name: formData.company_name,
          gst_number: formData.GST_number,
          pan_number: formData.pan_number,
          country_id: formData.country,
          state_id: formData.state,
          city_id: formData.city,
          pincode: formData.pincode,
          address: formData.address,
          is_active: formData.is_active ? "Active" : "Inactive",
          supply_all_items: formData.supply_all_items,
          created_by: userId,
          updated_by: userId,
          // Initialize arrays that will be populated below
          supplier_vendor_attachments: attachments
            .filter(att => att.name || att.attachments || att.path) // Include attachments with name, file, or path
            .map(att => ({
              ...(att.id && { id: att.id }), // Include ID if it exists
              attachment_name: att.name,
              attachments: [
                {
                  title: att.title || "",
                  path: att.path || "",
                  is_active: att.is_active || "Active"
                }
              ],
              is_active: att.is_active || "Active"
            })),
          supplier_contact_details: formData.type === "Supplier" ? contactDetails.map(contact => ({
            ...(contact.id && { id: contact.id }),
            name: contact.name,
            designation_id: contact.designation,
            email: contact.email,
            contact_number: contact.contact_number,
            is_active: "Active"
          })) : null,
          supplier_item_details: formData.type === "Supplier" ? supplyItems.map(item => ({
            ...(item.id && { id: item.id }),
            item_category_id: item.item_category,
            item_id: item.item,
            rate: item.rate || null, // Add rate
            discount: item.discount || null, // Add discount
            lead_times: item.lead_time || null,
            is_active: "Active"
          })) : null,
        },
        relation: [
          {
            modelName: "supplier_vendor_attachments",
            moduleAs: "supplier_vendor_attachments"
          },
          {
            modelName: "supplier_contact_details",
            moduleAs: "supplier_contact_details"
          },
          {
            modelName: "supplier_item_details",
            moduleAs: "supplier_item_details"
          }
        ]
      };

      if (id) {
        payload.id = parseInt(id);
      }
      // console.log("SupplierFormdata",payload);
      // return false;
      const response = await saveRecords(payload, "/updaterelationaldata");

      if (response?.code === 0) {
        await showAlert({
          title: "Error",
          message: response?.message || "Validation error occurred!",
          icon: "error",
          confirmText: "OK",
        });
        return;
      }

      await showAlert({
        title: "Success",
        message: `${formData.type == "Supplier" ? "Supplier" : "Vendor"} ${id ? "updated" : "created"} successfully!`,
        icon: "success",
        confirmText: "",
        cancelText: "",
      });

      navigate("/supplier-vendor-masters");
    } catch (error) {
      await showAlert({
        title: "Error",
        message: "Something went wrong. Please try again.",
        icon: "error",
        confirmText: "OK",
      });
    } finally {
      setSubmitLoading(false);
    }
  };
  console.log('attachments', attachments);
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

              {/* Type Selection */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label custom-label">
                    Type <span className="text-danger">*</span>
                  </label>

                  <div className={`d-flex gap-3 ${errors?.type ? "is-invalid" : ""}`}>
                    {typeOptions.map(option => (
                      <div key={option.value} className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          id={option.value}
                          name="type"
                          value={option.value}
                          checked={type?.value === option.value}
                          onChange={() => handleTypeChange(option)}
                          disabled={!!id}
                        />
                        <label className="form-check-label" htmlFor={option.value}>
                          {option.label}
                        </label>
                      </div>
                    ))}
                  </div>
                  <div className="custom-error-message">
                    {errors.type && <div className="text-danger">{errors.type}</div>}
                  </div>
                </div>
              </div>

              {type && (
                <div className="row g-3">
                  {/* Left Column */}
                  <div className="col-12 col-md-6">
                    <div className="mb-3">
                      <label className="form-label custom-label">
                        Company Name <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        name="company_name"
                        placeholder="Enter Company Name"
                        className={`form-control font-size-13 ${errors?.company_name ? "is-invalid" : ""
                          }`}
                        value={formData?.company_name}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.company_name && (
                          <div className="text-danger">{errors?.company_name}</div>
                        )}
                      </div>
                    </div>

                    {/* Supplier-specific fields */}
                    {type.value === "Supplier" && (
                      <div className="mb-3">
                        <label className="form-label custom-label">
                          Supplier Type <span className="text-danger">*</span>
                        </label>
                        <Select
                          className={`font-size-13 ${errors?.supplier_type ? "is-invalid" : ""
                            }`}
                          options={supplierTypeOptions}
                          value={supplierTypeOptions.find(
                            (opt) => opt.value === formData.supplier_type
                          )}
                          onChange={(option) =>
                            handleSelectChange("supplier_type", option)
                          }
                          placeholder="Select Supplier Type"
                          isSearchable
                          menuPortalTarget={document.body}
                          styles={{
                            control: (base) => ({
                              ...base,
                              minHeight: "32px",
                              height: "32px",
                              borderRadius: "0.375rem",
                              marginTop: "1px",
                              borderColor: errors?.supplier_type
                                ? "#dee2e6"
                                : base.borderColor,
                              boxShadow: errors?.supplier_type
                                ? "0 0 0 0.5px red"
                                : base.boxShadow,
                              "&:hover": {
                                borderColor: errors?.supplier_type
                                  ? "#dee2e6"
                                  : base.borderColor,
                              },
                            }),
                            valueContainer: (base) => ({
                              ...base,
                              height: "32px",
                              padding: "0 8px",
                            }),
                          }}
                        />
                        <div className="custom-error-message">
                          {errors?.supplier_type && (
                            <div className="text-danger">
                              {errors?.supplier_type}
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="mb-3">
                      <label className="form-label custom-label">
                        {type.value === "Supplier" ? "Supplier Name" : "Vendor Name"} <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder={`Enter ${type.value === "Supplier" ? "Supplier Name" : "Vendor Name"}`}
                        className={`form-control font-size-13 ${errors?.name ? "is-invalid" : ""
                          }`}
                        value={formData?.name}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.name && (
                          <div className="text-danger">
                            {errors?.name}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label custom-label">
                        Contact Person 
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <input
                        type="text"
                        name="contact_person"
                        placeholder="Enter Contact Person"
                        className={`form-control font-size-13 ${errors?.contact_person ? "is-invalid" : ""
                          }`}
                        value={formData?.contact_person}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.contact_person && (
                          <div className="text-danger">
                            {errors?.contact_person}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label custom-label">
                        Email 
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        className={`form-control font-size-13 ${errors?.email ? "is-invalid" : ""
                          }`}
                        value={formData?.email}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.email && (
                          <div className="text-danger">
                            {errors?.email}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label custom-label">
                        GST Number 
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <input
                        type="text"
                        name="GST_number"
                        placeholder="Enter GST Number"
                        className={`form-control font-size-13 ${errors?.GST_number ? "is-invalid" : ""
                          }`}
                        value={formData?.GST_number}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.GST_number && (
                          <div className="text-danger">{errors?.GST_number}</div>
                        )}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label custom-label">
                        PAN Number 
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <input
                        type="text"
                        name="pan_number"
                        placeholder="Enter PAN Number"
                        className={`form-control font-size-13 ${errors?.pan_number ? "is-invalid" : ""
                          }`}
                        value={formData?.pan_number}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.pan_number && (
                          <div className="text-danger">{errors?.pan_number}</div>
                        )}
                      </div>
                    </div>

                    <div className="d-flex align-items-center">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          name="is_active"
                          type="checkbox"
                          checked={formData?.is_active}
                          onChange={handleChange}
                        />
                      </div>
                      <label className="form-label me-2 custom-label">Status</label>
                    </div>
                    <div className="d-flex align-items-center">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          name="supply_all_items"
                          type="checkbox"
                          checked={formData?.supply_all_items}
                          onChange={handleChange}
                        />
                      </div>
                      <label className="form-label me-2 custom-label">Is Supply All Items</label>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="col-12 col-md-6">
                    <div className="mb-3">
                      <label className="form-label custom-label">
                        Designation 
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <Select
                        className={`font-size-13 ${errors?.designation ? "is-invalid" : ""}`}
                        options={designationOptions}
                        value={formData.designation ?
                          designationOptions.find(opt => opt.value === formData.designation) :
                          null} // Explicitly set to null when no value
                        onChange={(option) => handleSelectChange("designation", option)}
                        placeholder="Select Designation"
                        isSearchable
                        menuPortalTarget={document.body}
                        styles={{
                          control: (base) => ({
                            ...base,
                            minHeight: "32px",
                            height: "32px",
                            borderRadius: "0.375rem",
                            marginTop: "1px",
                            borderColor: errors?.designation
                              ? "#dee2e6"
                              : base.borderColor,
                            boxShadow: errors?.designation
                              ? "0 0 0 0.5px red"
                              : base.boxShadow,
                            "&:hover": {
                              borderColor: errors?.designation
                                ? "#dee2e6"
                                : base.borderColor,
                            },
                          }),
                          valueContainer: (base) => ({
                            ...base,
                            height: "32px",
                            padding: "0 8px",
                          }),
                        }}
                      />
                      <div className="custom-error-message">
                        {errors?.designation && (
                          <div className="text-danger">{errors?.designation}</div>
                        )}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label custom-label">
                        Contact Number 
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <input
                        type="tel"
                        name="contact_number"
                        placeholder="Enter Contact Number"
                        className={`form-control font-size-13 ${errors?.contact_number ? "is-invalid" : ""
                          }`}
                        value={formData?.contact_number}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.contact_number && (
                          <div className="text-danger">
                            {errors?.contact_number}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label custom-label">
                        Country 
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <Select
                        className={`font-size-13 ${errors?.country ? "is-invalid" : ""}`}
                        options={countryOptions}
                        value={countrySelect}
                        onChange={handleCountrySelect}
                        placeholder="Select Country"
                        isSearchable
                        menuPortalTarget={document.body}
                        styles={{
                          control: (base) => ({
                            ...base,
                            minHeight: "32px",
                            height: "32px",
                            borderRadius: "0.375rem",
                            marginTop: "1px",
                            borderColor: errors?.country
                              ? "#dee2e6"
                              : base.borderColor,
                            boxShadow: errors?.country
                              ? "0 0 0 0.5px red"
                              : base.boxShadow,
                            "&:hover": {
                              borderColor: errors?.country
                                ? "#dee2e6"
                                : base.borderColor,
                            },
                          }),
                          valueContainer: (base) => ({
                            ...base,
                            height: "32px",
                            padding: "0 8px",
                          }),
                        }}
                      />
                      <div className="custom-error-message">
                        {errors?.country && (
                          <div className="text-danger">{errors?.country}</div>
                        )}
                      </div>
                    </div>

                    {/* State Dropdown */}
                    <div className="mb-3">
                      <label className="form-label custom-label">
                        State 
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <Select
                        className={`font-size-13 ${errors?.state ? "is-invalid" : ""}`}
                        options={stateOptions}
                        value={stateSelect}
                        onChange={handleStateSelect}
                        placeholder="Select State"
                        isSearchable
                        // isDisabled={!formData.country}
                        menuPortalTarget={document.body}
                        styles={{
                          control: (base) => ({
                            ...base,
                            minHeight: "32px",
                            height: "32px",
                            borderRadius: "0.375rem",
                            marginTop: "1px",
                            borderColor: errors?.state
                              ? "#dee2e6"
                              : base.borderColor,
                            boxShadow: errors?.state
                              ? "0 0 0 0.5px red"
                              : base.boxShadow,
                            "&:hover": {
                              borderColor: errors?.state
                                ? "#dee2e6"
                                : base.borderColor,
                            },
                          }),
                          valueContainer: (base) => ({
                            ...base,
                            height: "32px",
                            padding: "0 8px",
                          }),
                        }}
                      />
                      <div className="custom-error-message">
                        {errors?.state && (
                          <div className="text-danger">{errors?.state}</div>
                        )}
                      </div>
                    </div>

                    {/* City Dropdown */}
                    <div className="mb-3">
                      <label className="form-label custom-label">
                        City
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <Select
                        className={`font-size-13 ${errors?.city ? "is-invalid" : ""}`}
                        options={cityOptions}
                        value={citySelect}
                        onChange={handleCitySelect}
                        placeholder="Select City"
                        isSearchable
                        // isDisabled={!formData.state}
                        menuPortalTarget={document.body}
                        styles={{
                          control: (base) => ({
                            ...base,
                            minHeight: "32px",
                            height: "32px",
                            borderRadius: "0.375rem",
                            marginTop: "1px",
                            borderColor: errors?.city
                              ? "#dee2e6"
                              : base.borderColor,
                            boxShadow: errors?.city
                              ? "0 0 0 0.5px red"
                              : base.boxShadow,
                            "&:hover": {
                              borderColor: errors?.city
                                ? "#dee2e6"
                                : base.borderColor,
                            },
                          }),
                          valueContainer: (base) => ({
                            ...base,
                            height: "32px",
                            padding: "0 8px",
                          }),
                        }}
                      />
                      <div className="custom-error-message">
                        {errors?.city && (
                          <div className="text-danger">{errors?.city}</div>
                        )}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label custom-label">
                        Pincode 
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        placeholder="Enter Pincode"
                        className={`form-control font-size-13 ${errors?.pincode ? "is-invalid" : ""
                          }`}
                        value={formData?.pincode}
                        onChange={handleChange}
                      />
                      <div className="custom-error-message">
                        {errors?.pincode && (
                          <div className="text-danger">{errors?.pincode}</div>
                        )}
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label custom-label">
                        Address
                        {/* <span className="text-danger">*</span> */}
                      </label>
                      <textarea
                        name="address"
                        placeholder="Enter Address"
                        className={`form-control font-size-13 ${errors?.address ? "is-invalid" : ""
                          }`}
                        value={formData?.address}
                        onChange={handleChange}
                        rows="3"
                      />
                      <div className="custom-error-message">
                        {errors?.address && (
                          <div className="text-danger">{errors?.address}</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Attachments Section */}
              {type && (
                <div className="mt-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>Attachment Details</h5>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={addAttachment}
                    >
                      Add
                    </button>
                  </div>

                  <div className="table-responsive">
                    <table className="table table-bordered">
                      <thead>
                        <tr>
                          <th className="text-muted">Sr.No</th>
                          <th className="text-muted">Attachment Name</th>
                          <th className="text-muted">Upload File</th>
                          <th className="text-muted">Preview</th>
                          <th className="text-muted">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {attachments.map((attachment, index) => (
                          <tr key={index}>
                            <td>{index + 1}</td>
                            <td>
                              <input
                                type="text"
                                className="form-control form-control-sm"
                                value={attachment.name}
                                onChange={(e) =>
                                  handleAttachmentChange(
                                    index,
                                    "name",
                                    e.target.value
                                  )
                                }
                                placeholder="Enter name"
                              />
                            </td>
                            <td>
                              <input
                                type="file"
                                ref={fileInputRef}
                                className="form-control form-control-sm"
                                onChange={(e) => handleFileUpload(index, e)}
                              />
                            </td>

                            <td>
                              {uploading && (
                                <div style={{ width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                  <div className="spinner-border spinner-border-sm text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                  </div>
                                </div>
                              )}
                              {attachment.preview && (() => {
                                const filePath = `${baseURL}${attachment.preview}`;
                                const lowerPath = attachment.preview.toLowerCase();

                                const isPDF = lowerPath.endsWith(".pdf") || lowerPath.includes("pdf");
                                const isExcel =
                                  lowerPath.includes("vnd.ms-excel") ||
                                  lowerPath.includes("vnd.openxmlformats-officedocument.spreadsheetml.sheet");

                                const pdfThumbnail = "/assets/pdf-format-file-template-your-design_97886-11001.jpg";
                                const excelThumbnail = "/assets/Microsoft_Office_Excel_Logo_512px.png";

                                const thumbnail = isPDF
                                  ? pdfThumbnail
                                  : isExcel
                                    ? excelThumbnail
                                    : filePath;

                                return (
                                  <img
                                    src={thumbnail}
                                    alt="File"
                                    width={45}
                                    height={55}
                                    style={{ objectFit: "cover", cursor: "pointer" }}
                                    onClick={() => window.open(filePath, "_blank", "noopener,noreferrer")}
                                  />
                                );
                              })()}
                            </td>
                            <td>

                              <Trash2
                                className={`custom-icon text-danger`}
                                onClick={() => removeAttachment(index)}
                                style={{
                                  cursor: "pointer",
                                }}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {type?.value === "Supplier" && (
                <>
                  {/* Contact Details Section */}
                  <div className="mt-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5>Contact Details</h5>
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={addContactDetail}
                      >
                        Add
                      </button>
                    </div>

                    <div className="table-responsive" style={{ overflow: "auto", overflowX: "auto" }}>
                      <table className="table table-bordered">
                        <thead>
                          <tr>
                            <th className="text-muted">Sr.No</th>
                            <th className="text-muted">Name</th>
                            <th className="text-muted">Designation</th>
                            <th className="text-muted">Email</th>
                            <th className="text-muted">Contact Number</th>
                            <th className="text-muted">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {contactDetails.map((contact, index) => (
                            <tr key={`contact-${index}`}>
                              <td>{index + 1}</td>
                              <td>
                                <input
                                  type="text"
                                  className="form-control form-control-sm"
                                  value={contact.name}
                                  onChange={(e) =>
                                    handleContactDetailChange(index, "name", e.target.value)
                                  }
                                  placeholder="Enter name"
                                />
                              </td>
                              <td>
                                <Select
                                  className="font-size-13"
                                  options={designationOptions}
                                   value={contact.designation ? 
      designationOptions.find(opt => opt.value === contact.designation) : 
      null
    }
    onChange={(option) =>
      handleContactDetailChange(index, "designation", option?.value || null)
    }
                                  placeholder="Select Designation"
                                  isSearchable
                                  menuPortalTarget={document.body}
                                  // styles={{
                                  //   control: (base) => ({
                                  //     ...base,
                                  //     minHeight: "32px",
                                  //     height: "32px",
                                  //   }),
                                  //   valueContainer: (base) => ({
                                  //     ...base,
                                  //     height: "32px",
                                  //     padding: "0 8px",
                                  //   }),
                                  // }}
                                  styles={{
                                    control: (base) => ({
                                      ...base,
                                      minHeight: "32px",
                                      height: "32px",
                                      borderRadius: "0.375rem",
                                      marginTop: "1px",
                                      minWidth: "180px" // Set minimum width
                                    }),
                                    singleValue: (base) => ({
                                      ...base,
                                      maxWidth: "calc(100% - 20px)", // Allow space for clear icon
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                      display: "block"
                                    }),
                                    valueContainer: (base) => ({
                                      ...base,
                                      height: "32px",
                                      display: "flex",
                                      alignItems: "center",
                                    }),
                                    indicatorsContainer: (base) => ({
                                      ...base,
                                      height: "32px",
                                      display: "flex",
                                      alignItems: "center",
                                    }),
                                    menu: (base) => ({
                                      ...base,
                                      minWidth: "100%",
                                      width: "auto"
                                    }),
                                    menuPortal: base => ({ ...base, zIndex: 9999 })

                                  }}
                                />
                              </td>
                              <td>
                                <input
                                  type="email"
                                  className="form-control form-control-sm"
                                  value={contact.email}
                                  onChange={(e) =>
                                    handleContactDetailChange(index, "email", e.target.value)
                                  }
                                  placeholder="Enter email"
                                />
                              </td>
                              <td>
                                <input
                                  type="tel"
                                  className="form-control form-control-sm"
                                  value={contact.contact_number}
                                  onChange={(e) =>
                                    handleContactDetailChange(index, "contact_number", e.target.value)
                                  }
                                  placeholder="Enter contact number"
                                />
                              </td>
                              <td>
                                <Trash2
                                  className={`custom-icon text-danger`}
                                  onClick={() => removeContactDetail(index)}
                                  style={{
                                    cursor: "pointer",
                                  }}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Supply Item Details Section */}
                  <div className="mt-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5>Supply Item Details</h5>
                      <div className="d-flex gap-2">
                       <div style={{ minWidth: "250px" }}>
        <Select
          className="font-size-13"
          options={itemCodeOptions}
          value={itemCodeSelect}
          onChange={handleItemCodeSelect}
          placeholder="Select Item Code / Name"
          isSearchable
          isClearable
          menuPortalTarget={document.body}
          styles={{
            control: (base) => ({
              ...base,
              minHeight: "32px",
              height: "32px",
              borderRadius: "0.375rem",
            }),
            valueContainer: (base) => ({
              ...base,
              height: "32px",
              display: "flex",
              alignItems: "center",
            }),
            indicatorsContainer: (base) => ({
              ...base,
              height: "32px",
              display: "flex",
              alignItems: "center",
            }),
          }}
        />
      </div>
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={addSupplyItem}
                      >
                        Add
                      </button>
                      </div>
                    </div>

                    <div className="table-responsive">
                      <table className="table table-bordered">
                        <thead>
                          <tr>
                          <th className="text-muted" style={{ width: "5%" }}>Sr.No</th>
                          <th className="text-muted" style={{ width: "25%" }}>Item Category</th>
                          <th className="text-muted" style={{ width: "25%" }}>Item</th>
                          <th className="text-muted" style={{ width: "10%" }}>Rate</th>
                          <th className="text-muted" style={{ width: "10%" }}>Discount (%)</th>
                           <th className="text-muted" style={{ width: "10%" }}>Lead Time (days)</th>
                          <th className="text-muted" style={{ width: "10%" }}>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {supplyItems.map((item, index) => (
                            <tr key={`item-${index}`}>
                              <td>{index + 1}</td>
                              <td>
                                <Select
                                  className="font-size-13"
                                  options={itemCategoryOptions}
                                   value={item.item_category ? 
      itemCategoryOptions.find(opt => opt.value === item.item_category) : 
      null
    }
    onChange={(option) =>
      handleSupplyItemChange(index, "item_category", option?.value || null)
    }
                                  placeholder="Select Category"
                                  isSearchable
                                  menuPortalTarget={document.body}
                                  // styles={{
                                  //   control: (base) => ({
                                  //     ...base,
                                  //     minHeight: "32px",
                                  //     height: "32px",
                                  //   }),
                                  //   valueContainer: (base) => ({
                                  //     ...base,
                                  //     height: "32px",
                                  //     padding: "0 8px",
                                  //   }),
                                  // }}
                                  styles={{
                                    control: (base) => ({
                                      ...base,
                                      minHeight: "32px",
                                      height: "32px",
                                      borderRadius: "0.375rem",
                                      marginTop: "1px",
                                      minWidth: "180px" // Set minimum width
                                    }),
                                    singleValue: (base) => ({
                                      ...base,
                                      maxWidth: "calc(100% - 20px)", // Allow space for clear icon
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                      display: "block"
                                    }),
                                    valueContainer: (base) => ({
                                      ...base,
                                      height: "32px",
                                      display: "flex",
                                      alignItems: "center",
                                    }),
                                    indicatorsContainer: (base) => ({
                                      ...base,
                                      height: "32px",
                                      display: "flex",
                                      alignItems: "center",
                                    }),
                                    menu: (base) => ({
                                      ...base,
                                      minWidth: "100%",
                                      width: "auto"
                                    }),
                                    menuPortal: base => ({ ...base, zIndex: 9999 })

                                  }}
                                />
                              </td>
                              <td>
                                <Select
                                  className="font-size-13"
                                  options={item.itemOptions || []}
                                  value={(item.itemOptions || []).find(opt => opt.value === item.item) || null}
                                  onChange={(option) =>
                                    handleSupplyItemChange(index, "item", option?.value)
                                  }
                                  placeholder="Select Item"
                                  isSearchable
                                  menuPortalTarget={document.body}
                                  styles={{
                                    control: (base) => ({
                                      ...base,
                                      minHeight: "32px",
                                      height: "32px",
                                      borderRadius: "0.375rem",
                                      marginTop: "1px",
                                      minWidth: "180px" // Set minimum width
                                    }),
                                    singleValue: (base) => ({
                                      ...base,
                                      maxWidth: "calc(100% - 20px)", // Allow space for clear icon
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                      display: "block"
                                    }),
                                    valueContainer: (base) => ({
                                      ...base,
                                      height: "32px",
                                      display: "flex",
                                      alignItems: "center",
                                    }),
                                    indicatorsContainer: (base) => ({
                                      ...base,
                                      height: "32px",
                                      display: "flex",
                                      alignItems: "center",
                                    }),
                                    menu: (base) => ({
                                      ...base,
                                      minWidth: "100%",
                                      width: "auto"
                                    }),
                                    menuPortal: base => ({ ...base, zIndex: 9999 })

                                  }}
                                />
                              </td>
                               <td>
              <input
                type="number"
                className="form-control form-control-sm"
                value={item.rate}
                min="0"
                //step="0.01"
                onChange={(e) =>
                  handleSupplyItemChange(index, "rate", e.target.value)
                }
                placeholder="Enter rate"
              />
            </td>
            <td>
              <input
                type="number"
                className="form-control form-control-sm"
                value={item.discount}
                min="0"
                max="100"
                //step="0.01"
                onChange={(e) =>
                  handleSupplyItemChange(index, "discount", e.target.value)
                }
                placeholder="Enter discount"
              />
            </td>
                              <td>
                                <input
                                  type="number"
                                  className="form-control form-control-sm"
                                  value={item.lead_time}
                                  min="0"
                                  onChange={(e) =>
                                    handleSupplyItemChange(index, "lead_time", e.target.value)
                                  }
                                  placeholder="Enter lead time"
                                />
                              </td>
                              <td>
                                <Trash2
                                  className={`custom-icon text-danger`}
                                  onClick={() => removeSupplyItem(index)}
                                  style={{
                                    cursor: "pointer",
                                  }}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {/* Status and Buttons */}
              <div className="row mt-3">
                <div className="col-12 d-flex justify-content-between align-items-center">
                  <div className="d-flex gap-3">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      style={{ width: "100px", fontSize: "13px" }}
                      disabled={!type}
                    >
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
                      onClick={() => navigate("/supplier-vendor-masters")}
                      className="btn btn-secondary"
                      style={{ width: "100px", fontSize: "13px" }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateSupplierVendor;