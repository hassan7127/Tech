import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import "./services.css";
import Header2 from "../../components/Header2/Header2";

const Services = () => {

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {

    try {

      const res = await fetch("http://localhost:5000/api/services");
      const data = await res.json();

      setServices(data.services);

    } catch (error) {

      console.log(error);
      toast.error("Failed to load services");

    } finally {
      setLoading(false);
    }
  };

  return (
  <>
    <Header2 title='Services' sub_title='Services'/>
    <div className="service">

      {/* HEADING */}

      <div className="service_heading">

        <span className="service_subtitle">
          Premium Services
        </span>

        <h2>Our Services</h2>

        <p>
          Explore high quality services built for your needs
          with professional support.
        </p>

      </div>

      {/* LOADING */}

      {loading ? (

        <div className="loading">
          <h3>Loading Services...</h3>
        </div>

      ) : (

        <div className="service_container">

          {services.length > 0 ? (

            services.map((s) => (

              <div className="service_card" key={s._id}>

                {/* IMAGE */}

                <div className="service_img_wrapper">

                  <img
                    src={s.image}
                    alt={s.service}
                    className="service_img"
                  />

                </div>

                {/* CONTENT */}

                <div className="service_content">

                  <div className="service_top">

                    <h3>{s.service}</h3>
                    <h4>${s.price}</h4>

                  </div>

                  <p className="service_desc">
                    {s.description}
                  </p>

                  <p className="service_provider">
                    <strong>Service Provider:</strong> {s.provider}
                  </p>
                  
                </div>

              </div>

            ))

          ) : (

            <div className="no_data">
              <h3>No Services Found</h3>
            </div>

          )}

        </div>

      )}

    </div>
</>
  );

};

export default Services;