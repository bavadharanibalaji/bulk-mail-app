import { useState } from "react";
import axios from "axios";
import Login from "./components/Login";
import History from "./components/History";
import "./App.css"

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [recipients, setRecipients] = useState("");
  const [message, setMessage] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/mail/send",
        {
          subject,
          body,
          recipients: recipients
            .split(",")
            .map((email) => email.trim()),
        }
      );

      setMessage(response.data.message);

      setSubject("");
      setBody("");
      setRecipients("");
    } catch (error) {
      console.log(error);
      setMessage("Failed to send email");
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={setIsLoggedIn} />;
  }

  return (
    <div
      className="container"
    >
      <div
       className="header"
      >
        <h1>Bulk Mail Management System</h1>

        <button className="logout-btn"
        onClick={handleLogout}>
          Logout
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Subject"
          value={subject}
          onChange={(e) =>
            setSubject(e.target.value)
          }
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <textarea
          placeholder="Enter Email Body"
          value={body}
          onChange={(e) =>
            setBody(e.target.value)
          }
          style={{
            width: "100%",
            height: "120px",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <textarea
          placeholder="Enter emails separated by commas"
          value={recipients}
          onChange={(e) =>
            setRecipients(e.target.value)
          }
          style={{
            width: "100%",
            height: "120px",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <button type="submit">
          Send Mail
        </button>
      </form>

      <p className="message">{message}</p>

      <History />
    </div>
  );
}

export default App;