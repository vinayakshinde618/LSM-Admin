import {
  required,
  isAlphabet,
  isEmail,
  minLength,
  isMobileNumber,
  handleKeyPress,
  isAlphanumeric,
  maxLength,
  isNumber,
  isAlphanumericWithHyphens,
  isNumberWithDot,
  isGSTIN,
  isPhoneNumber,
  requiredArray,
  validateTime,
  isNumberEqualToZeroWithDot,
} from "./Rules";

export { handleKeyPress };

const fieldLabels = {
  //Authontication
  username: "Username",
  password: "Password",

  //ADMINISTRATOR
  // Branch Master
  branch_name: "Branch",

  // Branch Master
  branch_name: "Branch",

  // Privacy and Policy
  privacy_and_policy: "Privacy Policy",

  //USER FORM
  // Role Master
  role_name: "Role",

  // User Master
  role_id: "Role",
  branch_id: "Branch",
  first_name: "First name",
  last_name: "Last name",
  email_id: "Email",
  username: "Username",
  mobile_number: "Mobile number",
  password: "Password",

  // Country Master
  country_name: "Country",

  // State Master
  state_name: "State",
  country_id: "Country",
  state_code: "State Code",

  // City Master
  city_name: "City",
  state_id: "State",
  country_id: "Country",
  pin_code: "Pincode",

  //MACHINE FORM
  // Machine Master
  amc_cost: "AMC cost",
  purchase_cost: "Purchase cost",
  machine_name: "Machine name",
  machine_make: "Machine make",
  machine_model: "Machine model",
  serial_number: "Machine serial number",
  manufacturing_date: "Manufacturing date",
  installation_date: "Installation date",
  warranty_amc_from_date: "Warranty AMC from date",
  warranty_amc_to_date: "Warranty AMC to date",
  amc_vendor: "AMC vendor",
  capacity: "Machine Capacity",

  // Operation Type Master
  operation_type: "Operation type",

  // Operation Master
  operation_type: "Operation type",
  operation_name: "Operation name",

  //QUALITY ASSURANCE FORM
  // QA Checklist Type
  qa_checklist_type_name: "Checklist type",

  // QA Checklist
  qachecklistType: "Checklist type",
  qa_checklist_name: "Checklist",

  // Machine Operation Mapping
  machineName: "Machine",
  operationName: "Operation",
  hourly_rate: "Machine hourly rate",

  //ITEM MANAGEMENT
  // Category Master
  item_category_name: "Item category",
  in_house_production: "Production type",
  // Item Master
  itemCategory: "Item category",
  item_name: "Item name",
  item_number: "Item number",
  material: "Material",
  item_code: "Item code",
  hsn_code: "HSN code",
  drawing_no: "Drawing number",
  unit_price_buy: "Unit price buy",
  unit_price_sell: "Unit price sell",
  volume: "Volume",
  length: "Length",
  width: "Width",
  uom_id: "UOM",
  dimention_uom_id: "Dimention uom",
  weight_uom_id: "Weight uom",
  height: "Height",
  weight: "Weight",
  minimum_stock_qty: "Minimum stock qty",
  maximum_stock_qty: "Maximum stock qty",

  // BOM Item
  bomItem: "Item name",
  item_number: "Item number",
  item_code: "Item code",
  hsn_code: "HSN code",
  category_id: "Category",
  material_id: "Material",
  documents: "Document",
  quantity: "Quantity",
  unit_price_buy: "Unit price buy",
  unit_price_sell: "Unit price sell",
  uom_id: "UOM",
  length: "Length",
  height: "Height",
  width: "Width",
  volume: "Volume",
  minimum_stock_qty: "Minimum stock qty",
  maximum_stock_qty: "Maximum stock qty",
  dimension_uom_id: "Dimention uom",
  weight: "Weight",
  weight_uom_id: "Weight uom",
  utilization_uom_id: "Utilization UOM",
  purchase_uom_id: "Purchase UOM",
  conversion_factor: "Conversion Factor",

  // Item Design Document Master
  itemName: "Item",
  title: "Title",

  // UOM Master
  uom_name: "UOM",
  uom_type: "UOM type",

  // Materail Master
  name: "Materail",

  // CLIENT FORM
  client_name: "Customer name",
  GSTIN_number: "GSTIN number",
  customer_code: "Customer code",
  address: "Address",
  contact_person_name: "Contact person name",
  contact_person_mobile_number: "Contact person mobile number",
  contact_person_email: "Contact person email",
  country: "Country",
  state: "State",
  city: "City",
  pincode: "Pincode",
  phone_number: "Phone number",
  mobile_number: "Mobile number",
  email_id: "Email",

  // WORK ORDER FORM
  // Create
  client_id: "Client",
  branch_id: "Branch",
  order_number: "Order no",
  order_date: "Order date",
  delivery_date: "Delivery date",
  quantity: "Quantity",
  unit_price: "Unit rate",
  item_category_id: "Item category",
  item_id: "Item",

  // View
  operation_id: "Operation",
  estimated_setup_time: "Setup time",
  estimated_time: "Estimated time",
  sequence_no: "Sequence no",

  qa_checklist_type_id: "QA checklist type",
  qa_checklist_id: "QA checklist",

  //Designation
  designation_name: "Designation",

  //Machine Maintenance
  type: "Type",
  machine: "Machine",
  date: "Date",
  start_time: "Start Time",
  duration_hours: "Duration",

  //Bom Operation Mapping
  bom: "Item",
  operation: "Operation",

  //Enquiry Create
  customer_id: "Customer Name",
  contact_person: "Contact Person Name",
  customer_contact: "Contact Number",
  branch_id: "Branch",
  priority: "Priority",
  source: "Source",
  enquiry_date: "Enquiry Date",
  expected_conversion_date: "Expected Conversion Date",
  opportunity_value: "Opportunity Value",
  enquiry_description: "Enquiry Description",
  business_unit_id: "Business Unit",
  email_id: "E-Mail",
  enquiry_id: "Enquiry",
  //Job Work
  branch_id: "Branch",
  vendor_id: "Vendor",
  tax_id: "Tax",
  date: "Date",
  batch_no: "Batch No",
  rate: "Rate",
  operations: "Operation",
  //Gate Outward
  job_work_id: "Job Work Number",
  vehicle_no: "Vehicle No",
  transport_mode: "Transport Mode",
  driver_name: "Driver Name",
  //Gate Inward
  job_work_id: "Job Work Number",
  vendor_id: "Vendor",
  branch_id: "Branch",
  // Inward Inspection
  job_work_id: "Job Work Number",
  vendor_id: "Vendor",
  branch_id: "Branch",
  grn_number_id: "GRN Number",
  //Warehouse master
  warehouse_name: "Warehouse Name",
  //PO Create
  poDate: "PO Date",
  gst: "GST Number",
  deliveryAddress: "Delivery Address",
  supplier: "Supplier",
  //PO Inward
  supplier_id: "Supplier",
  po_ids: "PO Number",
  receiver_name: "Receiver Name",
  delivery_vehicle_number: "Delivery Vehicle",
  driver_name: "Driver Name",
  //material_received_date: "Material received date",
  warehouse_id: "Warehouse",
  bill_number: "Bill Number",
  bill_date: "Bill date",
  grn_date: "GRN Date",
  grn_numbers: "GRN Number",
  reason_name: "Reason",
  //intergodown transfer
  from_branch: "From Branch",
  to_branch: "To Branch",
  from_warehouse: "From Warehouse",
  transfer_date: "Transfer Date",
  po_ids: "PO Number",
  gate_entry_no: "Gate Entry Number",
  gate_entry_type_id: "Gate Entry Type",
  type: "Type",
  batch_numbers: "Batch Number",
  job_card_number: "Job Card Number",
};

