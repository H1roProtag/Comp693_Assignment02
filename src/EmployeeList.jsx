import EmployeeFilter from './EmployeeFilter.jsx'
import EmployeeAdd from './EmployeeAdd.jsx'

function EmployeeRow(props) {
    const employee = props.employee
    return (
        <tr>
            <td>{employee._id}</td>
            <td>{employee.name}</td>
            <td>{employee.ext || employee.position}</td>
            <td>{employee.email}</td>
            <td>{employee.title || employee.level}</td>
            <td>{employee.dateHired.toDateString()}</td>
            <td>{employee.currentlyEmployed ? 'Yes' : 'No'}</td>
        </tr>
    )
}

function EmployeeTable(props) {
    const employeeRows = props.employees.map(employee =>
        <EmployeeRow key={employee._id} employee={employee}/>)
    return (
        <table className="bordered-table">
            <thead>
                <tr>
                    <th>_ID</th>
                    <th>Name</th>
                    <th>Position</th>
                    <th>Email</th>
                    <th>Level</th>
                    <th>Date Hired</th>
                    <th>Currently Employed?</th>
                </tr>
            </thead>
            <tbody>
                {employeeRows}
            </tbody>
        </table>
    )
}

export default class EmployeeList extends React.Component {
    constructor() {
        super()
        this.state = { employees: [] }
        this.createEmployee = this.createEmployee.bind(this)
    }
    componentDidMount() {
        this.loadData()
    }
    loadData() {
        fetch('/api/employees')
            .then(response => response.json())
            .then(data => {
                console.log('Total count of employees', data.count);
                
                data.employees.forEach(employee => {
                    employee.dateHired = new Date(employee.dateHired);
                    employee.ext = employee.position;  
                    employee.title = employee.level;  
                });
                
                this.setState({ employees: data.employees });
            })
            .catch(error => {
                console.log('Error', error);
            });
    }
    createEmployee(employee) {
        fetch('/api/employees', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(employee)
        })
        .then(response => response.json())
        .then(newEmployee => {
            newEmployee.dateHired = new Date(newEmployee.dateHired);
            
            newEmployee.ext = newEmployee.position; 
            newEmployee.title = newEmployee.level; 
            const newEmployees = this.state.employees.concat(newEmployee);
            
            this.setState({ employees: newEmployees });
            console.log('Total count of employees', newEmployees.length);
        })
        .catch(error => {
            console.log('Error', error);
        });
    }
    render() {
        return (
            <React.Fragment>
                <h1>Employee Management Application</h1>
                <EmployeeFilter />
                <hr />
                <EmployeeTable employees={this.state.employees} />
                <hr />
                <EmployeeAdd createEmployee={this.createEmployee} />
            </React.Fragment>
        )
    }
}