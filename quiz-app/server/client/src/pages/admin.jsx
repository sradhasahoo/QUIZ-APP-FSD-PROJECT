import { useEffect, useState } from 'react';
import API from '../api';

const categories = ['Science','History','Sports','Movies','Technology','Music','Geography','General'];

export default function Admin() {
  const [questions, setQuestions] = useState([]);
  const [form, setForm] = useState({ category:'Science', questionText:'', options:['','','',''], correctAnswer:'', difficulty:'medium' });

  useEffect(() => { API.get('/admin/questions').then(r => setQuestions(r.data)); }, []);

  const handleOptionChange = (i, val) => {
    const opts = [...form.options]; opts[i] = val;
    setForm({...form, options: opts});
  };

  const handleAdd = async () => {
    await API.post('/admin/questions', form);
    const r = await API.get('/admin/questions');
    setQuestions(r.data);
    setForm({ category:'Science', questionText:'', options:['','','',''], correctAnswer:'', difficulty:'medium' });
  };

  const handleDelete = async (id) => {
    await API.delete(`/admin/questions/${id}`);
    setQuestions(questions.filter(q => q._id !== id));
  };

  return (
    <div style={styles.page}>
      <h2 style={{color:'#6c63ff'}}>🛠 Admin Panel</h2>
      <div style={styles.form}>
        <h3>Add New Question</h3>
        <select style={styles.input} value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <input style={styles.input} placeholder="Question text" value={form.questionText}
          onChange={e => setForm({...form, questionText: e.target.value})} />
        {form.options.map((opt, i) => (
          <input key={i} style={styles.input} placeholder={`Option ${i+1}`} value={opt}
            onChange={e => handleOptionChange(i, e.target.value)} />
        ))}
        <input style={styles.input} placeholder="Correct Answer (must match one option exactly)" value={form.correctAnswer}
          onChange={e => setForm({...form, correctAnswer: e.target.value})} />
        <button style={styles.btn} onClick={handleAdd}>Add Question</button>
      </div>

      <h3>All Questions ({questions.length})</h3>
      {questions.map(q => (
        <div key={q._id} style={styles.qCard}>
          <strong>[{q.category}]</strong> {q.questionText}
          <button style={styles.delBtn} onClick={() => handleDelete(q._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  page: { padding:'2rem', maxWidth:'800px', margin:'0 auto' },
  form: { background:'white', padding:'1.5rem', borderRadius:'12px', boxShadow:'0 2px 8px rgba(0,0,0,0.1)', marginBottom:'2rem' },
  input: { width:'100%', padding:'10px', margin:'6px 0', borderRadius:'8px', border:'1px solid #ddd', boxSizing:'border-box' },
  btn: { width:'100%', padding:'10px', background:'#6c63ff', color:'white', border:'none', borderRadius:'8px', cursor:'pointer', marginTop:'8px' },
  qCard: { background:'white', padding:'1rem', borderRadius:'8px', marginBottom:'0.5rem', boxShadow:'0 1px 4px rgba(0,0,0,0.08)', display:'flex', justifyContent:'space-between', alignItems:'center' },
  delBtn: { padding:'4px 10px', background:'#ff4d4d', color:'white', border:'none', borderRadius:'6px', cursor:'pointer' },
};