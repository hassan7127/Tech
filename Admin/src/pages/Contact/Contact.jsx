import { useEffect, useState } from 'react';
import './contact.css';
import { useAuth } from '../../store/auth';
import { toast } from 'react-toastify';
import Sidebar from '../../components/Sidebar/Sidebar';

const Contact = () => {
  const [contactData, setContactData] = useState([]);
  const { authorizationToken } = useAuth();

  // ======================
  // GET CONTACTS
  // ======================
  const getContactData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/admin/contacts', {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });

      const data = await response.json();
      console.log("CONTACT API RESPONSE:", data);

      if (response.ok) {
        setContactData(Array.isArray(data) ? data : data.contacts || []);
      } else {
        toast.error(data.message || "Failed to fetch contacts");
      }

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  // ======================
  // DELETE CONTACT
  // ======================
  const deleteContactById = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/contacts/delete/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );

      if (response.ok) {
        toast.success("Deleted Successfully");

        // update UI instantly
        setContactData((prev) => prev.filter((c) => c._id !== id));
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
      getContactData();
    }
  }, [authorizationToken]);

  return (
    <>
      <Sidebar />

      {/* ✅ MAIN FIX (VERY IMPORTANT) */}
      <div className="main-content">

        <div className="contact-content">

          <div className="cards">
            <div className="card total-contacts">
              Total Contacts: <span>{contactData.length}</span>
            </div>
          </div>

          <h3>Contacts</h3>

          <div className="table-wrapper">
            <table className="contacts-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Date & Time</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {contactData.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center" }}>
                      No contacts found
                    </td>
                  </tr>
                ) : (
                  contactData.map((c) => (
                    <tr key={c._id}>
                      <td>{c.username}</td>
                      <td>{c.email}</td>
                      <td>{c.message}</td>
                      <td>
                        {c.date ? new Date(c.date).toUTCString() : "N/A"}
                      </td>
                      <td>
                        <button
                          className="btn delete-btn"
                          onClick={() => deleteContactById(c._id)}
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

export default Contact;