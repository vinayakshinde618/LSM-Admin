import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';
import { useNavigate } from 'react-router-dom';

const MenusOptionsList = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);
    useEffect(() => {
        const storedData =
            JSON.parse(localStorage.getItem('itemCategoryFormData')) || [];
        setData(storedData);
    }, []);
    const menus = [
        { id: 1, name: 'Client Management' },
        // { id: 2, name: 'Work Order Management' },
        // { id: 3, name: 'Operation Management' },
        // { id: 4, name: 'Client Management' },
        // { id: 5, name: 'Work Order Management' },
        // { id: 6, name: 'Production Schedule' },
        // { id: 7, name: 'Job Card' },
        // { id: 8, name: 'Quality Assurance' },
        // { id: 9, name: 'Dispatch' },
     
    ];

    const [selectedMenus, setSelectedMenus] = useState([]);

    // Handle individual checkbox selection
    const handleCheckboxChange = (id) => {
        setSelectedMenus((prev) =>
            prev.includes(id)
                ? prev.filter((menuId) => menuId !== id)
                : [...prev, id]
        );
    };

    // Handle Select All
    const handleSelectAll = () => {
        if (selectedMenus.length === menus.length) {
            setSelectedMenus([]);
        } else {
            setSelectedMenus(menus.map((menu) => menu.id));
        }
    };

   const columns = [
       {
           key: 'name',
           label: 'Menu Labels',
       },
       {
           key: 'access',
           label: (
               <>
                   <input
                       type='checkbox'
                       onChange={handleSelectAll}
                       checked={selectedMenus.length === menus.length}
                       className='me-2'
                   />
                   <span className='ms-2'>Select All</span>
               </>
           ),
           render: (row) => (
               <input
                   type='checkbox'
                   checked={selectedMenus.includes(row.id)}
                   onChange={() => handleCheckboxChange(row.id)}
               />
           ),
       },
   ];
    return (
        <>
            {/* <CustomBreadcrumb></CustomBreadcrumb> */}
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={false}
                        data={menus}
                        bordered={true}
                    />
                    <button
                        className='btn btn-primary mt-3'
                        onClick={() =>
                            console.log('Selected Menus:', selectedMenus)
                        }
                        style={{ width: '100px', fontSize: '13px' }}
                    >
                        Submit
                    </button>
                </div>
            </div>
        </>
    );
};

export default MenusOptionsList;
