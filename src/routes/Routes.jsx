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
    { path: "/seat-masters/create-seat", element: <CreateSeat/> },
    { path: "/seat-masters/update-seat/:id", element: <CreateSeat/> },
    { path: "/seat-masters/view-seat/:id", element: <ViewSeat/> },

    { path: "/menu-access-masters", element: <MenuAccessMaster/> },


];
const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                {protectedRoutes.map(({ path, element }) => (
                    <Route
                        key={path}
                        path={path}
                        element={<VerticalLayout>{element}</VerticalLayout>}
                    />
                ))}
            </Routes>
        </Router>
    );
};

export default AppRoutes;
