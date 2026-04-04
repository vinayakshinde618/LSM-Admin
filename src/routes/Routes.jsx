import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HorizontalLayout from "../components/layout/HorizontalLayout/HorizontalLayout";
import VerticalLayout from "../components/layout/VerticalLayout/VerticalLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
// menu
import MenuMastersList from "../pages/Admin&Insights/Administrator/MenuMasters/MenuMastersList";
import CreateMenuMaster from "../pages/Admin&Insights/Administrator/MenuMasters/CreateMenuMaster";
import ViewMenuMaster from "../pages/Admin&Insights/Administrator/MenuMasters/ViewMenuMaster";
// branch
import BranchList from "../pages/Admin&Insights/Administrator/BranchMasters/BranchList";
import CreateBranch from "../pages/Admin&Insights/Administrator/BranchMasters/CreateBranch";
import ViewBranch from "../pages/Admin&Insights/Administrator/BranchMasters/ViewBranch";
// floor
import FloorList from "../pages/Admin&Insights/Administrator/FloorMasters/FloorList";
import CreateFloor from "../pages/Admin&Insights/Administrator/FloorMasters/CreateFloor";
import ViewFloor from "../pages/Admin&Insights/Administrator/FloorMasters/ViewFloor";

import SeatList from "../pages/Admin&Insights/Administrator/SeatMasters/SeatList";
import CreateSeat from "../pages/Admin&Insights/Administrator/SeatMasters/CreateSeat";
import ViewSeat from "../pages/Admin&Insights/Administrator/SeatMasters/ViewSeat";
import MenuAccessMaster from "../pages/Admin&Insights/Administrator/MenuAccessMasters/MenuAccessMaster";

// user
import UserList from "../pages/Admin&Insights/UserManagement/UserMasters/UsersList";
import CreateUser from "../pages/Admin&Insights/UserManagement/UserMasters/CreateUser";
import ViewUser from "../pages/Admin&Insights/UserManagement/UserMasters/ViewUser";

// student
import StudentList from "../pages/Admin&Insights/UserManagement/StudentMasters/StudentList";
import CreateStudent from "../pages/Admin&Insights/UserManagement/StudentMasters/CreateStudent";
import ViewStudent from "../pages/Admin&Insights/UserManagement/StudentMasters/ViewStudent";
import CreateSeatSlot from "../pages/Admin&Insights/UserManagement/SeatSlotMasters/CreateSeatSlot";
import SeatSlotList from "../pages/Admin&Insights/UserManagement/SeatSlotMasters/SeatSlotList";
import ViewSeatSlot from "../pages/Admin&Insights/UserManagement/SeatSlotMasters/ViewSeatSlot";
import PaymentPlanList from "../pages/Admin&Insights/UserManagement/PaymentPlanMasters/PaymentPlanList";
import CreatePaymentPlan from "../pages/Admin&Insights/UserManagement/PaymentPlanMasters/CreatePaymentPlan";
import ViewPaymentPlan from "../pages/Admin&Insights/UserManagement/PaymentPlanMasters/ViewPaymentPlan";
import LibraryFacilityList from "../pages/Admin&Insights/UserManagement/LibraryFacilityMasters/LibraryFacilityList";
import CreateLibraryFacility from "../pages/Admin&Insights/UserManagement/LibraryFacilityMasters/CreateLibraryFacility";
import ViewLibraryFacility from "../pages/Admin&Insights/UserManagement/LibraryFacilityMasters/ViewLibraryFacility";
import ExpenseTypeList from "../pages/Admin&Insights/UserManagement/ExpensesTypeMasters/ExpensesTypeList";
import CreateExpenseType from "../pages/Admin&Insights/UserManagement/ExpensesTypeMasters/CreateExpensesType";
import ViewExpenseType from "../pages/Admin&Insights/UserManagement/ExpensesTypeMasters/ViewExpensesType";
import TermsAndConditionsList from "../pages/Admin&Insights/Administrator/TermsAndConditions/TermsAndConditionsList";
import CreateTermsAndConditions from "../pages/Admin&Insights/Administrator/TermsAndConditions/CreateTermsAndConditions";
import ViewTermsAndConditions from "../pages/Admin&Insights/Administrator/TermsAndConditions/ViewTermsAndConditions";
import RoleMastersList from "../pages/Admin&Insights/UserManagement/RoleMasters/RoleListing";
import CreateRole from "../pages/Admin&Insights/UserManagement/RoleMasters/CreateRole";
import ViewRole from "../pages/Admin&Insights/UserManagement/RoleMasters/ViewRole";
import SeatBookingList from "../pages/seat-bookings/SeatBookingList";
import CreateSeatBooking from "../pages/seat-bookings/CreateSeatBooking";

import Login from "../pages/Authentications/Login/Login";
import ForgetPassword from "../pages/Authentications/ForgotPassword/ForgotPassword";
import PrivateRoute from "./PrivateRoute";

