import { useRef, useContext } from 'react';
import axios from '../pages/axiosConfig.js';
import { useNavigate, Link } from 'react-router-dom';
import { AppState } from '../App.jsx';
import styles from './Style/Login.module.css'; // Import CSS Module

function Login() {
  const navigate = useNavigate();
  const { setUser } = useContext(AppState);
  const emailRef = useRef();
  const passwordRef = useRef();

  async function handleSubmit(e) {
    e.preventDefault();

    const emailValue = emailRef.current.value;
    const passwordValue = passwordRef.current.value;

    if (!emailValue || !passwordValue) {
      alert("Please provide all required information!");
      return;
    }

    try {
      const { data } = await axios.post('/users/login', {
        email: emailValue,
        password: passwordValue,
      });


      localStorage.setItem('token', data.token);

      const checkRes = await axios.get('/users/check', {
        headers: { Authorization: `Bearer ${data.token}` },
      });
      setUser(checkRes.data.user);

      // alert("Login successful!");
      navigate('/');
    } catch (error) {
      alert(error?.response?.data?.message || "Login failed. Please try again.");
      console.log(error.response?.data);
    }
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>Login</h2>

        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input ref={emailRef} type="email" placeholder="Email" className={styles.input} />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Password</label>
          <input ref={passwordRef} type="password" placeholder="Password" className={styles.input} />
        </div>

        <button type="submit" className={styles.button}>Login</button>
      </form>

      <Link to="/register" className={styles.link}>
        Dear! User Register is Here.
      </Link>
    </div>
  );
}

export default Login;








