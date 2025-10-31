import { useState } from "react";
import axios from "axios";

function Register() {
  const [dark, setDark] = useState(false);
  const [form, setform] = useState({
    username: "",
    email: "",
    password: ""
  });

  const submitform = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/register", form);
      alert(response.data);
    } catch (err) {
      alert("Registration failed");
    }
  };

  const changedata = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          font-family: 'Segoe UI', sans-serif;
          background: ${dark ? '#121212' : 'linear-gradient(135deg, #FCE38A, #F38181)'};
          transition: background 0.4s ease-in-out;
        }

        .register-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }

        .register-box {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.2);
          width: 350px;
          color: ${dark ? "#fff" : "#333"};
          animation: fadeIn 0.5s ease;
        }

        .register-box h2 {
          text-align: center;
          margin-bottom: 25px;
        }

        .input-group {
          position: relative;
          margin-bottom: 20px;
        }

        .input-group i {
          position: absolute;
          top: 50%;
          left: 15px;
          transform: translateY(-50%);
          color: #aaa;
        }

        .input-group input {
          width: 100%;
          padding: 12px 15px 12px 45px;
          border: none;
          border-radius: 10px;
          background: ${dark ? "#2a2a2a" : "#fff"};
          color: ${dark ? "#eee" : "#333"};
          font-size: 15px;
          box-shadow: inset 0 0 5px rgba(0,0,0,0.1);
          transition: 0.3s ease;
        }

        .input-group input:focus {
          outline: none;
          box-shadow: 0 0 8px #f6b93b;
        }

        button {
          width: 100%;
          padding: 12px;
          font-size: 16px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #ff9a9e, #fad0c4);
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s ease;
        }

        button:hover {
          background: linear-gradient(135deg, #fbc2eb, #a6c1ee);
        }

        .login-btn {
          width: 100%;
          padding: 12px;
          font-size: 16px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #6a11cb, #2575fc);
          color: white;
          font-weight: bold;
          cursor: pointer;
          margin-top: 10px;
          transition: 0.3s ease;
        }

        .login-btn:hover {
          background: linear-gradient(135deg, #2575fc, #6a11cb);
        }

        .toggle-mode {
          text-align: center;
          margin-top: 20px;
          font-size: 14px;
          color: ${dark ? "#ccc" : "#333"};
          cursor: pointer;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>

      <div className="register-wrapper">
        <div className="register-box">
          <h2>Create Account</h2>
          <form onSubmit={submitform}>
            <div className="input-group">
              <i className="fas fa-user" />
              <input
                type="text"
                name="username"
                placeholder="Create username"
                onChange={changedata}
                required
              />
            </div>
            <div className="input-group">
              <i className="fas fa-envelope" />
              <input
                type="email"
                name="email"
                placeholder="Create email"
                onChange={changedata}
                required
              />
            </div>
            <div className="input-group">
              <i className="fas fa-lock" />
              <input
                type="password"
                name="password"
                placeholder="Create password"
                onChange={changedata}
                required
              />
            </div>
            <button type="submit">Register</button>
            <button 
              type="button" 
              className="login-btn"
              onClick={() => window.location.href = "http://localhost:5173/log"}
            >
              Login
            </button>
          </form>
          <div className="toggle-mode" onClick={() => setDark(!dark)}>
            {dark ? "☀ Switch to Light Mode" : "🌙 Switch to Dark Mode"}
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;
