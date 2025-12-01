import React, { useEffect, useState } from 'react';
import CustomBreadcrumb from '../../../../components/common/Breadcrumb/Breadcrumb';
import TabsStepper from '../../../../components/common/TabsStepper/TabsStepper';
import { useNavigate, useParams } from 'react-router-dom';
import { Accordion } from '../../../../components/common/Accordion/Accordion';
const initialTeamMemberFields = {
    team: '',
    role: '',
    member: '',
    manager: '',
};
const CreateProject = () => {
     const { id } = useParams();
    const navigate = useNavigate();
     const [teamMember, setTeamMember] = useState([]);
     const [taskData,setTaskData] = useState([]);
    // const steps = ['Project Details', 'Project Lead Team', 'Delivery Details'];
    const steps = [
        'Project Details',
        'Project Lead Team',
        'Delivery Details',
        ...(id ? ['Project Team', 'Milestone Schedule'] : []),
    ];
    const [formData, setFormData] = useState({
        plant: '',
        projectType: '',
        soNumber: '',
        poNumber: '',
        description: '',
        descriptionOfEquipment: '',
        plannedEffort: '',
        targetCost: '',
        isActive: true,
        customer: '',
        customerAddress: '',
        sponsorContactName: '',
        sponsorContactNumber: '',
        projectManager: '',
        projectCoordinator: '',
        saleResponsible: '',
        origDeliveryDate: '',
        revisedDeliveryDate: '',
        plannedStartDate: '',
        revisedStartDate: '',
        plannedEndDate: '',
        revisedEndDate: '',
        initiateClosure: true,
        taskPlannedStartDate: '',
        taskPlannedEndDate: '',
    });
    const [errors, setErrors] = useState({});
useEffect(() => {
    const storedData =
        JSON.parse(localStorage.getItem('projectData')) || [];

    // Find the record matching the given ID
    const foundProject = storedData?.find(
        (project) => project.id === parseInt(id)
    );

    if (foundProject) {
        setFormData(foundProject);
    }
     if (foundProject) {
         setTeamMember(foundProject.teamMember);
     }
      if (foundProject) {
          setTaskData(foundProject.taskData);
      }
}, [id]);
const handleTeamMember = () => {
    setTeamMember([...teamMember, initialTeamMemberFields]);
};
 const handleTaskChange = (e) => {
     const { name, value } = e.target;
     setTaskData((prevData) => ({
         ...prevData,
         [name]: value,
     }));
 };
 const handleTeamChange = (index, field, value) => {
     setTeamMember((prevTeams) =>
         prevTeams.map((team, i) =>
             i === index ? { ...team, [field]: value } : team
         )
     );

     setErrors((prev) => ({
         ...prev,
         [`teamMember.${index}.${field}`]: value.trim()
             ? ''
             : prev[`teamMember.${index}.${field}`],
     }));
 };
  const handleRemoveTeam = (index) => {
      const updatedTeams = teamMember.filter((_, i) => i !== index);
      setTeamMember(updatedTeams);
      setErrors({});
  };
    const validateForm = () => {
        let newErrors = {};
        if (!formData.plant) newErrors.plant = 'Plant cannot be blank.';
        if (!formData.projectType)
            newErrors.projectType = 'Project Type cannot be blank.';
        if (!formData.soNumber)
            newErrors.soNumber = 'SO Number cannot be blank.';
        if (!formData.customer)
            newErrors.customer = 'Customer cannot be blank.';
        if (!formData.projectManager)
            newErrors.projectManager = 'Project Manager cannot be blank.';
        if (!formData.origDeliveryDate)
            newErrors.origDeliveryDate = 'Orig. Delivery Date cannot be blank.';
        if (!formData.plannedStartDate)
            newErrors.plannedStartDate = 'Planned Start Date cannot be blank.';
        if (!formData.plannedEndDate)
            newErrors.plannedEndDate = 'Planned End Date cannot be blank.';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            console.log('Form submitted:', formData);
             let data = {};
             let newErrors = {};
             let valid = true;
            // Submit form data to API or process it
             //localStorage.setItem('projectData', JSON.stringify(formData));
             teamMember.forEach((contact, index) => {
                 if (!contact.team || contact.team.trim() === '') {
                     newErrors[`teamMember.${index}.team`] =
                         'Team cannot be blank.';
                     valid = false;
                 }
                 if (!contact.role || contact.role.trim() === '') {
                     newErrors[`teamMember.${index}.role`] =
                         'Role cannot be blank.';
                     valid = false;
                 }
                 if (!contact.member || contact.member.trim() === '') {
                     // Ensure `contact.member` is checked properly
                     newErrors[`teamMember.${index}.member`] =
                         'Team Member cannot be blank.';
                     valid = false;
                 }
             });
              if (Object.keys(newErrors).length > 0) {
                  setErrors(newErrors);
                  return;
              }

              setErrors({});
             let existingData =
                 JSON.parse(localStorage.getItem('projectData')) || [];

             if (id) {
                 // **Update existing record**
                 existingData = existingData.map((project) =>
                     project.id === parseInt(id)
                         ? { ...project, ...formData, teamMember, taskData } // Update project data
                         : project
                 );
             } else {
                 // **Create new entry with an auto-incremented ID**
                 const newEntry = {
                     id: existingData.length + 1, // Incremental ID
                     ...formData,
                 };
                 existingData.push(newEntry);
             }

             // Store updated data in localStorage
             localStorage.setItem('projectData', JSON.stringify(existingData));

             // Reset form data
             setFormData({});
             setTeamMember([]);

             // Navigate to /projects
             navigate('/projects');
        }
    };
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
        setErrors((prevErrors) => ({
            ...prevErrors,
            [name]: value ? '' : prevErrors[name],
        }));
    };
    const teams = [
        { id: 1, name: 'Development' },
        { id: 2, name: 'Design' },
        { id: 3, name: 'Marketing' },
        { id: 4, name: 'Sales' },
    ];

    const roles = [
        { id: 1, name: 'Developer' },
        { id: 2, name: 'Designer' },
        { id: 3, name: 'Marketer' },
        { id: 4, name: 'Sales Executive' },
    ];

    const teamMembers = [
        { id: 1, name: 'John Doe' },
        { id: 2, name: 'Jane Smith' },
        { id: 3, name: 'Mike Johnson' },
        { id: 4, name: 'Emily Davis' },
    ];

    const managers = [
        { id: 1, name: 'Alice Brown' },
        { id: 2, name: 'Robert Wilson' },
        { id: 3, name: 'David Lee' },
        { id: 4, name: 'Sophia White' },
    ];
    const ComponentOne = () => (
        <div className='table-container'>
            <table
                class='table table-striped table-bordered table-hover custom-table'
                style={{ overflowX: 'auto' }}
            >
                <thead>
                    <tr>
                        <th>Task</th>
                        <th>Planned Start Date</th>
                        <th>Planned End Date</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>SO Release</td>
                        <td>
                            <input
                                type='date'
                                className='form-control font-size-13'
                                name='taskPlannedStartDate'
                                value={taskData.taskPlannedStartDate || ''}
                                onChange={handleTaskChange}
                                placeholder='Enter Planned Start Date'
                            />
                        </td>
                        <td>
                            <input
                                type='date'
                                className='form-control font-size-13'
                                name='taskPlannedEndDate'
                                value={taskData.taskPlannedEndDate || ''}
                                onChange={handleTaskChange}
                                placeholder='Enter Planned End Date'
                            />
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
    const ComponentTwo = () => <p>This is Component Two</p>;
    const ComponentThree = () => <p>This is Component Three</p>;

    const accordionItems = [
        { title: 'LL Gates', content: <ComponentOne /> },
        { title: 'LL Gate 1', content: <ComponentTwo /> },
        { title: 'LL Gate 2', content: <ComponentThree /> },
    ];
    const renderStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <>
                        <div className='container p-2'>
                            <p className='text-muted pb-1'>
                                Fields marked with{' '}
                                <span className='text-danger fw-bold'>*</span>{' '}
                                are required.
                            </p>
                            <div className='row'>
                                {/* Left Column */}
                                <div className='col-xs-12 col-sm-6'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Plant{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <select
                                            // className='form-control font-size-13'
                                            className={`form-control font-size-13 ${
                                                errors.plant ? 'is-invalid' : ''
                                            }`}
                                            name='plant'
                                            value={formData.plant || ''}
                                            onChange={handleInputChange}
                                        >
                                            <option value=''>
                                                Select Plant
                                            </option>
                                            <option value='LL-Logic'>
                                                LL - Logic
                                            </option>
                                            <option value='LA-Absolute'>
                                                LA - Absolute
                                            </option>
                                        </select>
                                        {errors.plant && (
                                            <div className='invalid-feedback'>
                                                {errors.plant}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Project Type{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <select
                                            //className='form-control font-size-13'
                                            className={`form-control font-size-13 ${
                                                errors.projectType
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='projectType'
                                            value={formData.projectType || ''}
                                            onChange={handleInputChange}
                                        >
                                            <option value=''>
                                                Select Project Type
                                            </option>
                                            <option value='LL-type1'>
                                                LL -Type1
                                            </option>
                                            <option value='LL-type2'>
                                                LL -Type2
                                            </option>
                                        </select>
                                        {errors.projectType && (
                                            <div className='invalid-feedback'>
                                                {errors.projectType}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            SO Number (Project Name){' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='text'
                                            //className='form-control font-size-13'
                                            className={`form-control font-size-13 ${
                                                errors.soNumber
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='soNumber'
                                            value={formData.soNumber || ''}
                                            onChange={handleInputChange}
                                            placeholder='Enter SO Number (Project Name)'
                                        />
                                        {errors.soNumber && (
                                            <div className='invalid-feedback'>
                                                {errors.soNumber}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            PO Number/Contract{' '}
                                        </label>
                                        <input
                                            type='text'
                                            className='form-control font-size-13'
                                            name='poNumber'
                                            value={formData.poNumber || ''}
                                            onChange={handleInputChange}
                                            placeholder='Enter PO Number/Contract'
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Description
                                        </label>
                                        <textarea
                                            className='form-control font-size-13'
                                            name='description'
                                            value={formData.description || ''}
                                            onChange={handleInputChange}
                                            placeholder='Enter Description'
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Description Of Equipment
                                        </label>
                                        <textarea
                                            className='form-control font-size-13'
                                            name='descriptionOfEquipment'
                                            value={
                                                formData.descriptionOfEquipment ||
                                                ''
                                            }
                                            onChange={handleInputChange}
                                            placeholder='Enter Description Of Equipment'
                                        />
                                    </div>

                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Planned Efforts (Hrs.){' '}
                                        </label>
                                        <input
                                            type='text'
                                            className='form-control font-size-13'
                                            name='plannedEffort'
                                            value={formData.plannedEffort || ''}
                                            onChange={handleInputChange}
                                            placeholder='Enter Planned Efforts (Hrs.)'
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Target Cost{' '}
                                        </label>
                                        <input
                                            type='text'
                                            className='form-control font-size-13'
                                            name='targetCost'
                                            value={formData.targetCost || ''}
                                            onChange={handleInputChange}
                                            placeholder='Enter Target Cost'
                                        />
                                    </div>

                                    <div className='mb-3 d-flex align-items-center'>
                                        <div className='form-check form-switch'>
                                            <input
                                                className='form-check-input'
                                                name='isActive'
                                                type='checkbox'
                                                checked={formData.isActive}
                                                onChange={handleInputChange}
                                            />
                                        </div>

                                        <label className='form-label me-2 custom-label'>
                                            Is Active
                                        </label>
                                    </div>
                                </div>

                                {/* Right Column */}
                                <div className='col-xs-12 col-sm-6'>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Customer{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <select
                                            //className='form-control font-size-13'
                                            className={`form-control font-size-13 ${
                                                errors.customer
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='customer'
                                            value={formData.customer || ''}
                                            onChange={handleInputChange}
                                        >
                                            <option value=''>
                                                Select Customer
                                            </option>
                                            <option value='customer1'>
                                                customer 1
                                            </option>
                                            <option value='customer2'>
                                                customer 2
                                            </option>
                                        </select>
                                        {errors.customer && (
                                            <div className='invalid-feedback'>
                                                {errors.customer}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Customer Delivery Address
                                        </label>
                                        <textarea
                                            className='form-control font-size-13'
                                            name='customerAddress'
                                            value={
                                                formData.customerAddress || ''
                                            }
                                            onChange={handleInputChange}
                                            placeholder='Enter Customer Delivery Address'
                                        />
                                    </div>

                                    <div className='mb-3'>
                                        <table className='table table-bordered'>
                                            <tbody>
                                                <tr>
                                                    <td className='fw-bold text-muted'>
                                                        Field
                                                    </td>

                                                    <td className='fw-bold text-muted'>
                                                        Details
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td>Contact Person</td>

                                                    <td>--</td>
                                                </tr>

                                                <tr>
                                                    <td>Contact Mobile</td>

                                                    <td>--</td>
                                                </tr>

                                                <tr>
                                                    <td>Contact Email</td>

                                                    <td>--</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Sponsor Contact Name{' '}
                                        </label>
                                        <input
                                            type='text'
                                            className='form-control font-size-13'
                                            name='sponsorContactName'
                                            value={
                                                formData.sponsorContactName ||
                                                ''
                                            }
                                            onChange={handleInputChange}
                                            placeholder='Enter Sponsor Contact Name'
                                        />
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Sponsor Contact Number{' '}
                                        </label>
                                        <input
                                            type='text'
                                            className='form-control font-size-13'
                                            name='sponsorContactNumber'
                                            value={
                                                formData.sponsorContactNumber ||
                                                ''
                                            }
                                            onChange={handleInputChange}
                                            placeholder='Enter Sponsor Contact Number'
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                );
            case 1:
                return (
                    <>
                        <div className='container p-2'>
                            <p className='text-muted pb-1'>
                                Fields marked with{' '}
                                <span className='text-danger fw-bold'>*</span>{' '}
                                are required.
                            </p>
                            <div className='row'>
                                <div
                                    className={`col-xs-12 col-sm-6 col-md-6 col-lg-6 col-xl-6`}
                                >
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Project Manager{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <select
                                            //className='form-control font-size-13'
                                            className={`form-control font-size-13 ${
                                                errors.projectManager
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='projectManager'
                                            value={
                                                formData.projectManager || ''
                                            }
                                            onChange={handleInputChange}
                                        >
                                            <option value=''>
                                                Select Project Manager
                                            </option>
                                            <option value='LL-R1'>
                                                LL - Rohit
                                            </option>
                                            <option value='LL-R2'>
                                                LA - Akshay
                                            </option>
                                        </select>
                                        {errors.projectManager && (
                                            <div className='invalid-feedback'>
                                                {errors.projectManager}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Project Co-ordinator{' '}
                                        </label>
                                        <select
                                            className='form-control font-size-13'
                                            name='projectCoordinator'
                                            value={
                                                formData.projectCoordinator ||
                                                ''
                                            }
                                            onChange={handleInputChange}
                                        >
                                            <option value=''>
                                                Select Project Co-ordinator
                                            </option>
                                            {/* Add dynamic project type options here */}
                                        </select>
                                    </div>
                                </div>
                                <div
                                    className={`col-xs-12 col-sm-6 col-md-6 col-lg-6 col-xl-6`}
                                >
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Sales Responsible{' '}
                                        </label>
                                        <select
                                            className='form-control font-size-13'
                                            name='saleResponsible'
                                            value={
                                                formData.saleResponsible || ''
                                            }
                                            onChange={handleInputChange}
                                        >
                                            <option value=''>
                                                Select Sales Responsible
                                            </option>
                                            {/* Add dynamic customer options here */}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                );
            case 2:
                return (
                    <>
                        <div className='container p-2'>
                            <p className='text-muted pb-1'>
                                Fields marked with{' '}
                                <span className='text-danger fw-bold'>*</span>{' '}
                                are required.
                            </p>
                            <div className='row'>
                                <div
                                    className={`col-xs-12 col-sm-4 col-md-4 col-lg-4 col-xl-4`}
                                >
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Orig. Delivery (As Per OA){' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='date'
                                            //className='form-control font-size-13'
                                            className={`form-control font-size-13 ${
                                                errors.origDeliveryDate
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='origDeliveryDate'
                                            value={
                                                formData.origDeliveryDate || ''
                                            }
                                            onChange={handleInputChange}
                                            placeholder='Enter Orig. Delivery (As Per OA)'
                                        />
                                        {errors.origDeliveryDate && (
                                            <div className='invalid-feedback'>
                                                {errors.origDeliveryDate}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Revised Delivery Date
                                        </label>
                                        <input
                                            type='date'
                                            className='form-control font-size-13'
                                            value={
                                                formData.revisedDeliveryDate ||
                                                ''
                                            }
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div
                                    className={`col-xs-12 col-sm-4 col-md-4 col-lg-4 col-xl-4`}
                                >
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Planned Start Date{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='date'
                                            //className='form-control font-size-13'
                                            className={`form-control font-size-13 ${
                                                errors.plannedStartDate
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='plannedStartDate'
                                            value={
                                                formData.plannedStartDate || ''
                                            }
                                            onChange={handleInputChange}
                                            placeholder='Enter Planned Start Date'
                                        />
                                        {errors.plannedStartDate && (
                                            <div className='invalid-feedback'>
                                                {errors.plannedStartDate}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Revised Start Date
                                        </label>
                                        <input
                                            type='date'
                                            className='form-control font-size-13'
                                            value={
                                                formData.revisedStartDate || ''
                                            }
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div
                                    className={`col-xs-12 col-sm-4 col-md-4 col-lg-4 col-xl-4`}
                                >
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Planned End Date{' '}
                                            <span className='text-danger'>
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type='date'
                                            //className='form-control font-size-13'
                                            className={`form-control font-size-13 ${
                                                errors.plannedEndDate
                                                    ? 'is-invalid'
                                                    : ''
                                            }`}
                                            name='plannedEndDate'
                                            value={
                                                formData.plannedEndDate || ''
                                            }
                                            onChange={handleInputChange}
                                            placeholder='Enter Planned End Date'
                                        />
                                        {errors.plannedEndDate && (
                                            <div className='invalid-feedback'>
                                                {errors.plannedEndDate}
                                            </div>
                                        )}
                                    </div>
                                    <div className='mb-3'>
                                        <label className='form-label custom-label'>
                                            Revised End Date
                                        </label>
                                        <input
                                            type='date'
                                            className='form-control font-size-13'
                                            value={
                                                formData.revisedEndDate || ''
                                            }
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                );
            case 3:
                if (!id) return null;
                return (
                    <>
                        <div className='container p-2'>
                            <div className='mt-3'>
                                <button
                                    type='button'
                                    onClick={handleTeamMember}
                                    //   variant='primary'
                                    class='btn btn-primary mb-3'
                                    style={{
                                        width: '162px',
                                        height: '38px',
                                        fontSize: '13px',
                                    }}
                                >
                                    Add Team Members
                                </button>
                                <div className='table-container'>
                                    <table
                                        class='table table-striped table-bordered table-hover custom-table'
                                        style={{ overflowX: 'auto' }}
                                    >
                                        <thead>
                                            <tr>
                                                <th>
                                                    Task{' '}
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>
                                                    Planned Start Date
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>
                                                    Planned End Date
                                                    <span className='text-danger ms-1'>
                                                        *
                                                    </span>
                                                </th>
                                                <th>Manager</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {teamMember.map(
                                                (contact, index) => (
                                                    <tr key={index}>
                                                        <td>
                                                            <select
                                                                className={`form-control ${
                                                                    errors[
                                                                        `teamMember.${index}.team`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.team
                                                                }
                                                                onChange={(e) =>
                                                                    handleTeamChange(
                                                                        index,
                                                                        'team',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            >
                                                                <option value=''>
                                                                    Select Team
                                                                </option>
                                                                {teams.map(
                                                                    (team) => (
                                                                        <option
                                                                            key={
                                                                                team.id
                                                                            }
                                                                            value={
                                                                                team.name
                                                                            }
                                                                        >
                                                                            {
                                                                                team.name
                                                                            }
                                                                        </option>
                                                                    )
                                                                )}
                                                            </select>
                                                            {errors[
                                                                `teamMember.${index}.team`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `teamMember.${index}.team`
                                                                        ]
                                                                    }
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <select
                                                                className={`form-control ${
                                                                    errors[
                                                                        `teamMember.${index}.role`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.role
                                                                }
                                                                onChange={(e) =>
                                                                    handleTeamChange(
                                                                        index,
                                                                        'role',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            >
                                                                <option value=''>
                                                                    Select Role
                                                                </option>
                                                                {roles.map(
                                                                    (role) => (
                                                                        <option
                                                                            key={
                                                                                role.id
                                                                            }
                                                                            value={
                                                                                role.name
                                                                            }
                                                                        >
                                                                            {
                                                                                role.name
                                                                            }
                                                                        </option>
                                                                    )
                                                                )}
                                                            </select>
                                                            {errors[
                                                                `teamMember.${index}.role`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `teamMember.${index}.role`
                                                                        ]
                                                                    }
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <select
                                                                className={`form-control ${
                                                                    errors[
                                                                        `teamMember.${index}.member`
                                                                    ]
                                                                        ? 'is-invalid'
                                                                        : ''
                                                                }`}
                                                                value={
                                                                    contact.member
                                                                }
                                                                onChange={(e) =>
                                                                    handleTeamChange(
                                                                        index,
                                                                        'member',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            >
                                                                <option value=''>
                                                                    Select Team
                                                                    Member
                                                                </option>
                                                                {teamMembers.map(
                                                                    (
                                                                        member
                                                                    ) => (
                                                                        <option
                                                                            key={
                                                                                member.id
                                                                            }
                                                                            value={
                                                                                member.name
                                                                            }
                                                                        >
                                                                            {
                                                                                member.name
                                                                            }
                                                                        </option>
                                                                    )
                                                                )}
                                                            </select>
                                                            {errors[
                                                                `teamMember.${index}.member`
                                                            ] && (
                                                                <div className='invalid-feedback'>
                                                                    {
                                                                        errors[
                                                                            `teamMember.${index}.member`
                                                                        ]
                                                                    }
                                                                </div>
                                                            )}
                                                        </td>
                                                        <td>
                                                            <select
                                                                className='form-control'
                                                                value={
                                                                    contact.manager
                                                                }
                                                                onChange={(e) =>
                                                                    handleTeamChange(
                                                                        index,
                                                                        'manager',
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                            >
                                                                <option value=''>
                                                                    Select
                                                                    Manager
                                                                </option>
                                                                {managers.map(
                                                                    (
                                                                        manager
                                                                    ) => (
                                                                        <option
                                                                            key={
                                                                                manager.id
                                                                            }
                                                                            value={
                                                                                manager.name
                                                                            }
                                                                        >
                                                                            {
                                                                                manager.name
                                                                            }
                                                                        </option>
                                                                    )
                                                                )}
                                                            </select>
                                                        </td>
                                                        <td>
                                                            <button
                                                                type='button'
                                                                class='btn btn-danger btn-sm'
                                                                onClick={() =>
                                                                    handleRemoveTeam(
                                                                        index
                                                                    )
                                                                }
                                                            >
                                                                X
                                                            </button>
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </>
                );

            case 4:
                if (!id) return null;
                return (
                    <>
                        <div className='container p-2'>
                            <Accordion items={accordionItems} />
                        </div>
                    </>
                );
            default:
                return null;
        }
    };

    return (
        <>
            <CustomBreadcrumb />
            <div className='maincontainerwrapper'>
                <div className='card'>
                    <TabsStepper
                        steps={steps}
                        renderStepContent={renderStepContent}
                        onSubmit={handleSubmit}
                        showSubmitButton={true}
                    />
                </div>
            </div>
        </>
    );
};

export default CreateProject;
