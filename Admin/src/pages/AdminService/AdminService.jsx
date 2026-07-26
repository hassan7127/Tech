import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./adminservice.css";

const AdminService = () => {

  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    service: "",
    price: "",
    provider: "",
    description: "",
    image: ""
  });

  const [editId, setEditId] = useState(null);

  // ================= FETCH SERVICES =================

  const fetchServices = async () => {

    try {

      const res = await fetch(
        "http://localhost:5000/api/admin/services"
      );

      const data = await res.json();

      setServices(data.services);

    } catch (error) {

      console.log(error);

      toast.error("Failed to load services");

    }

  };

  useEffect(() => {

    fetchServices();

  }, []);

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  };

  // ================= HANDLE IMAGE =================

  const handleImage = (e) => {

    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {

      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));

    };

  };

  // ================= SUBMIT =================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const url = editId
        ? `http://localhost:5000/api/admin/services/${editId}`
        : "http://localhost:5000/api/admin/services";

      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {

        toast.success(data.message);

        setForm({
          service: "",
          price: "",
          provider: "",
          description: "",
          image: "",
        });

        setEditId(null);

        fetchServices();

      } else {

        toast.error(data.message || "Something went wrong");

      }

    } catch (error) {

      console.log(error);

      toast.error("Server Error");

    }

  };

  // ================= EDIT =================

  const handleEdit = (service) => {

    setForm({
      service: service.service,
      price: service.price,
      provider: service.provider,
      description: service.description,
      image: service.image,
    });

    setEditId(service._id);

    toast.info("Edit Mode Enabled");

  };

  // ================= DELETE =================

  const handleDelete = async (id) => {

    try {

      const res = await fetch(
        `http://localhost:5000/api/admin/services/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      if (res.ok) {

        toast.success(data.message);

        fetchServices();

      } else {

        toast.error(data.message);

      }

    } catch (error) {

      console.log(error);

      toast.error("Server Error");

    }

  };

  return (

    <div className="admin_service">

      {/* HEADING */}

      <div className="admin_heading">

        <h2>Manage Services</h2>

        <p>
          Add, update and delete services
        </p>

      </div>

      <div className="admin_container">

        {/* FORM */}

        <form
          className="admin_form"
          onSubmit={handleSubmit}
        >

          <h3>
            {editId
              ? "Update Service"
              : "Add New Service"}
          </h3>

          {/* SERVICE */}

          <input
            type="text"
            name="service"
            placeholder="Service Name"
            value={form.service}
            onChange={handleChange}
            required
          />

          {/* PRICE */}

          <input
            type="text"
            name="price"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          {/* PROVIDER */}

          <input
            type="text"
            name="provider"
            placeholder="Provider Name"
            value={form.provider}
            onChange={handleChange}
            required
          />

          {/* DESCRIPTION */}

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          {/* IMAGE */}

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

          <button type="submit">

            {editId
              ? "Update Service"
              : "Add Service"}

          </button>

        </form>

        {/* SERVICE CARDS */}

        <div className="admin_cards">

          {services.map((s) => (

            <div
              className="admin_card"
              key={s._id}
            >

              <img
                src={s.image}
                alt={s.service}
              />

              <div className="admin_content">

                <h3>{s.service}</h3>

                <p className="admin_desc">
                  {s.description}
                </p>

                <p>
                  <strong>Provider:</strong>{" "}
                  {s.provider}
                </p>

                <h4>${s.price}</h4>

                <div className="admin_btns">

                  <button
                    className="edit_btn"
                    onClick={() => handleEdit(s)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete_btn"
                    onClick={() => handleDelete(s._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

};

export default AdminService;