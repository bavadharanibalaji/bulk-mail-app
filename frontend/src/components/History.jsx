import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css"

function History() {
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/mail/history"
      );

      setEmails(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Email History</h2>

      <table className="history-table">
        <thead>
          <tr>
            <th>Subject</th>
            <th>Status</th>
            <th>Recipients</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {emails.map((email) => (
            <tr key={email._id}>
              <td>{email.subject}</td>
              <td>{email.status}</td>
              <td>{email.recipients.join(", ")}</td>
              <td>
                {new Date(email.sentAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default History;