import './case_study.css'
import deliver_pic1 from '../../assets/deliver3.jpg'
import deliver_pic2 from '../../assets/deliver2.webp'
import deliver_pic3 from '../../assets/deliver5.jpeg'
import deliver_pic4 from '../../assets/deliver6.jpg'
import deliver_pic5 from '../../assets/deliver7.jpeg'
import deliver_pic6 from '../../assets/deliver8.jpg'
import Header2 from '../../components/Header2/Header2'


const Case_study = () => {
  return (
    <>
      <Header2
        title='Case Study'
        sub_title='Case Study'
      />
    <div className='case_study_container'>
      <div className='case_study_box'>
        <h4>Technology</h4>
        <h2>Platform Integration</h2>
        <div>
          <img  className='case_study_img' src={deliver_pic1} alt='pic'/>
        </div>
      </div>
      <div className='case_study_box'>
        <h4>Technology</h4>
        <h2>IT Management</h2>
        <div>
          <img  className='case_study_img' src={deliver_pic3} alt='pic'/>
        </div>
      </div>
      <div className='case_study_box'>
        <h4>Security</h4>
        <h2>Data Security</h2>
        <div>
          <img  className='case_study_img' src={deliver_pic2} alt='pic'/>
        </div>
      </div>
      <div className='case_study_box'>
        <h4>Solution</h4>
        <h2>Web Development</h2>
        <div>
          <img  className='case_study_img' src={deliver_pic4} alt='pic'/>
        </div>
      </div>
      <div className='case_study_box'>
        <h4>Security</h4>
        <h2>Network Security</h2>
        <div>
          <img  className='case_study_img' src={deliver_pic5} alt='pic'/>
        </div>
      </div>
      <div className='case_study_box'>
        <h4>Solution</h4>
        <h2>App Development</h2>
        <div>
          <img  className='case_study_img' src={deliver_pic6} alt='pic'/>
        </div>
      </div>

    </div>
        </>

  )
}

export default Case_study