const validationRules = {
  // Authontication
  Login: {
    username: [required],
    password: [required, minLength(4)],
  },

  // Administrator Master
  BranchCreate: {
    branch_name: [required, isAlphabet, maxLength(50)],
    country: [required],
    state: [required],
    city: [required],
  },

  PrivacyPolicyCreate: {
    // privacy_and_policy: [required],
  },

  TermsAndConditionCreate: {
    branch_id: [required],
    // term_and_condition: [required],
  },

  // User Master
  RoleCreate: {
    role_name: [required, isAlphabet, maxLength(50)],
  },

  DesignationCreate: {
    designation_name: [required, isAlphabet, maxLength(50)],
  },
  ReasonCreate: {
    reason_name: [required, isAlphabet, maxLength(50)],
  },

  UserCreate: {
    role_id: [required],
    name: [required, isAlphabet, maxLength(50)],
    email_id: [required, isEmail, maxLength(50)],
    username: [required,maxLength(50)],
    mobile_number: [required, isMobileNumber],
    //password: [required, minLength(4), maxLength(10)],
  },

  StudentCreate: {
    branch_id: [required],
    floor_id: [required],
    student_code: [required],
    full_name: [required],
    mobile_number: [required, isMobileNumber],
    email_id: [required, isEmail],
    gender: [required],
    status: [required]
  },


  CountryCreate: {
    country_name: [required, isAlphabet, maxLength(50)],
  },

  StateCreate: {
    state_name: [required, isAlphabet, maxLength(50)],
    country_id: [required],
    state_code: [required, maxLength(50)],
  },

  CityCreate: {
    city_name: [required, isAlphabet, maxLength(50)],
    state_id: [required],
    country_id: [required],
    pin_code:[required, isNumber, maxLength(6)],
  },

  // Machine & Operation Master
  MachineCreate: {
    machine_name: [required, isAlphanumericWithHyphens, maxLength(50)],
    machine_make: [required, isAlphanumericWithHyphens, maxLength(50)],
    machine_model: [required, isAlphanumericWithHyphens, maxLength(50)],
    serial_number: [required, isAlphanumericWithHyphens, maxLength(50)],
    // purchase_cost: [required, isNumberWithDot, maxLength(9)],
    // amc_cost: [required, isNumberWithDot, maxLength(9)],
    // amc_vendor: [required, isAlphanumericWithHyphens, maxLength(50)],
    // manufacturing_date: [required],
    // installation_date: [required],
    // warranty_amc_from_date: [required],
    // warranty_amc_to_date: [required],
    capacity: [required, isNumberWithDot, maxLength(9)],
  },
  MachineMaintenanceCreate: {
    type: [required],
    machine: [required],
    date: [required],
    start_time: [required],
    duration_hours: [required, isNumber, maxLength(3)],
  },

  OperationTypeCreate: {
    operation_type: [required, isAlphanumericWithHyphens, maxLength(50)],
  },

  OperationCreate: {
    operation_type: [required],
    operation_name: [required, isAlphanumericWithHyphens, maxLength(50)],
  },
  GateEntryCreate: {
    type: [required, isAlphabet, maxLength(50)],
  },

  MachineOperationMappingCreate: {
    machineName: [required],
    operationName: [required],
    hourly_rate: [required, isNumber, maxLength(18)],
  },
  BomOperationMappingCreate: {
    bom: [required],
    operation: [required],
    estimated_setup_time: [validateTime],
    estimated_time: [validateTime],
    sequence_no: [required, isNumber, maxLength(9)],
  },

  // Quality Assurance Master
  QualityChecklistTypeCreate: {
    qa_checklist_type_name: [
      required,
      isAlphanumericWithHyphens,
      maxLength(50),
    ],
  },

  QualityChecklistCreate: {
    qachecklistType: [required],
    qa_checklist_name: [required, isAlphanumericWithHyphens, maxLength(50)],
  },

  // Item Master
  CategoryCreate: {
    item_category_name: [required, isAlphanumeric, maxLength(50)],
    in_house_production: [required],
  },

  ItemCreate: {
    itemCategory: [required],
    item_name: [required],
    // item_number: [required, isAlphanumericWithHyphens, maxLength(50)],
    item_code: [required],
    hsn_code: [required,minLength(6), maxLength(8)],
    // drawing_no: [required, isAlphanumericWithHyphens, maxLength(50)],
    // unit_price_buy: [required, isNumberWithDot, maxLength(9)],
    // unit_price_sell: [required, isNumberWithDot, maxLength(9)],
    // volume: [required, isNumberWithDot, maxLength(9)],
    // length: [required, isNumberWithDot, maxLength(9)],
    // width: [required, isNumberWithDot, maxLength(9)],
    // height: [required, isNumberWithDot, maxLength(9)],
    // weight: [required, isNumberWithDot, maxLength(9)],
    minimum_stock_qty: [required, isNumberWithDot, maxLength(9)],
    // maximum_stock_qty: [required, isNumberWithDot, maxLength(9)],
    // material: [required],
     uom_id: [required],
    // dimention_uom_id: [required],
    // weight_uom_id: [required],
  },

  BOMCreate: {
    bomItem: [required],
    // item_number: [required, isAlphanumericWithHyphens, maxLength(50)],
    item_code: [required],
    // hsn_code: [required, isAlphanumericWithHyphens, maxLength(50)],
    category_id: [required],
    // material_id: [required],
    // // documents: [required],
    quantity: [required, isNumberWithDot, maxLength(9)],
    // unit_price_buy: [required, isNumberWithDot, maxLength(9)],
    // unit_price_sell: [required, isNumberWithDot, maxLength(9)],
    uom_id: [required],
    // length: [required, isNumberWithDot, maxLength(9)],
    // width: [required, isNumberWithDot, maxLength(9)],
    // height: [required, isNumberWithDot, maxLength(9)],
    // volume: [required, isNumberWithDot, maxLength(9)],
    minimum_stock_qty: [required, isNumberWithDot, maxLength(9)],
    // maximum_stock_qty: [required, isNumberWithDot, maxLength(9)],
    // weight: [required, isNumberWithDot, maxLength(9)],
    // dimension_uom_id: [required],
    // weight_uom_id: [required],
  },
  RawMaterialCreate: {
    bomItem: [required],
    // item_number: [required, isAlphanumericWithHyphens, maxLength(50)],
    item_code: [required],
    // hsn_code: [required, isAlphanumericWithHyphens, maxLength(50)],
    category_id: [required],
    // material_id: [required],
    // // documents: [required],
    quantity: [required, isNumberWithDot, maxLength(9)],
    // unit_price_buy: [required, isNumberWithDot, maxLength(9)],
    // unit_price_sell: [required, isNumberWithDot, maxLength(9)],
    uom_id: [required],
    // length: [required, isNumberWithDot, maxLength(9)],
    // width: [required, isNumberWithDot, maxLength(9)],
    // height: [required, isNumberWithDot, maxLength(9)],
    // volume: [required, isNumberWithDot, maxLength(9)],
    minimum_stock_qty: [required, isNumberWithDot, maxLength(9)],
    // maximum_stock_qty: [required, isNumberWithDot, maxLength(9)],
    // weight: [required, isNumberWithDot, maxLength(9)],
    // dimension_uom_id: [required],
    //weight_uom_id: [required],
    purchase_uom_id: [required],
    utilization_uom_id: [required],
    conversion_factor: [required],
  },

  ItemDesignDocumentCreate: {
    itemName: [required],
    title: [required, isAlphanumericWithHyphens, maxLength(50)],
  },

  UOMCreate: {
    uom_name: [required, isAlphanumericWithHyphens, maxLength(50)],
    uom_type: [required],
  },

  MaterialCreate: {
    name: [required, isAlphanumericWithHyphens, maxLength(50)],
  },

  // Client Master
  ClientCreate: {
    client_name: [required, isAlphanumericWithHyphens, maxLength(50)],
    GSTIN_number: [required, isGSTIN],
    //customer_code: [required, maxLength(50)],
    //address: [required, maxLength(250)],
    // contact_person_name: [required, isAlphabet, maxLength(50)],
    // contact_person_mobile_number: [required, isMobileNumber],
    // contact_person_email: [required, isEmail, maxLength(50)],
    // country: [required],
    // state: [required],
    // city: [required],
    // pincode: [required, isNumber, minLength(6), maxLength(6)],
    // phone_number: [required, isMobileNumber],
    // mobile_number: [required, isMobileNumber],
    // email_id: [required, isEmail, maxLength(50)],
  },

  // Work Order Master
  WorkOrderCreate: {
    client_id: [required],
    branch_id: [required],
    order_number: [required, maxLength(50)],
    order_date: [required],
    delivery_date: [required],
    wo_items: {
      quantity: [required, isNumber, maxLength(9)],
      unit_price: [required, isNumberWithDot, maxLength(9)],
      item_category_id: [required],
      item_id: [required],
      tax_id: [required],
    },
  },

  OrderOperationCreate: {
    operation_id: [required],
    estimated_setup_time: [validateTime],
    estimated_time: [validateTime],
    sequence_no: [required, isNumber, maxLength(9)],
  },

  OrderQAChecklistCreate: {
    qa_checklist_type_id: [required],
    qa_checklist_id: [required],
  },
  EnquiryCreate: {
    customer_id: [required],
    contact_person: [required, isAlphabet, maxLength(50)],
    customer_contact: [required, isMobileNumber],
    branch_id: [required],
    priority: [required],
    source: [required],
    enquiry_date: [required],
    expected_conversion_date: [required],
    opportunity_value: [required],
    // enquiry_description:[required, maxLength(250)],
    business_unit_id: [required],
    email_id: [required, isEmail, maxLength(50)],
  },
  EnquiryFeasibilityCreate: {
    enquiry_id: [required],
  },
  QuotationCreate: {
    client_id: [required],
    branch_id: [required],
    order_number: [required, isAlphanumericWithHyphens, maxLength(50)],
    order_date: [required],
    delivery_date: [required],
    wo_items: {
      quantity: [required, isNumber, maxLength(9)],
      unit_price: [required, isNumber, maxLength(9)],
      item_category_id: [required],
      item_id: [required],
    },
  },
  JobWorkCreate: {
    vendor_id: [required],
    branch_id: [required],
    date: [required],
    tax_id: [required],
    job_work_items: {
      batch_no: [required],
      rate: [required, isNumberEqualToZeroWithDot, maxLength(9)],
      operations: [required],
    },
  },
  JobWorkCreateItems:{
    vendor_id: [required],
    branch_id: [required],
    warehouse_id: [required],
    date: [required],
    tax_id: [required],
  },
  GateOutWardCreate: {
    job_work_id: [required],
    // vehicle_no: [required],
    // transport_mode: [required],
    // driver_name: [required],
  },
  GateInwardCreate: {
    job_work_id: [required],
    vendor_id: [required],
    branch_id: [required],
  },
  InwardInspectionCreate: {
    job_work_id: [required],
    vendor_id: [required],
    branch_id: [required],
    grn_number_id: [required],
  },
  WarehouseCreate: {
    branch_id: [required],
    warehouse_name: [required, isAlphabet, maxLength(50)],
  },
  POCreate: {
    supplier: [required],
    deliveryAddress: [required, maxLength(300)],
    //gst: [required, isAlphanumericWithHyphens, maxLength(50)],
    poDate: [required],
  },
  POInwardGo: {
    supplier_id: [required],
    branch_id: [required],
    po_ids: [requiredArray],
  },
   POInwardGoWithGateEntry: {
    // supplier_id: [required],
    // branch_id: [required],
    po_ids: [requiredArray],
    gate_entry_no: [required],
  },
  POInwardCreate: {
    // receiver_name: [required, isAlphabet, maxLength(50)],
    // delivery_vehicle_number: [required],
    // driver_name: [required, isAlphabet, maxLength(50)],
    //material_received_date: [required],
    warehouse_id: [required],
    //bill_number: [required],
    //  bill_date:[required],
    grn_date: [required],
  },
  gateCreate: {
     branch_id: [required],
        supplier_id: [required],
        po_ids: [requiredArray],
  },
   gateCreateSubmit: {
      branch_id: [required],
        supplier_id: [required],
        po_ids: [requiredArray],
    // receiver_name: [required, isAlphabet, maxLength(50)],
    // delivery_vehicle_number: [required],
    // driver_name: [required, isAlphabet, maxLength(50)],
    // gate_entry_type_id: [required],
  },
  POInwardInspectionCreate: {
    po_ids: [required],
    supplier_id: [required],
    branch_id: [required],
    grn_numbers: [required],
  },
  IntergodownTransferCreate: {
    from_branch: [required],
    to_branch: [required],
    transfer_date: [required],
    from_warehouse: [required],
    type: [required],
  },
    JobCardTransferCreate: {
    from_branch: [required],
    item: [required],
    to_branch: [required],
    transfer_date: [required],
    batch_numbers: [required],
    job_card_number: [required],
    from_warehouse: [required],
    to_warehouse: [required],
  },
};

