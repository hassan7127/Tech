import './bussiness_solution.css'
import Button from '../../components/Button/Button'
import bussiness_pic from '../../assets/bussiness.webp'
import co_founder_pic from '../../assets/co-founder.webp'
import {Link} from 'react-router-dom'
import bussiness_video from '../../assets/video.mp4'
 
const Bussiness_solution = () => {
  return (
    <div className='bussiness_solution_container'>
       <div className='bussiness_solution_left_div'>
        <div className='bussiness_solution_left_pic_div'>
            <img src={bussiness_pic} alt='pic'/>
        </div>
        <div className='bussiness_solution_left_video_div'>
            <video src={bussiness_video}
                autoPlay muted loop playsInline className='business_video'>
                    
                </video>
        </div>
       </div>

       <div className='bussiness_solution_right_div'>
        <h4 className='bussiness_solution_right_div_h4'>About GRATECH</h4>
        <br/>
        <h1>We Strive to Offer Intelligent<br/> Business Solutions</h1>
        <br/>
        <p>Aonsectetur adipiscing elit aenean scelerisque augue vitae consequat aisque eget<br/> congue velit in cursus sodales the turpis euismod quis sapien euismod quis sapien the condimentum nec lorem nulla augue.
</p>
<br/>
<br/>
        <div className='bussiness_solution_inner_div'>
        <div className='bussiness_solution_inner_div1'>
            <h3>Best Services</h3>
            <p>Scelerisque augue the consequat sodales</p>
            </div>

            <div className='bussiness_solution_inner_div2'>
                <h3>24/7</h3>
                <p>We provide 24/7 call support for our customer.</p>
            </div>
        </div>
<br/>
<br/>
        <div className='bussiness_solution_right_div_btn'>
        <Link to='/about'>
            <Button text='Explore More' style={{width:'150px'}}/>
            </Link>
            <div className='bussiness_solution_right_pic_div'>
                <img src={co_founder_pic} alt='pic'/>
            </div>
        </div>
       </div>
    </div>
  )
}

export default Bussiness_solution
