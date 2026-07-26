// Dashboard.jsx

import Sidebar from "../../components/Sidebar/Sidebar";
import { useEffect, useState } from "react";
import { useAuth } from "../../store/auth";
import "./dashboard.css";

const Dashboard = () => {

  const { authorizationToken } = useAuth();

  const [totalContacts, setTotalContacts] = useState(0);
  const [totalComments, setTotalComments] = useState(0);
  const [totalTalkForms, setTotalTalkForms] = useState(0);

  // ================= CONTACTS =================

  const getContacts = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/admin/contacts",
        {
          method: "GET",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );

      const data = await response.json();

      console.log("Contacts Data:", data);

      if (response.ok) {

        const contactsArray = Array.isArray(data)
          ? data
          : data.contacts || [];

        setTotalContacts(contactsArray.length);

      }

    } catch (error) {

      console.log("Contacts Error:", error);

    }

  };

  // ================= COMMENTS =================

  const getComments = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/admin/comments",
        {
          method: "GET",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );

      const data = await response.json();

      console.log("Comments Data:", data);

      if (response.ok) {

        const commentsArray = Array.isArray(data)
          ? data
          : data.comments || [];

        setTotalComments(commentsArray.length);

      }

    } catch (error) {

      console.log("Comments Error:", error);

    }

  };

  // ================= TALK FORMS =================

  const getTalkForms = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/admin/talkform",
        {
          method: "GET",
          headers: {
            Authorization: authorizationToken,
          },
        }
      );

      const data = await response.json();

      console.log("Talk Forms Data:", data);

      if (response.ok) {

        // ✅ FIXED HERE

        const talkFormsArray = Array.isArray(data)
          ? data
          : data.talks || [];

        setTotalTalkForms(talkFormsArray.length);

      }

    } catch (error) {

      console.log("Talk Forms Error:", error);

    }

  };

  // ================= LOAD DATA =================

  useEffect(() => {

    if (authorizationToken) {

      getContacts();
      getComments();
      getTalkForms();

    }

  }, [authorizationToken]);

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN CONTENT */}

      <div className="dashboard-content">

        <h1 className="dashboard-title">
          Welcome To Dashboard
        </h1>

        {/* CARDS */}

        <div className="dashboard-cards">

          {/* CONTACTS */}

          <div className="dashboard-card">
            <h2>Total Contacts</h2>
            <p>{totalContacts}</p>
          </div>

          {/* COMMENTS */}

          <div className="dashboard-card">
            <h2>Total Comments</h2>
            <p>{totalComments}</p>
          </div>

          {/* TALK FORMS */}

          <div className="dashboard-card">
            <h2>Total Talk Forms</h2>
            <p>{totalTalkForms}</p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;