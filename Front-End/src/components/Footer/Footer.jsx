import './footer.css'
import logo from '../../assets/logo.svg'

const Footer = () => {
  return (
    <footer>
      <div className='footer_div'>
      <img src={logo} alt='logo'/>
      <br/>
      <br/>
      <br/>
        <p>Phasellus ultricies aliquam volutpat<br/> ullamcorper laoreet neque,
         a lacinia<br/> curabitur lacinia mollis
</p>
      </div>

      <div className='footer_div'>
          <h2>IT Solution</h2>
          <br/>
          <ul>
            <li>IT Management</li>
            <br/>
            <li>SEO Optimization</li>
            <br/>
            <li>Web Development</li>
            <br/>
            <li>Cyber Security</li>
            <br/>
            <li>Data Security</li>
          </ul>
      </div>

      <div className='footer_div'>
          <h2>Quick Link</h2>
          <br/>
          <ul>
            <li>About Gratech</li>
            <br/>
            <li>Our Services</li>
            <br/>
            <li>Pricing Plan</li>
            <br/>
            <li>Our Projects</li>
            <br/>
            <li>Our Team</li>
          </ul>
      </div>

      <div className='footer_div'>
          <h2>Contact Us</h2>
          <br/>
          <p>4517 Washington Ave. Manchester, Kentucky 39495</p>
          <br/>
          <h4>Opening Hours:</h4>
          <br/>
          <h5>Mon - Sat: 10.00 AM - 4.00 PM</h5>
<br/>
          <h4>Phone Call:</h4>
          <br/>
          <h5>208-6666-0112, 308-5555-0113</h5>
      </div>
    </footer>
  )
}

export default Footer
