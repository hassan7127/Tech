import { useState } from 'react';
import './about.css';
import Text_div from '../../components/Text_div/Text_div';
import Button from '../../components/Button/Button';
import about_pic from '../../assets/about-1.png';
import about_pic3 from '../../assets/about3.jpg';
import signature_pic from '../../assets/singature.png';
import Deliver from '../../components/Deliver/Deliver';
import Header2 from '../../components/Header2/Header2';
import { toast } from 'react-toastify';
import video2 from '../../assets/video2.mp4'

const About = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/talkform', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || 'Message sent successfully!');

        setFormData({
          username: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      } else {
        toast.error(data.message || 'Failed to send message');
      }
    } catch (err) {
      console.error(err);
      toast.error('Server error!');
    }
  };

  return (
    <>
      <Header2 title="About Us" sub_title="About Us" />

      <div className="about_solution_container">
        <div className="about_solution_left_div">
          <div className="about_solution_left_pic_div">
            <img src={about_pic} alt="pic" />
          </div>
          <div className="about_solution_left_video_div">
            <video
    className="business_video"
    src={video2}
    autoPlay
    muted
    loop
    playsInline
  />
          </div>
        </div>

        <div className="about_solution_right_div">
          <h4 className="about_solution_right_div_h4">WHO WE ARE</h4>
          <br />
          <h1>
            Ensuring Your Success Through
            <br />
            Reliable IT Solutions
          </h1>
          <br />

          <p>
            Aonsectetur adipiscing elit aenean scelerisque augue vitae consequat...
          </p>

          <br />
          <br />

          <div className="about_solution_inner_div">
            <div className="about_solution_inner_div1">
              <h3>Best Services</h3>
              <p>Scelerisque augue the consequat sodales</p>
            </div>

            <div className="about_solution_inner_div2">
              <h3>24/7</h3>
              <p>We provide 24/7 call support for our customer.</p>
            </div>
          </div>

          <br />
          <br />

          <div className="about_solution_right_div_btn">
            <Button text="About Us" style={{ width: '150px' }} />
            <div className="about_solution_right_pic_div">
              <img src={signature_pic} alt="signature" />
            </div>
          </div>
        </div>
      </div>

      <Deliver />

      {/* FORM SECTION */}
      <div className="pic_form_div">
        <div className="pic_div">
          <img src={about_pic3} alt="pic" />
        </div>

        <div className="form_div">
          <Text_div
            title="TALK TO US"
            sub_title="How May We Help You!"
          />

          <form onSubmit={handleSubmit} className="about_form">
            
            {/* NAME */}
            <div className="form_group">
              <label>Your Name*</label>
              <input
                type="text"
                placeholder="Your Name"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

            {/* EMAIL */}
            <div className="form_group">
              <label>Your Email*</label>
              <input
                type="email"
                placeholder="Your Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* PHONE */}
            <div className="form_group">
              <label>Your Phone*</label>
              <input
                type="text"
                placeholder="Your Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            {/* SUBJECT */}
            <div className="form_group">
              <label>Subject*</label>
              <input
                type="text"
                placeholder="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            {/* MESSAGE */}
            <div className="form_group full_width">
              <label>Write Message*</label>
              <textarea
                placeholder="Write Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="talk_textarea"
              />
            </div>

            {/* BUTTON */}
            <div className="form_group full_width btn_wrapper">
              <Button type="submit" text="Send Message" style={{ width: '150px' }} />
            </div>

          </form>
        </div>
      </div>
    </>
  );
};

export default About;