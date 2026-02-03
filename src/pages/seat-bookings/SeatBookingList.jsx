import React, { useCallback, useEffect, useState } from "react";
import CustomBreadcrumb from "../../components/common/Breadcrumb/Breadcrumb";
import { CustomTable } from "../../components/common/CustomTable/CustomTable";
import { useNavigate } from "react-router-dom";
import useFetchList from "../../utils/useFetchList";
import usePagination from "../../utils/usePaginationUtils";
import { Edit, Eye } from "react-feather";

const SeatBookingList = () => {
    const navigate = useNavigate();

    const [filters, setFilters] = useState({
        "branch_masters.branch_name": "",
        "floor_masters.floor_name": "",
        "student_masters.student_name": "",
        "seat_masters.seat_number": "",
        status: "",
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

    const payload = {
        modelName: "seat_bookings",
        schema: schema,
        search: {
            searchKeyword: searchKeyword,
            field_name: [
                "branch_masters.branch_name",
                "floor_masters.floor_name",
                "student_masters.student_name",
                "seat_masters.seat_number",
                "status",
            ],
        },
        pagination: {
            page: page,
            pageSize: pageSize,
        },
        include: [
            { model: "branch_masters", as: "branch_masters" },
            { model: "floor_masters", as: "floor_masters" },
            { model: "student_masters", as: "student_masters" },
            { model: "seat_masters", as: "seat_masters" },
            { model: "seat_slot_masters", as: "seat_slot_masters" },
            { model: "payment_plans", as: "payment_plans" },
        ],
    };

    const {
        data: bookingData,
        count,
        loading,
    } = useFetchList("/getRecords", payload);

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
    }, [filters]);

    const columns = [
        {
            key: "index",
            label: "Sr.No",
            render: (_, rowIndex) =>
                (page - 1) * pageSize + rowIndex + 1,
        },
        {
            key: "action",
            label: "Action",
            render: (row) => (
                <div className="d-flex gap-2">
                    <button
                        title="View"
                        className="btn btn-sm p-0"
                        onClick={() => navigate(`/seat-bookings/view/${row.id}`)}
                    >
                        <Eye size={18} color="#3385ff" />
                    </button>

                    <button
                        title="Edit"
                        className="btn btn-sm p-0"
                        onClick={() => navigate(`/seat-bookings/update/${row.id}`)}
                    >
                        <Edit size={18} color="#32CD32" />
                    </button>

                </div>
            ),
        },
        {
            key: "student_masters.student_name",
            label: "Student",
            render: (row) => row?.student_masters?.full_name,
        },
        {
            key: "seat_masters.seat_number",
            label: "Seat Number",
            render: (row) => row?.seat_masters?.seat_number,
        },
        {
            key: "branch_masters.branch_name",
            label: "Branch",
            render: (row) => row?.branch_masters?.branch_name,
        },
        {
            key: "floor_masters.floor_name",
            label: "Floor",
            render: (row) => row?.floor_masters?.floor_name,
        },
        {
            key: "start_date",
            label: "Start Date",
            render: (row) =>
                row.start_date
                    ? new Date(row.start_date).toLocaleDateString()
                    : "-",
        },
        {
            key: "end_date",
            label: "End Date",
            render: (row) =>
                row.end_date
                    ? new Date(row.end_date).toLocaleDateString()
                    : "-",
        },
        {
            key: "status",
            label: "Status",
            render: (row) =>
                row.status === 1 ? "Active" : "Inactive",
        },
    ];

    const filterableColumns = [
        "student_masters.student_name",
        "seat_masters.seat_number",
        "branch_masters.branch_name",
        "floor_masters.floor_name",
        "status",
    ];

    return (
        <>
            <CustomBreadcrumb>
                <button
                    className="btn btn-primary"
                    onClick={() =>
                        navigate("/seat-booking/create")
                    }
                    style={{ fontSize: "13px" }}>
                    + Add Seat Booking
                </button>
            </CustomBreadcrumb>

            <div className="maincontainerwrapper">
                <div className="card py-3 px-3">
                    <CustomTable
                        columns={columns}
                        data={bookingData}
                        showFilters={true}
                        filterableColumns={filterableColumns}
                        bordered={true}
                        showPagination={true}
                        pageIndexProp={page}
                        currentPage={page}
                        nextToPage={nextPage}
                        previousToPage={previousPage}
                        previousFirstToPage={firstPage}
                        lastToPage={() => lastPage(count)}
                        totalCount={count}
                        customPageSize={pageSize}
                        onPageSizeChange={handlePageSizeChangeWrapper}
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

export default SeatBookingList;
