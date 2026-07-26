import { useEffect } from "react";
import './deliver.css';
import Text_btn_div from '../Text_btn_div/Text_btn_div' 
import pic1 from '../../assets/blog-image1.webp'
import pic2 from '../../assets/blog-image2.webp'
import pic3 from '../../assets/blog-image3.webp'
import pic4 from '../../assets/blog-image6.webp'

const Deliver = () => {
  useEffect(() => {
    const boxes = document.querySelectorAll(".deliver_box");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          } 
        });
      },
      { threshold: 0.3 } // trigger when 30% visible
    );

    boxes.forEach(box => observer.observe(box));

    return () => {
      boxes.forEach(box => observer.unobserve(box));
    };
  }, []);

  return (
    <div className="deliver_container">
    <Text_btn_div title='FROM OUR CASE STUDIES'
     sub_title='We Delivered Best Solution'
     link='/about'
      />
      <div className="deliver_boxes_container">
        <div className="deliver_box">
          <div className="deliver_box_text">
            <h4>Security</h4>
            <h2>Network Security</h2>
          </div>
          <img src={pic1} alt="Network Security" className="deliver_box_img" />
        </div>

        <div className="deliver_box">
          <div className="deliver_box_text">
            <h4>Solution</h4>
            <h2>Web Development</h2>
          </div>
          <img src={pic2} alt="Web Development" className="deliver_box_img" />
        </div>

        <div className="deliver_box">
          <div className="deliver_box_text">
            <h4>Technology</h4>
            <h2>Platform Integration</h2>
          </div>
          <img src={pic3} alt="Platform Integration" className="deliver_box_img" />
        </div>

        <div className="deliver_box">
          <div className="deliver_box_text">
            <h4>Solution</h4>
            <h2>IT Management</h2>
          </div>
          <img src={pic4} alt="IT Management" className="deliver_box_img" />
        </div>
      </div>
    </div>
  );
};

export default Deliver;