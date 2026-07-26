import { useEffect, useState } from 'react';
import './talk.css';
import { useAuth } from '../../store/auth';
import { toast } from 'react-toastify';
import Sidebar from '../../components/Sidebar/Sidebar';

const Talk = () => {
  const [talkData, setTalkData] = useState([]);
  const { authorizationToken } = useAuth();

  // ======================
  // GET TALK DATA
  // ======================
  const getTalkData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/talkform', {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });

      const data = await response.json();

      console.log("TALK API RESPONSE:", data);

      if (response.ok) {
        setTalkData(Array.isArray(data) ? data : data.talks || []);
      } else {
        toast.error(data.message || "Failed to fetch data");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  // ======================
  // DELETE TALK
  // ======================
  const deleteTalkById = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/talkform/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );

      if (response.ok) {
        toast.success("Deleted Successfully");
        setTalkData((prev) => prev.filter((c) => c._id !== id));
      } else {
        toast.error("Not Deleted");
      }

    } catch (error) {
      console.log(error);
    }
  };

  // ======================
  // WAIT FOR TOKEN
  // ======================
  useEffect(() => {
    if (authorizationToken) {
      getTalkData();
    }
  }, [authorizationToken]);

  return (
    <>
      <Sidebar />

      {/* ✅ MAIN FIX */}
      <div className="main-content">

        <div className="talk-content">
          <div className="cards">
            <div className="card total-talk">
              Total Talk Form Contacts: <span>{talkData.length}</span>
            </div>
          </div>

          <h3>Talk Form Contacts</h3>

          <div className="table-wrapper">
            <table className="talk-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Phone</th>
                  <th>Message</th>
                  <th>Date & Time</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {talkData.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center" }}>
                      No data found
                    </td>
                  </tr>
                ) : (
                  talkData.map((c) => (
                    <tr key={c._id}>
                      <td>{c.username}</td>
                      <td>{c.email}</td>
                      <td>{c.subject}</td>
                      <td>{c.phone}</td>
                      <td>{c.message}</td>
                      <td>
                        {c.date ? new Date(c.date).toUTCString() : "N/A"}
                      </td>
                      <td>
                        <button
                          className="btn delete-btn"
                          onClick={() => deleteTalkById(c._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </>
  );
};

export default Talk;