import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [role, setRole] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if(name.length < 3 || !email.includes('@') || password.length < 6 || !role){
      alert('Please fill all fields correctly and select a role');
      return;
    }

    // Save user info in localStorage for demo
    const userData = { name, email, password, address, role };
    localStorage.setItem('user_' + email, JSON.stringify(userData));
    localStorage.setItem('role', role);
    localStorage.setItem('email', email);

    alert('Signup successful!');

    // Redirect to correct dashboard
    if(role === 'store') navigate('/store-owner');
    else navigate('/user');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Signup</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input type="text" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required style={styles.input} />
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required style={styles.input} />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required style={styles.input} />
        <input type="text" placeholder="Address" value={address} onChange={e=>setAddress(e.target.value)} style={styles.input} />
        <select value={role} onChange={e=>setRole(e.target.value)} required style={styles.input}>
          <option value="">Select Role</option>
          <option value="store">Store Owner</option>
          <option value="user">Normal User</option>
        </select>
        <button type="submit" style={styles.button}>Signup</button>
      </form>
    </div>
  );
}

const styles = {
  container: { padding:'50px', textAlign:'center', background:'#f0f8ff', minHeight:'100vh', fontFamily:'Arial, sans-serif' },
  title: { fontSize:'32px', color:'#00796b', marginBottom:'30px' },
  form: { display:'flex', flexDirection:'column', gap:'15px', maxWidth:'350px', margin:'auto', background:'#ffffff', padding:'25px', borderRadius:'12px', boxShadow:'0 8px 20px rgba(0,0,0,0.1)' },
  input: { padding:'12px', borderRadius:'8px', border:'1px solid #ccc', fontSize:'16px' },
  button: { padding:'12px', borderRadius:'8px', border:'none', background:'#00796b', color:'white', fontSize:'16px', cursor:'pointer' }
};

export default Signup;
