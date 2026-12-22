import React from 'react';

class RegistrationForm extends React.Component {
  state = { name: '', email: '', password: '', errors: {} };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  validate() {
    const { name, email, password } = this.state;
    let errors = {};

    if (!name.trim()) errors.name = 'Name is required';
    else if (name.trim().length < 3) errors.name = 'Minimum 3 letters';

    if (!email.trim()) errors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Invalid email';

    if (!password) errors.password = 'Password is required';
    else if (password.length < 8) errors.password = 'Minimum 8 characters';

    this.setState({ errors });
    return Object.keys(errors).length === 0;
  }

  handleSubmit = (e) => {
    e.preventDefault();

    if (this.validate()) {
      alert('Form submitted!');
      this.setState({ name: '', email: '', password: '', errors: {} });
    }
  };

  render() {
    const { name, email, password, errors } = this.state;

    return (
      <div>
        <h1>Registration Form</h1>
        <form onSubmit={this.handleSubmit} noValidate>

          <input name="name" placeholder="Name" value={name}
            onChange={this.handleChange} />
          <p>{errors.name}</p>

          <input type="email" name="email" placeholder="Email"
            value={email} onChange={this.handleChange} />
          <p>{errors.email}</p>

          <input type="password" name="password" placeholder="Password"
            value={password} onChange={this.handleChange} />
          <p>{errors.password}</p>

          <button type="submit">Register</button>
        </form>
      </div>
    );
  }
}

export default RegistrationForm;  





import React from 'react';
import ReactDOM from 'react-dom/client';
import RegistrationForm from './RegistrationForm';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <RegistrationForm />
);






body {
  font-family: Arial;
  background-color: #f5f5f5;
  display: flex;
  justify-content: center;
  margin-top: 100px;
}

form {
  background: white;
  padding: 20px;
  width: 300px;
}

h1 {
  text-align: center;
  color: darkblue;
}

input {
  width: 100%;
  padding: 8px;
  margin: 8px 0;
  box-sizing: border-box;
}

p {
  color: red;
  font-size: 12px;
}

button {
  width: 100%;
  padding: 8px;
  background: darkblue;
  color: white;
  border: none;
}
