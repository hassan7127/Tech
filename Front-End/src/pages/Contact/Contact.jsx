import Text_div2 from '../../components/Text_div2/Text_div2';
import './contact.css';
import Button from '../../components/Button/Button';

import { MdOutlineAddIcCall } from "react-icons/md";
import { RiMessage2Fill } from "react-icons/ri";
import { FaLocationDot } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

import Header2 from '../../components/Header2/Header2';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "Message sent successfully!");
        setFormData({ username: '', email: '', message: '' });
      } else {
        toast.error(data.message || "Failed to send message");
      }

    } catch (err) {
      console.log(err);
      toast.error("Server error!");
    }
  };

  return (
    <>
      <ToastContainer position="top-right" />
      <Header2 title='Contact Us' sub_title='Contact Us' />

      <div className='contact_container'>

        <div className='contact_upper_div'>

          {/* ================= LEFT SIDE ================= */}
          <div className='contact_upper_left_div'>

            <h2>Contact Information</h2>

            <p>
              Feel free to reach out to us anytime. We are here to help you with
              any queries, support, or project discussions.
            </p>

            <br />

            {/* CALL */}
            <div className='contact_text_icon_main_div'>
              <div className='contact_i_div'>
                <MdOutlineAddIcCall />
              </div>
              <div className='contact_text_div'>
                <h4>Call Us</h4>
                <p>+92 300 1234567</p>
              </div>
            </div>

            <br />

            {/* EMAIL */}
            <div className='contact_text_icon_main_div'>
              <div className='contact_i_div'>
                <RiMessage2Fill />
              </div>
              <div className='contact_text_div'>
                <h4>Email Us</h4>
                <p>support@example.com</p>
              </div>
            </div>

            <br />

            {/* LOCATION */}
            <div className='contact_text_icon_main_div'>
              <div className='contact_i_div'>
                <FaLocationDot />
              </div>
              <div className='contact_text_div'>
                <h4>Location</h4>
                <p>Punjab, Pakistan</p>
              </div>
            </div>

            <br />

            {/* SOCIAL ICONS */}
            <div className='social_i_div'>
              <FaFacebook />
              <FaSquareXTwitter />
              <FaLinkedin />
            </div>

          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className='contact_upper_right_div'>

            <Text_div2
              sub_title='GET IN TOUCH'
              title='Ready to Get Started?'
              para='Nullam varius, erat quis iaculis dictum, eros urna varius eros, ut blandit felis odio in turpis. Quisque rhoncus, eros in auctor ultrices,'
            />

            <br />

            <form onSubmit={handleSubmit}>

              {/* NAME + EMAIL */}
              <div className='name_email_div'>

                <div className='name_email_inner_div'>
                  <label>Your Name*</label><br />
                  <input
                    type='text'
                    name='username'
                    value={formData.username}
                    onChange={handleChange}
                    placeholder='Your Name'
                    required
                  />
                </div>

                <div className='name_email_inner_div'>
                  <label>Your Email*</label><br />
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='Your Email'
                    required
                  />
                </div>

              </div>

              <br />

              {/* MESSAGE */}
              <div>
                <label className='contact_textarea_label'>Write Message*</label><br />
                <textarea
                  className='contact_textarea'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  placeholder='Write Message'
                  required
                />
              </div>

              <br />

              <Button type='submit' text='Send Message' style={{ width: '150px' }} />

            </form>

          </div>
        </div>

        {/* ================= MAP ================= */}
        <div className='contact_bottom_div'>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d245795.76587177895!2d-47.93735785!3d-15.721548849999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x935a3d18df9ae275%3A0x738470e469754a24!2sBras%C3%ADlia%20-%20Brasilia%2C%20Bras%C3%ADlia%20-%20Federal%20District%2C%20Brazil!5e0!3m2!1sen!2sbd!4v1772599342244!5m2!1sen!2sbd"
            title="map"
          ></iframe>
        </div>

      </div>
    </>
  );
};

export default Contact;