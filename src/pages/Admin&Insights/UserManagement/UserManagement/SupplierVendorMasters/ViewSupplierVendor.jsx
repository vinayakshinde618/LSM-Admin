import React, { useEffect, useState } from "react";
import CustomBreadcrumb from "../../../../components/common/Breadcrumb/Breadcrumb";
import { useNavigate, useParams } from "react-router-dom";
import { baseURL, getRecords } from "../../../../services/api.service";
import Loader from "../../../../components/common/CustomLoader/Loader";
import { useCustomAlert } from "../../../../components/common/CustomModal/useCustomAlert";
import CustomModal from "../../../../components/common/CustomModal/CustomModal";
import formatDateTime from "../../../../utils/formatDateTime.js"

const ViewSupplierVendor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const { alertState, showAlert, closeAlert } = useCustomAlert();
    const schema = localStorage.getItem("schema");

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const payload = {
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
                            model: "designation_masters",
                            as: "contactPersonDesignation"
                        },
                        {
                            model: "supplier_vendor_attachments",
                            as: "supplier_vendor_attachments",
                            where: { is_active: "Active" }
                        },
                        {
                            model: "supplier_contact_details",
                            as: "supplier_contact_details",
                            where: { is_active: "Active" },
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
                            where: { is_active: "Active" },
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

                const response = await getRecords(payload, "/getRecords");

                if (response.data && response.data.length > 0) {
                    setData(response.data[0]);
                } else {
                    await showAlert({
                        title: "Error",
                        message: "Supplier/Vendor not found",
                        icon: "error",
                    });
                    navigate("/supplier-vendor-masters");
                }
            } catch (error) {
                console.error("Error fetching data:", error);
                await showAlert({
                    title: "Error",
                    message: "Failed to fetch supplier/vendor details",
                    icon: "error",
                });
                navigate("/supplier-vendor-masters");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id, schema]);

    if (loading) {
        return <Loader />;
    }

    const isSupplier = data.type === "Supplier";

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
                        <div className="d-flex  justify-content-end mb-4">
                            <button
                                className="btn btn-secondary"
                                onClick={() => navigate("/supplier-vendor-masters")}
                                style={{ width: "100px", fontSize: "13px" }}
                            >
                                Back
                            </button>
                        </div>

                        <div className="card py-3 px-3">
                            <div className="row">
                                {/* Left Column */}
                                <div className="col-md-6">
                                    <div className="table-responsive">
                                        <table className="table table-bordered">
                                            <tbody>
                                                <tr>
                                                    <td className="fw-bold text-muted">Type</td>
                                                    <td>{data.type || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">Company Name</td>
                                                    <td>{data.company_name || "NA"}</td>
                                                </tr>
                                                {isSupplier && (
                                                    <tr>
                                                        <td className="fw-bold text-muted">Supplier Type</td>
                                                        <td>{data.referenceType?.supplier_type || "NA"}</td>
                                                    </tr>
                                                )}
                                                <tr>
                                                    <td className="fw-bold text-muted">
                                                        {isSupplier ? "Supplier Name" : "Vendor Name"}
                                                    </td>
                                                    <td>{data.reference_name || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">Contact Person</td>
                                                    <td>{data.primary_contact_person || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">Email</td>
                                                    <td>{data.primary_contact_email || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">GST Number</td>
                                                    <td>{data.gst_number || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">PAN Number</td>
                                                    <td>{data.pan_number || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <th className="fw-bold text-muted">Created At</th>
                                                    <td>
                                                        {formatDateTime(data?.createdAt)}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <th className="fw-bold text-muted">Updated At</th>
                                                    <td>
                                                        {formatDateTime(data?.updatedAt)}
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className="col-md-6">
                                    <div className="table-responsive">
                                        <table className="table table-bordered">
                                            <tbody>
                                                <tr>
                                                    <td className="fw-bold text-muted">Designation</td>
                                                    <td>{data?.contactPersonDesignation?.designation_name || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">Contact Number</td>
                                                    <td>{data.primary_contact_number || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">Country</td>
                                                    <td>{data.country?.country_name || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">State</td>
                                                    <td>{data.state?.state_name || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">City</td>
                                                    <td>{data.city?.city_name || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">Pincode</td>
                                                    <td>{data.pincode || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">Address</td>
                                                    <td>{data.address || "NA"}</td>
                                                </tr>
                                                <tr>
                                                    <td className="fw-bold text-muted">Status</td>
                                                    <td>
                                                        {data.is_active || "NA"}
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Attachments Section */}
                        <div className="card py-3 px-3 mt-3">
                            <h5 className="mb-3">Attachment Details</h5>
                            <div className="table-responsive">
                                <table className="table table-bordered">
                                    <thead>
                                        <tr>
                                            <th>Sr.No</th>
                                            <th>Attachment Name</th>
                                            <th>Document</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.supplier_vendor_attachments?.length > 0 ? (
                                            data.supplier_vendor_attachments.map((attachment, index) => (
                                                <tr key={index}>
                                                    <td>{index + 1}</td>
                                                    <td>{attachment.attachment_name || "NA"}</td>
                                                    <td>
                                                        {Array.isArray(attachment.attachments) && attachment.attachments.length > 0 ? (
                                                            <a
                                                                href={`${baseURL}${attachment?.attachments[0]?.path}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="text-primary text-decoration-none"
                                                            >
                                                                View Document
                                                            </a>
                                                        ) : (
                                                            "NA"
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="3" className="text-center">
                                                    No attachments found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Only show these sections for Suppliers */}
                        {isSupplier && (
                            <>
                                {/* Contact Details Section */}
                                <div className="card py-3 px-3 mt-3">
                                    <h5 className="mb-3">Contact Details</h5>
                                    <div className="table-responsive">
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>Sr.No</th>
                                                    <th>Name</th>
                                                    <th>Designation</th>
                                                    <th>Email</th>
                                                    <th>Contact Number</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {data.supplier_contact_details?.length > 0 ? (
                                                    data.supplier_contact_details.map((contact, index) => (
                                                        <tr key={`contact-${index}`}>
                                                            <td>{index + 1}</td>
                                                            <td>{contact.name || "NA"}</td>
                                                            <td>{contact.contactDesignation?.designation_name || "NA"}</td>
                                                            <td>{contact.email || "NA"}</td>
                                                            <td>{contact.contact_number || "NA"}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="5" className="text-center">
                                                            No contact details found
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Supply Item Details Section */}
                                <div className="card py-3 px-3 mt-3">
                                    <h5 className="mb-3">Supply Item Details</h5>
                                    <div className="table-responsive">
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>Sr.No</th>
                                                    <th>Item Category</th>
                                                    <th>Item</th>
                                                     <th>Rate</th>
                                                      <th>Discount (%)</th>
                                                    <th>Lead Time (days)</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {data.supplier_item_details?.length > 0 ? (
                                                    data.supplier_item_details.map((item, index) => (
                                                        <tr key={`item-${index}`}>
                                                            <td>{index + 1}</td>
                                                            <td>{item.itemCategory?.item_category_name || "NA"}</td>
                                                            <td>{item.item?.item_name || "NA"}</td>
                                                            <td>{item?.rate || "NA"}</td>
                                                            <td>{item?.discount || "NA"}</td>
                                                            <td>{item.lead_times || "NA"}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="4" className="text-center">
                                                            No supply items found
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ViewSupplierVendor;