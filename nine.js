{
  "employees": [
    {
      "id": 1,
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@gmail.com"
    },
    {
      "id": 2,
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "jane@gmail.com"
    }
  ]
}





import React, {useState, useEffect} from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:5000/employees';

function App() {
  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = useState(null);

  const load = () => {
    axios.get(API).then(res => setEmployees(res.data));
  };

  useEffect(() => { load(); }, []);

  const save = async e => {
    e.preventDefault();

    if (employee.id)
      await axios.put(API + '/' + employee.id, employee);
    else
      await axios.post(API, employee);

    setEmployee(null);
    load();
  };

  const del = async id => {
    await axios.delete(API + '/' + id);
    load();
  };

  return (
    <div>
      <h2>Employee Management</h2>

      <button onClick={() => setEmployee({firstName:'', lastName:'', email:''})}>
        Add Employee
      </button>

      {employee && <form onSubmit={save}>
        <input placeholder="First Name" required value={employee.firstName}
          onChange={e => setEmployee({...employee, firstName:e.target.value})} />

        <input placeholder="Last Name" required value={employee.lastName}
          onChange={e => setEmployee({...employee, lastName:e.target.value})} />

        <input placeholder="Email" required value={employee.email}
          onChange={e => setEmployee({...employee, email:e.target.value})} />

        <button>Save</button>
        <button type="button" onClick={() => setEmployee(null)}>Cancel</button>
      </form>}

      <table border="1">
        <tr>
          <th>First Name</th><th>Last Name</th>
          <th>Email</th><th>Actions</th>
        </tr>

        {employees.map(emp => <tr key={emp.id}>
          <td>{emp.firstName}</td>
          <td>{emp.lastName}</td>
          <td>{emp.email}</td>
          <td>
            <button onClick={() => setEmployee(emp)}>Edit</button>
            <button onClick={() => del(emp.id)}>Delete</button>
          </td>
        </tr>)}
      </table>
    </div>
  );
}

export default App;







body {
  font-family: Arial;
  margin: 30px;
}

h2 {
  color: rgb(0, 0, 0);
}

input {
  padding: 8px;
  margin: 5px;
}

button {
  padding: 8px;
  margin: 5px;
  background: rgb(217, 217, 217);
  border: 1px solid black;
}

table {
  margin-top: 20px;
  border-collapse: collapse;
}

th, td {
  padding: 10px;
}
