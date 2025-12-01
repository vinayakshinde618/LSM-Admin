import React from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import { CustomTable } from '../../../../components/common/CustomTable/CustomTable';

const DocumentsApproval = () => {
    const data = [
        {
            customer: 'LogicloomLA',
            soNumber: 'LL-LogicARohit',
        },
    ];
    const columns = [
        {
            key: 'customer',
            label: 'Customer',
        },
        { key: 'soNumber', label: 'SO Number (Project Name)' },
    ];
    const filterableColumns = ['customer', 'soNumber'];
    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card py-3 px-3'>
                    <CustomTable
                        columns={columns}
                        showFilters={true}
                        data={data}
                        filterableColumns={filterableColumns}
                        bordered={true}
                    />
                </div>
            </div>
        </>
    );
};

export default DocumentsApproval;
