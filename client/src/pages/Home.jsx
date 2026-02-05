import { useContext, useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AppState } from "../App.jsx";
import axios from "./axiosConfig";
import styles from './Style/home.module.css';

function Home() {
  const { user, setUser } = useContext(AppState);
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    if (user === null) {
      navigate("/login");
    }
  }, [user, navigate]);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const { data } = await axios.get("/questions");
        setQuestions(data);
      } catch (error) {
        console.log("Error fetching questions:", error.response?.data);
      }
    }
    fetchQuestions();
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  }

  if (!user) {
    return null;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Home Page</h1>
      <h2 className={styles.subtitle}>Nice to see you, {user.username}</h2>

      <button className={styles.logout} onClick={handleLogout}>Logout</button>

      <Link to="/ask">
        <button className={styles.ask}>Ask a Question</button>
      </Link>

      <h3 className={styles.sectionTitle}>Recent Questions</h3>


      {questions.length === 0 ? (
        <p className={styles.empty}>No questions yet.</p>
      ) : (
        <div className={styles.questions}>
          {questions.map((q) => (


            <div key={q.questionid} className={styles.questionCard}> 
            
              <h4 className={styles.questionTitle}>{q.title}</h4>
              <p className={styles.questionDesc}>{q.description}</p>
              <p className={styles.questionMeta}><em>Asked by: {q.username}</em></p>
              <Link to={`/question/${q.questionid}`} className={styles.viewLink}>
                View Answers
              </Link>



            </div>
          ))}
        </div>
      )}




   </div>
 );
}

export default Home;

//????????? how can haide that key from the page

// import { useEffect, useState, useContext } from 'react';
// import {useNavigate, Link} from 'react-router-dom';
// import axios from './axiosConfig'
// import {AppState} from '../App.jsx'


// function Home(){
//   const {user, setUser} = useContext(AppState);
//   const navigate =useNavigate();
//   const [questions, setQuestions]= useState([]);

//   useEffect(()=>{
//     if(user===null){
//       navigate('/login');
//     }
//   },[user, navigate])

// useEffect(()=>{
//   async function feachQuestions() {
//     try{
//       const {data} = await axios.get('/questions');
// setQuestions(data);
//     }catch(error){
//       alert('error feaching questions',error.response?.data);
//     }
    
//   }
//   feachQuestions();
// }, []);

// function handleLogout(){
//   localStorage.removeItem('token')
//   setUser(null);
//   navigate('/login')
// }

// if(!user){
//   return null;

// }

// return(
//   <div>


// <h1>Home Page</h1>
// <h1>Nice to see you!{user.username}</h1>
// <button onClick={handleLogout}>LogOut</button>

// <Link to="/ask">
// <button>ask a Question</button>
// </Link>
// <h3>Recent Questions</h3>

// {questions.length===0?(
//   <p>No questions yet.</p>
// ):(
//  <div> 
// {
// questions.map((q)=>(
// <div> key={q.questionid}
//   <h4>{q.title}</h4>
//   <p>{q.description}</p>
//   <p>asked by:<em>{q.username}</em></p>
//   <Link to={`/question/${q.questionid}`}>Veaw answer</Link>





// </div>


// ))
// }






// </div>
// )
// }
// </div>
// )
// }

//  export default Home;
