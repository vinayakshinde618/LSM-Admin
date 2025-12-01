import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import { downloadFile, getRecords, uploadExelFile } from "../../../../services/api.service";
import useFetchList from "../../../../utils/useFetchList";
import usePagination from "../../../../utils/usePaginationUtils";
import { useCallback, useEffect, useState } from "react";
import { Edit, Eye } from "react-feather";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import ImportModal from "../../../../components/common/ImportModal/ImportModal";

const SupplierVendorList = () => {
  const navigate = useNavigate();
  const [showImportModal, setShowImportModal] = useState(false);
  const [activeTab, setActiveTab] = useState("supplier"); // Default to supplier tab
  const { alertState, showAlert, closeAlert } = useCustomAlert();
  const [filters, setFilters] = useState({
    type: "",
    reference_code: "",
    company_name: "",
    reference_name: "",
    primary_contact_person: "",
    primary_contact_email: "",
    primary_contact_number: "",
    gst_number: "",
    is_active: "",
  });

  const {
    page,
    pageSize,
    nextPage,
    previousPage,
    lastPage,
    firstPage,
    handlePageSizeChange,
    setPage,
  } = usePagination();

  const searchKeyword = Object.values(filters).filter(Boolean).join(" ");
  const schema = localStorage.getItem("schema");

  // Create whereCondition based on active tab
  const whereCondition = {};
  if (activeTab === "supplier") {
    whereCondition.type = "Supplier";
  } else if (activeTab === "vendor") {
    whereCondition.type = "Vendor";
  }

  const payload = {
    modelName: "supplier_vendor_masters",
    schema: schema,
    search: {
      searchKeyword: searchKeyword,
      field_name: [
        "company_name",
        "reference_name",
        "reference_code",
        "primary_contact_person",
        "primary_contact_email",
        "primary_contact_number",
        "gst_number",
        "is_active"
      ]
    },
    whereCondition: whereCondition, // Add the whereCondition
    pagination: {
      page: page,
      pageSize: pageSize,
    },
  };

  const { data, count, loading, error, refetch } = useFetchList("/getRecords", payload);

  const handlePageSizeChangeWrapper = useCallback(
    (newSize) => {
      if (newSize !== pageSize) {
        handlePageSizeChange(newSize, count);
        setPage(1);
      }
    },
    [handlePageSizeChange, pageSize, count, setPage]
  );

  useEffect(() => {
    setPage(1);
  }, [filters, activeTab]); // Reset page when tab changes
  const downloadSampleExcel = async () => {
    try {
      // Show loading state if needed
      setShowImportModal(false);

      // Download the file from API
      await downloadFile(
        "/supplier-vendor/download-format",
        {
          usePythonApi: true, // Use pythonApiUrl for this endpoint
          fileName: "Suppiler_Vendor_Template.xlsx"
        }
      );

      // Show success message
      await showAlert({
        title: "Success",
        message: "Sample template downloaded successfully!",
        icon: "success",
        confirmText: "",
        cancelText: "",
      });

    } catch (error) {
      console.error('Error downloading sample file:', error);
    }
  };
  const handleImportClick = () => {
    setShowImportModal(true);
  };

  const handleImportFile = () => {
    document.getElementById("fileInput").click();
  };

  const handleFileSelect = async (e) => {

    const file = e.target.files[0];
    if (!file) return;
    // Validate file type first
    const fileExtension = file.name.split(".").pop().toLowerCase();

    if (fileExtension !== "xlsx" && fileExtension !== "xls") {
      await showAlert({
        title: "Error",
        message: "Please select a valid Excel file.",
        icon: "error",
        confirmText: "OK",
        cancelText: "",
      });
      return;
    }

    const result = await showAlert({
      title: "Import",
      message: `Are you sure you want to import the file "${file.name}"?`,
      icon: "question",
      confirmText: "Yes, Import",
      cancelText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        const res = await uploadExelFile(
          "", // Empty folderPath for role import
          file,
          "/supplier-vendor/import",
          {
            useSchemaPayload: true, // Use schema_name instead of folderPath
            usePythonApi: true,     // Use pythonApiUrl instead of apiUrl
          }
        );

        if (res?.code === 1 || res?.success === true) {
          await showAlert({
            title: "Success",
            message: "File imported successfully!",
            icon: "success",
            confirmText: "",
            cancelText: "",
          });
           refetch();
        } else {
          await showAlert({
            title: "Error",
            message: res?.message || "Something went wrong!",
            icon: "error",
            confirmText: "OK",
            cancelText: "",
          });
        }
      } catch (error) {
        await showAlert({
          title: "Error",
          message: error.message || "Something went wrong!",
          icon: "error",
          confirmText: "OK",
          cancelText: "",
        });
        console.error("Upload error:", error);
      }
    }

    // Reset file input in both cases
    document.getElementById("fileInput").value = "";
    setShowImportModal(false);
  };
  const columns = [
     {
      key: "index",
      label: "Sr.No",
      render: (row, rowIndex) =>
        (page - 1) * pageSize + rowIndex + 1,
    },
    {
      key: "Action",
      label: "Action",
      render: (row) => (
        <div
          className="col-action-container fw-bold"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px",
            alignItems: "flex-start",
          }}>
          {/* View | Edit Buttons */}
          <div className="d-flex align-items-center gap-2">
            <button
              title="View"
              type="button"
              className="btn btn-sm p-0 fw-bold text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/supplier-vendor-masters/view-supplier-vendor/${row?.id}`);
              }}>
              <Eye size={18} color="#3385ff" />
            </button>

            <button
              title="Edit"
              type="button"
              className="btn btn-sm p-0 fw-bold text-muted"
              onClick={(e) => {
                e.preventDefault();
                navigate(`/supplier-vendor-masters/update-supplier-vendor/${row?.id}`);
              }}>
              <Edit size={18} color="#32CD32" />
            </button>
          </div>
        </div>
      ),
    },
    {
      key: "reference_code",
      label: activeTab === "supplier" ? "Supplier code" : "Vendor code",
      render: (row) => row?.reference_code,
    },
    {
      key: "company_name",
      label: "Company Name",
      render: (row) => row?.company_name,
    },
    {
      key: "reference_name",
      label: activeTab === "supplier" ? "Supplier Name" : "Vendor Name",
      render: (row) => row?.reference_name,
    },
    {
      key: "gst_number",
      label: "GST Number",
      render: (row) => row?.gst_number,
    },
    {
      key: "primary_contact_email",
      label: "E-Mail",
      render: (row) => row?.primary_contact_email,
    },
    {
      key: "primary_contact_number",
      label: "Phone Number",
      render: (row) => row?.primary_contact_number,
    },

    {
      key: "is_active",
      label: "status",
      render: (row) => row?.is_active,
    },
  ];

  const filterableColumns = [
    "type",
    "reference_code",
    "company_name",
    "reference_name",
    "primary_contact_person",
    "primary_contact_email",
    "primary_contact_number",
    "gst_number",
    "is_active",
  ];

  return (
    <>
      <CustomBreadcrumb>
        <button
          className="btn btn-success m-2"
          onClick={handleImportClick}
          style={{ fontSize: "13px" }}>
          Import
        </button>
        <input
          type="file"
          id="fileInput"
          style={{ display: "none" }}
          accept=".xlsx, .xls"
          onChange={handleFileSelect}
        />
        <button
          className="btn btn-primary"
          onClick={() => navigate("/supplier-vendor-masters/create-supplier-vendor")}
          style={{ fontSize: "13px" }}>
          {" "}
          + Add New Supplier/Vendor
        </button>
      </CustomBreadcrumb>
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
      <ImportModal
        isOpen={showImportModal}
        onClose={() => setShowImportModal(false)}
        onImport={handleImportFile}
        onDownloadSample={downloadSampleExcel}
         modalTitle="Import Supplier/Vendor Masters"
        importTitle="📤 Import Excel File for Supplier/Vendor"
        importDescription="Upload an Excel file with supplier/vendor master data"
        downloadTitle="📥 Download Supplier/Vendor Template"
        downloadDescription="Get a pre-formatted Excel template for supplier/vendor data"
      />

      <div className="maincontainerwrapper">
        <div className="card py-3 px-3">
          {/* Tab Navigation */}
          <div className="d-flex mb-3 border-bottom">
            <button
              className={`px-4 py-2 btn btn-link text-decoration-none ${activeTab === "supplier" ? "active-tab" : "inactive-tab"}`}
              onClick={() => setActiveTab("supplier")}
              style={{
                border: 'none',
                borderBottom: activeTab === "supplier" ? '2px solid #0d6efd' : '2px solid transparent',
                color: activeTab === "supplier" ? '#0d6efd' : '#6c757d',
                fontWeight: activeTab === "supplier" ? '600' : '400',
                borderRadius: 0
              }}
            >
              Suppliers
            </button>
            <button
              className={`px-4 py-2 btn btn-link text-decoration-none ${activeTab === "vendor" ? "active-tab" : "inactive-tab"}`}
              onClick={() => setActiveTab("vendor")}
              style={{
                border: 'none',
                borderBottom: activeTab === "vendor" ? '2px solid #0d6efd' : '2px solid transparent',
                color: activeTab === "vendor" ? '#0d6efd' : '#6c757d',
                fontWeight: activeTab === "vendor" ? '600' : '400',
                borderRadius: 0
              }}
            >
              Vendors
            </button>
          </div>

          <CustomTable
            columns={columns}
            showFilters={true}
            data={data}
            filterableColumns={filterableColumns}
            bordered={true}
            pageIndexProp={page}
            showPagination={true}
            onPageSizeChange={handlePageSizeChangeWrapper}
            currentPage={page}
            nextToPage={nextPage}
            lastToPage={() => lastPage(count)}
            previousToPage={previousPage}
            previousFirstToPage={firstPage}
            totalCount={count}
            customPageSize={pageSize}
            onPageChange={setPage}
            filters={filters}
            setFilters={setFilters}
            loading={loading}
          />
        </div>
      </div>
    </>
  );
};

export default SupplierVendorList;