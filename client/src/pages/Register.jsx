import { useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from '../pages/axiosConfig.js';
import styles from './Style/Register.module.css'; // Import CSS Module

function Register() {
  const navigate = useNavigate();

  const usernameRef = useRef();
  const lastnameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  async function handleSubmit(e) {
    e.preventDefault();
    const usernameValue = usernameRef.current.value;
    const lastnameValue = lastnameRef.current.value;
    const emailValue = emailRef.current.value;
    const passwordValue = passwordRef.current.value;

    if (!usernameValue || !lastnameValue || !emailValue || !passwordValue) {
      alert("please provide all required information!");
      return;
    }
    try {
      await axios.post('/users/register', {
        username: usernameValue,
        lastname: lastnameValue,
        email: emailValue,
        password: passwordValue,
      });

      alert("Registration successful! You can now log in.");
      navigate('/login');
    } catch (error) {
      alert("Registration failed. Please try again.");
      console.log(error.response?.data);
    }
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>Register</h2>

        <div className={styles.field}>
          <label className={styles.label}>Username</label>
          <input ref={usernameRef} type="text" placeholder="Username" className={styles.input} />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Last Name</label>
          <input ref={lastnameRef} type="text" placeholder="Last Name" className={styles.input} />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Email</label>
          <input ref={emailRef} type="email" placeholder="Email" className={styles.input} />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Password</label>
          <input ref={passwordRef} type="password" placeholder="Password" className={styles.input} />
        </div>

        <button type="submit" className={styles.button}>Register</button>
      </form>

      <Link to="/login" className={styles.link}>
        Already have an account? Login here.
      </Link>
    </div>
  );
}

export default Register;







// import { useRef } from "react";
// import {useNavigate, Link} from 'react-router-dom'
// import axios from '../pages/axiosConfig'


// function Register(){
// const navigate = useNavigate();

// const usernameRef = useRef();
// const lastnameRef = useRef();
// const emailRef =useRef();
// const passwordRef =useRef();
// async function handleSubmit(e) {
//   e.preventDfault();
//   const usernameValue =usernameRef.current.value;
//   const lastnameValue = lastnameRef.current.value;
//   const emailValue =    emailRef.current.value;
//   const passwordValue =passwordRef.current.value;

//   if(!usernameValue || !lastnameValue || !emailValue || !passwordValue){
//     alert('please provide all information!')
//     return;
//   }

//   try{
//     await axios.post('/users/register',{
//       username: usernameValue,
//       lastname: lastnameValue,
//       email: emailValue,
//       password: passwordValue
//     });
//     alert('registeration successfull!, now you can log in' )
//     navigate('/login')
//   }catch(error){
//     alert('registration faild!')
//     console.log(error.response?.data.message)

//   }

  
// }

// return(
// <div>
//   <form onSubmit={handleSubmit}>
//     <h1>Registor</h1>
//     <br /><br />
// <label > username</label>
// <input type="text" placeholder="username" ref={usernameRef} />
//  <br /><br />
// <label > lastname</label>
// <input type="text" placeholder="lastname" ref={lastnameRef} />
//  <br /><br />
// <label > email</label>
// <input type="email" placeholder="email" ref={emailRef} />
//  <br /><br />
// <label > password</label>
// <input type="password" placeholder="password" ref={passwordRef} />
//  <br /><br />
//  <button type="submit">Register</button>
//   <br /><br />
 
//   </form>
//   <br /><b></b>
//    <Link to="/login">
//   Are you registred? you can log in here.
//   </Link>


// </div>
// );

// }

// export default Register;