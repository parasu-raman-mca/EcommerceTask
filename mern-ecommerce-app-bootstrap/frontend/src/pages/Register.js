import React, { useState } from 'react';
import { register } from '../api';

function Register() {
  const [form, setForm] = useState({ username: '', password: '', role: 'user' });

  const handleSubmit = async e => {
    e.preventDefault();
    await register(form);
    alert('Registered successfully!');
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Username" onChange={e => setForm({ ...form, username: e.target.value })} />
        <input className="form-control mb-2" type="password" placeholder="Password" onChange={e => setForm({ ...form, password: e.target.value })} />
        <select className="form-select mb-2" onChange={e => setForm({ ...form, role: e.target.value })}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <button className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}

export default Register;
