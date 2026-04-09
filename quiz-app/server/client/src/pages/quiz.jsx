import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api';

export default function Quiz() {
  const { category } = useParams();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(15);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    API.get(`/quiz/${category}`).then(r => setQuestions(r.data));
  }, [category]);

  useEffect(() => {
    if (answered) return;
    if (timer === 0) { handleNext(true); return; }
    const t = setTimeout(() => setTimer(t => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, answered]);

  const handleSelect = (opt) => {
    if (answered) return;
    setAnswered(true);
    setSelected(opt);
    if (opt === questions[current].correctAnswer) setScore(s => s + 1);
  };

  const handleNext = (timedOut = false) => {
    if (current + 1 >= questions.length) {
      API.post('/scores', { category, score: timedOut ? score : score, total: questions.length });
      navigate('/results', { state: { score: timedOut ? score : score, total: questions.length, category } });
      return;
    }
    setCurrent(c => c + 1);
    setSelected(null);
    setAnswered(false);
    setTimer(15);
  };

  if (!questions.length) return <div style={{textAlign:'center', padding:'3rem'}}>Loading...</div>;

  const q = questions[current];
  const progress = ((current) / questions.length) * 100;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.topRow}>
          <span>{category}</span>
          <span style={{...styles.timer, color: timer <= 5 ? 'red' : '#6c63ff'}}>⏱ {timer}s</span>
          <span>Q {current+1}/{questions.length}</span>
        </div>
        <div style={styles.progressBar}><div style={{...styles.progress, width:`${progress}%`}} /></div>
        <h3 style={styles.question}>{q.questionText}</h3>
        <div style={styles.options}>
          {q.options.map(opt => {
            let bg = 'white';
            if (answered) {
              if (opt === q.correctAnswer) bg = '#d4edda';
              else if (opt === selected) bg = '#f8d7da';
            }
            return (
              <div key={opt} style={{...styles.option, background: bg}} onClick={() => handleSelect(opt)}>
                {opt}
              </div>
            );
          })}
        </div>
        {answered && (
          <button style={styles.nextBtn} onClick={() => handleNext()}>
            {current+1 >= questions.length ? 'See Results' : 'Next →'}
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', minHeight:'100vh', background:'#f0f2f5', padding:'1rem' },
  card: { background:'white', borderRadius:'16px', padding:'2rem', width:'100%', maxWidth:'600px', boxShadow:'0 4px 20px rgba(0,0,0,0.1)' },
  topRow: { display:'flex', justifyContent:'space-between', marginBottom:'1rem', fontWeight:'bold' },
  timer: { fontSize:'1.2rem', fontWeight:'bold' },
  progressBar: { background:'#eee', borderRadius:'10px', height:'8px', marginBottom:'1.5rem' },
  progress: { background:'#6c63ff', height:'8px', borderRadius:'10px', transition:'width 0.3s' },
  question: { fontSize:'1.2rem', marginBottom:'1.5rem', lineHeight:'1.5' },
  options: { display:'flex', flexDirection:'column', gap:'0.75rem' },
  option: { padding:'12px 16px', border:'2px solid #eee', borderRadius:'10px', cursor:'pointer', transition:'all 0.2s', fontSize:'1rem' },
  nextBtn: { marginTop:'1.5rem', width:'100%', padding:'12px', background:'#6c63ff', color:'white', border:'none', borderRadius:'10px', cursor:'pointer', fontSize:'1rem' },
};