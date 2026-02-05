import { useRef } from 'react';
import axios from '../pages/axiosConfig.js';
import { useNavigate } from 'react-router-dom';
import styles from './Style/AskQuestion.module.css'; // Import CSS Module

function AskQuestion() {
  const titleRef = useRef();
  const descRef = useRef();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const token = localStorage.getItem('token');

    const title = titleRef.current.value.trim();
    const description = descRef.current.value.trim();

    if (!title || !description) {
      alert("Title and description are required!");
      return;
    }
//what is the advantage of trim()???????????????????????????????????
    try {
      await axios.post(
        '/questions',
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert('Question posted successfully!');
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || 'Error posting question');
      console.error(error.response?.data || error.message);
    }
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Ask a Question</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.field}>
          <label className={styles.label}>Title:</label>
          <input ref={titleRef} placeholder="Title" className={styles.input} />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Description:</label>
          <textarea ref={descRef} placeholder="Description" className={styles.textarea}></textarea>
        </div>

        <button type="submit" className={styles.button}>Ask</button>
      </form>
    </div>
  );
}

export default AskQuestion;




