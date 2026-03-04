import React, { useEffect, useState } from 'react'
import { listEmployees, deleteEmployee } from '../Services/EmployeeServices';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponent = () => {

    const [employees, setEmployee] = useState([]);

    const navigator = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, [])

    function getAllEmployees(){
        listEmployees().then((response) => {
            setEmployee(response.data);
        }).catch(error => {
            console.error(error);
        })
    }

    function addNewEmployee(){
        navigator('/add-employee')
    }

    function updateEmployee(id){
        navigator(`/edit-employee/${id}`);
    }

    function removeEmployee(id){
        deleteEmployee(id).then((response)=>{
            getAllEmployees();
        }).catch(error=>{
            console.error(error);
        })
    }

    return (
        <div className='container'>
            <h2>List of Employees</h2>
            <button className='btn btn-primary' onClick={addNewEmployee}>Add Employee</button>
            <br /><br />
            <table className='table table-striped table-bordered'>
                <thead>
                    <tr>
                        <th>Employee ID</th>
                        <th>Employee First Name</th>
                        <th>Employee Last Name</th>
                        <th>Employee Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.firstName}</td>
                            <td>{employee.lastName}</td>
                            <td>{employee.email}</td>
                            <td>
                                <button
                                    className='btn btn-info'
                                    onClick={() => updateEmployee(employee.id)}
                                >
                                    Update
                                </button>

                                <button
                                    className='btn btn-danger'
                                    style={{marginLeft:"10px"}}
                                    onClick={() => removeEmployee(employee.id)}
                                >
                                    Delete
                                </button>

                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ListEmployeeComponent