// export const validate = (formName, formData) => {
//   let errors = {};
//   const rules = validationRules[formName];

//   if (!rules) return errors;

//   Object.keys(rules).forEach((field) => {
//     if (field === "wo_items") return;

//     if (!Array.isArray(rules[field])) return;

//     for (let validateFn of rules[field]) {
//       const fieldLabel = fieldLabels[field] || "This field";
//       const result = validateFn(formData[field] || "", fieldLabel);
//       if (result !== true) {
//         errors[field] = result;
//         break;
//       }
//     }
//   });

//   if (rules.wo_items && formData.wo_items) {
//     formData?.wo_items?.forEach((item, index) => {
//       if (item.is_active === "Active") {
//         Object.keys(rules.wo_items).forEach((field) => {
//           if (!Array.isArray(rules.wo_items[field])) return;

//           const fieldLabel = fieldLabels[field] || field;

//           for (let validateFn of rules.wo_items[field]) {
//             const result = validateFn(item[field] || "", fieldLabel);
//             if (result !== true) {
//               errors[`${field}_${index}`] = result;
//               break;
//             }
//           }
//         });
//       }
//     });
//   }

//   return errors;
// };

export const validate = (formName, formData) => {
  let errors = {};
  const rules = validationRules[formName];

  if (!rules) return errors;

  const validateField = (value, fieldRules, label) => {
    for (let validateFn of fieldRules) {
      const result = validateFn(value || "", label);
      if (result !== true) return result;
    }
    return true;
  };

  const validateNested = (
    currentRules,
    currentData,
    currentPath = "",
    currentLabels = {}
  ) => {
    Object.keys(currentRules).forEach((field) => {
      const fieldRules = currentRules[field];
      const fullPath = currentPath ? `${currentPath}.${field}` : field;
      const label = fieldLabels[field] || field;

      if (Array.isArray(fieldRules)) {
        // Base case - regular field validation
        const result = validateField(currentData[field], fieldRules, label);
        if (result !== true) {
          errors[fullPath] = result;
        }
      } else if (typeof fieldRules === "object" && fieldRules !== null) {
        // Nested case - recursive validation
        const nestedData = currentData[field];

        if (Array.isArray(nestedData)) {
          // Handle array of nested objects (like wo_items)
          nestedData.forEach((item, index) => {
            if (item.is_active == "Active" || item.is_active === undefined) {
              const itemPath = `${fullPath}[${index}]`;
              validateNested(fieldRules, item, itemPath, {
                ...currentLabels,
                [field]: label,
              });
            }
          });
        } else if (nestedData && typeof nestedData === "object") {
          // Handle single nested object
          validateNested(fieldRules, nestedData, fullPath, {
            ...currentLabels,
            [field]: label,
          });
        }
      }
    });
  };

  validateNested(rules, formData);
  return errors;
};
