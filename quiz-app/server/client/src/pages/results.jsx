import { useLocation, useNavigate } from 'react-router-dom';

export default function Results() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { score, total, category } = state || {};
  const percent = Math.round((score / total) * 100);
  const emoji = percent >= 80 ? '🏆' : percent >= 50 ? '😊' : '😅';

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.emoji}>{emoji}</div>
        <h2>Quiz Complete!</h2>
        <h3 style={{color:'#888'}}>{category}</h3>
        <div style={styles.scoreBig}>{score}<span style={{fontSize:'1.5rem'}}>/{total}</span></div>
        <div style={styles.percent}>{percent}%</div>
        <p style={styles.msg}>
          {percent >= 80 ? 'Excellent work! 🎉' : percent >= 50 ? 'Good job! Keep practicing!' : 'Keep trying, you\'ll improve!'}
        </p>
        <button style={styles.btn} onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', minHeight:'100vh', background:'#f0f2f5' },
  card: { background:'white', borderRadius:'16px', padding:'3rem', textAlign:'center', boxShadow:'0 4px 20px rgba(0,0,0,0.1)', width:'350px' },
  emoji: { fontSize:'4rem' },
  scoreBig: { fontSize:'4rem', fontWeight:'bold', color:'#6c63ff' },
  percent: { fontSize:'1.5rem', color:'#888', marginBottom:'1rem' },
  msg: { color:'#555', marginBottom:'1.5rem' },
  btn: { width:'100%', padding:'12px', background:'#6c63ff', color:'white', border:'none', borderRadius:'10px', cursor:'pointer', fontSize:'1rem' },
};