import { useEffect, useState } from 'react';
import './comment.css';
import { useAuth } from '../../store/auth';
import { toast } from 'react-toastify';
import Sidebar from '../../components/Sidebar/Sidebar';

const Comment = () => {
  const [commentData, setcommentData] = useState([]);
  const { authorizationToken } = useAuth();

  // ======================
  // GET COMMENTS
  // ======================
  const getcommentData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/comments', {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });

      const data = await response.json();

      console.log("COMMENT API RESPONSE:", data);

      if (response.ok) {
        setcommentData(Array.isArray(data) ? data : data.comments || []);
      } else {
        toast.error(data.message || "Failed to fetch comments");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  // ======================
  // DELETE COMMENT
  // ======================
  const deleteCommentById = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/comments/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );

      if (response.ok) {
        toast.success("Deleted Successfully");

        setcommentData((prev) => prev.filter((c) => c._id !== id));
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
      getcommentData();
    }
  }, [authorizationToken]);

  return (
    <>
      <Sidebar />

      {/* ✅ MAIN FIX */}
      <div className="main-content">

        <div className="comment-content">
          <div className="cards">
            <div className="card total-comment">
              Total comments: <span>{commentData.length}</span>
            </div>
          </div>

          <h3>Comments</h3>

          <div className="table-wrapper">
            <table className="comments-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Comment</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {commentData.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center" }}>
                      No comments found
                    </td>
                  </tr>
                ) : (
                  commentData.map((c) => (
                    <tr key={c._id}>
                      <td>{c.username}</td>
                      <td>{c.email}</td>
                      <td>{c.comment}</td>
                      <td>
                        {c.date ? new Date(c.date).toUTCString() : "N/A"}
                      </td>
                      <td>
                        <button
                          className="btn delete-btn"
                          onClick={() => deleteCommentById(c._id)}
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

export default Comment;