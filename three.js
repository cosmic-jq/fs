import React, { Component } from 'react';

class Header extends Component {
  render() {
    return (
      <div>
        <h1 align="center">RESUME</h1>
        <h2>Personal details</h2>
        <p>Name:{this.props.name}</p>
        <p>Email: {this.props.email}</p>
      </div>
    );
  }
}

export default Header;






import React from 'react';

function Education(props) {
  return (
    <div>
      <h2>Education</h2>
      <table border="1" cellPadding="8">
        <tbody>
          <tr>
            <th>Degree</th>
            <th>College</th>
            <th>Year</th>
            <th>Grade</th>
          </tr>
          <tr>
            <td>{props.degree}</td>
            <td>{props.college}</td>
            <td>{props.year}</td>
            <td>{props.grade}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}


export default Education;







import React from 'react';

function Experience(props) {
  return (
    <div>
      <h2>Experience</h2>
      <p>{props.exp}</p>
    </div>
  );
}

export default Experience;






import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Header from './Resume/Header';
import Education from './Resume/Education';
import Experience from './Resume/Experience';

function App() {
  return (
    <div className="resume">
      <Header name="ABC" email="abc@gmail.com" />

      <hr />

      <Education
        degree="BCA"
        college="ABC College"
        year="2025"
        grade="9.0"
      />

      <hr />

      <Experience exp="2 years of experience in software development." />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);









body {
  font-family: Arial, sans-serif;
  background-color: #eeeeee;
  margin: 0;
  padding: 30px;
}

.resume {
  background-color: white;
  max-width: 800px;
  margin: auto;
  padding: 30px 40px;
  min-height: 500px;
}

h1 {
  text-align: center;
  color: darkblue;
}

h2 {
  color: darkblue;
}

hr {
  border: 0;
  border-top: 1px solid #cccccc;
  margin: 20px 0;
}

table {
  border-collapse: collapse;
  width: 100%;
}

th, td {
  border: 1px solid #cccccc;
  padding: 10px;
  text-align: left;
}

th {
  background-color: #eeeeee;
}
                                                            
