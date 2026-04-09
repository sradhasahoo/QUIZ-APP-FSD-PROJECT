import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const categoryIcons = {
  Science: '🔬', History: '📜', Sports: '⚽', Movies: '🎬',
  Technology: '💻', Music: '🎵', Geography: '🌍', General: '🧠'
};

export default function Dashboard() {
  const [categories, setCategories] = useState([]);
  const [scores, setScores] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    API.get('/quiz/categories').then(r => setCategories(r.data));
    API.get('/scores/my').then(r => setScores(r.data));
  }, []);

  const logout = () => { localStorage.clear(); navigate('/login'); };

  return (
    <div style={styles.page}>
      <div style={styles.navbar}>
        <h2 style={{color:'#6c63ff', margin:0}}>🧠 QuizMaster</h2>
        <div>
          {user?.role === 'admin' && <button style={styles.adminBtn} onClick={() => navigate('/admin')}>Admin Panel</button>}
          <span style={{marginRight:'1rem'}}>Hi, {user?.username}!</span>
          <button style={styles.logoutBtn} onClick={logout}>Logout</button>
        </div>
      </div>

      <div style={styles.content}>
        <h2>Choose a Category</h2>
        <div style={styles.grid}>
          {categories.map(cat => (
            <div key={cat} style={styles.card} onClick={() => navigate(`/quiz/${cat}`)}>
              <div style={styles.icon}>{categoryIcons[cat] || '❓'}</div>
              <h3>{cat}</h3>
              <p style={{color:'#888', fontSize:'0.85rem'}}>10 Questions • 15s each</p>
            </div>
          ))}
        </div>

        {scores.length > 0 && (
          <div style={{marginTop:'2rem'}}>
            <h2>Your Recent Scores</h2>
            <table style={styles.table}>
              <thead><tr><th>Category</th><th>Score</th><th>Date</th></tr></thead>
              <tbody>
                {scores.slice(0,5).map((s,i) => (
                  <tr key={i}>
                    <td>{s.category}</td>
                    <td>{s.score}/{s.total}</td>
                    <td>{new Date(s.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight:'100vh', background:'#f0f2f5' },
  navbar: { background:'white', padding:'1rem 2rem', display:'flex', justifyContent:'space-between', alignItems:'center', boxShadow:'0 2px 8px rgba(0,0,0,0.1)' },
  content: { padding:'2rem' },
  grid: { display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(180px, 1fr))', gap:'1rem', marginTop:'1rem' },
  card: { background:'white', borderRadius:'12px', padding:'1.5rem', textAlign:'center', cursor:'pointer', boxShadow:'0 2px 8px rgba(0,0,0,0.08)', transition:'transform 0.2s', ':hover':{transform:'scale(1.05)'} },
  icon: { fontSize:'2.5rem', marginBottom:'0.5rem' },
  logoutBtn: { padding:'6px 14px', background:'#ff4d4d', color:'white', border:'none', borderRadius:'6px', cursor:'pointer' },
  adminBtn: { padding:'6px 14px', background:'#6c63ff', color:'white', border:'none', borderRadius:'6px', cursor:'pointer', marginRight:'1rem' },
  table: { width:'100%', borderCollapse:'collapse', background:'white', borderRadius:'8px', overflow:'hidden' },
};