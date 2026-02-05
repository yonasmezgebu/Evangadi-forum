import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "./axiosConfig";
import { AppState } from "../App.jsx";
import styles from "./Style/questionDetail.module.css"; // Import CSS Module

function QuestionDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useContext(AppState);
  const [question, setQuestion] = useState(null);//why say null ?????????????????????????
  const [answers, setAnswers] = useState([]);
  const [newAnswer, setNewAnswer] = useState(""); //explain two of them one by one???????????

  useEffect(() => {
    async function fetchData() {
      try {
        const qRes = await axios.get(`/questions/${id}`);
        setQuestion(qRes.data);

        const aRes = await axios.get(`/answers/${id}`);
        setAnswers(aRes.data);
      } catch (error) {
        console.error("Error fetching question/answers:", error.response?.data);
      }
    }
    fetchData();
  }, [id]);




  async function handleAnswerSubmit(e) {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!newAnswer.trim()) return;

//(!newAnswer.trim())  what does mean??????????????????????????
    try {
      await axios.post(
        "/answers",
        { questionid: id, answer: newAnswer },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setNewAnswer("");// what is the value of these?????????????????????????
      const aRes = await axios.get(`/answers/${id}`);
      setAnswers(aRes.data);
      alert("Answer posted successfully!");
      navigate(`/`);
    } catch (error) {
      alert(error.response?.data?.message || "Error posting answer");
    }
  }

  if (!question) return <p className={styles.loading}>Loading...</p>;




  return (
    <div className={styles.container}>
      <div className={styles.questionCard}>
        <h2 className={styles.questionTitle}>{question.title}</h2>
        <p className={styles.questionDesc}>{question.description}</p>
        <p className={styles.questionMeta}><em>Asked by: {question.username}</em></p>
      </div>

      <h3 className={styles.sectionTitle}>Answers</h3>
      {answers.length === 0 ? (
        <p className={styles.empty}>No answers yet.</p>
      ) : (
        <div className={styles.answers}>
          {answers.map((ans) => (
            <div key={ans.answerid} className={styles.answerCard}>
              <p className={styles.answerText}>{ans.answer}</p>
              <small className={styles.answerMeta}>By {ans.username}</small>
            </div>
          ))}
        </div>
      )}





      {user && (
        <form onSubmit={handleAnswerSubmit} className={styles.form}>
          <textarea
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            placeholder="Write your answer..."
            className={styles.textarea}
          />
          <button type="submit" className={styles.button}>Submit Answer</button>
        </form>
      )}


    </div>
  );
}

export default QuestionDetail;


// what is the porspose of user in here;