const protectedRoutes = [
    { path: '/', element: <Dashboard /> },
    //Menu Master
    { path: "/menu-masters", element: <MenuMastersList /> },
    { path: "/menu-masters/create-menu-masters", element: <CreateMenuMaster /> },
    { path: "/menu-masters/update-menu-masters/:id", element: <CreateMenuMaster /> },
    { path: "/menu-masters/view-menu-masters/:id", element: <ViewMenuMaster /> },

    // branch masters
    { path: "/branch-masters", element: <BranchList /> },
    { path: "/branch-masters/create-branch", element: <CreateBranch /> },
    { path: "/branch-masters/update-branch/:id", element: <CreateBranch /> },
    { path: "/branch-masters/view-branch/:id", element: <ViewBranch /> },

    // floor masters
    { path: "/floor-masters", element: <FloorList /> },
    { path: "/floor-masters/create-floor", element: <CreateFloor /> },
    { path: "/floor-masters/update-floor/:id", element: <CreateFloor /> },
    { path: "/floor-masters/view-floor/:id", element: <ViewFloor /> },

    // seat masters
    { path: "/seat-masters", element: <SeatList /> },
    { path: "/seat-masters/create-seat", element: <CreateSeat /> },
    { path: "/seat-masters/update-seat/:id", element: <CreateSeat /> },
    { path: "/seat-masters/view-seat/:id", element: <ViewSeat /> },

    // role masters
    { path: "/role-masters", element: <RoleMastersList /> },
    { path: "/role-masters/create-role", element: <CreateRole /> },
    { path: "/role-masters/update-role/:id", element: <CreateRole /> },
    { path: "/role-masters/view-role/:id", element: <ViewRole /> },

    // user masters
    { path: "/user-masters", element: <UserList /> },
    { path: "/user-masters/create-user", element: <CreateUser /> },
    { path: "/user-masters/update-user/:id", element: <CreateUser /> },
    { path: "/user-masters/view-user/:id", element: <ViewUser /> },

    // student masters
    { path: "/student-masters", element: <StudentList /> },
    { path: "/student-masters/create-student", element: <CreateStudent /> },
    { path: "/student-masters/update-student/:id", element: <CreateStudent /> },
    { path: "/student-masters/view-student/:id", element: <ViewStudent /> },

    // seat slot masters
    { path: "/seat-slot-masters", element: <SeatSlotList /> },
    { path: "/seat-slot-masters/create-seat-slot", element: <CreateSeatSlot /> },
    { path: "/seat-slot-masters/update-seat-slot/:id", element: <CreateStudent /> },
    { path: "/seat-slot-masters/view-seat-slot/:id", element: <ViewSeatSlot /> },

    // payment plan masters
    { path: "/payment-plan-masters", element: <PaymentPlanList /> },
    { path: "/payment-plan-masters/create-payment-plan", element: <CreatePaymentPlan /> },
    { path: "/payment-plan-masters/update-payment-plan/:id", element: <CreatePaymentPlan /> },
    { path: "/payment-plan-masters/view-payment-plan/:id", element: <ViewPaymentPlan /> },

    // library facility masters
    { path: "/library-facility-masters", element: <LibraryFacilityList /> },
    { path: "/library-facility-masters/create-library-facility", element: <CreateLibraryFacility /> },
    { path: "/library-facility-masters/update-library-facility/:id", element: <CreateLibraryFacility /> },
    { path: "/library-facility-masters/view-library-facility/:id", element: <ViewLibraryFacility /> },
    // expenses type masters
    { path: "/expense-type-masters", element: <ExpenseTypeList /> },
    { path: "/expense-type-masters/create-expense-type", element: <CreateExpenseType /> },
    { path: "/expense-type-masters/update-expense-type/:id", element: <CreateExpenseType /> },
    { path: "/expense-type-masters/view-expense-type/:id", element: <ViewExpenseType /> },
    // Terms and condition masters
    { path: "/terms-and-conditions-masters", element: <TermsAndConditionsList /> },
    { path: "/terms-and-conditions-masters/create-terms-and-conditions", element: <CreateTermsAndConditions /> },
    { path: "/terms-and-conditions-masters/update-terms-and-conditions/:id", element: <CreateTermsAndConditions /> },
    { path: "/terms-and-conditions-masters/view-terms-and-conditions/:id", element: <ViewTermsAndConditions /> },

    { path: "/menu-access-masters", element: <MenuAccessMaster /> },

    // seat-bookings
    { path: "/seat-booking", element: <SeatBookingList /> },
    { path: "/seat-booking/create", element: <CreateSeatBooking /> },
    { path: "/seat-bookings/update/:id", element: <CreateSeatBooking /> },

];

const publicRoutes = [
    { path: "/login", element: <Login /> },
    { path: "/forgot-password", element: <ForgetPassword /> },
];

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                {publicRoutes.map(({ path, element }) => (
                    <Route key={path} path={path} element={element} />
                ))}

                {protectedRoutes.map(({ path, element }) => (
                    <Route
                        key={path}
                        path={path}
                        element={
                            <PrivateRoute>
                                <VerticalLayout>{element}</VerticalLayout>
                            </PrivateRoute>
                        }
                    />
                ))}
            </Routes>
        </Router>
    );
};

export default AppRoutes;
