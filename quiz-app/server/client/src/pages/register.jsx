import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';

export default function Register() {
  const [form, setForm] = useState({ username:'', email:'', password:'' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      await API.post('/auth/register', form);
      setMsg('Registered! Redirecting...');
      setTimeout(() => navigate('/login'), 1500);
    } catch (e) { setMsg(e.response?.data?.msg || 'Error'); }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🧠 QuizMaster</h2>
        <h3>Register</h3>
        {msg && <p>{msg}</p>}
        <input style={styles.input} placeholder="Username" onChange={e => setForm({...form, username: e.target.value})} />
        <input style={styles.input} placeholder="Email" onChange={e => setForm({...form, email: e.target.value})} />
        <input style={styles.input} placeholder="Password" type="password" onChange={e => setForm({...form, password: e.target.value})} />
        <button style={styles.btn} onClick={handleSubmit}>Register</button>
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', height:'100vh', background:'#f0f2f5' },
  card: { background:'white', padding:'2rem', borderRadius:'12px', boxShadow:'0 4px 20px rgba(0,0,0,0.1)', width:'350px', textAlign:'center' },
  title: { color:'#6c63ff', fontSize:'2rem' },
  input: { width:'100%', padding:'10px', margin:'8px 0', borderRadius:'8px', border:'1px solid #ddd', boxSizing:'border-box' },
  btn: { width:'100%', padding:'10px', background:'#6c63ff', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', fontSize:'1rem', marginTop:'8px' },
};