import './development.css'
import Text_div from '../Text_div/Text_div'
import Text_div2 from '../Text_div2/Text_div2'
import pic1 from '../../assets/development1.jpg'
import pic2 from '../../assets/development2.jpg'
import pic3 from '../../assets/development3.jpg'


const Development = () => {
  return (
    <div id='development_container'>
       <Text_div title='WORK PROCESS'
        sub_title='Our Development Process'
       />

       <div className='development_pic_main_div'>
       <div className='development_pic_div'>
          <img src={pic1} alt='pic'/>
          <br/>
          <Text_div2 
            title='Define Requirements'
            para='In a free hour, when our power of
             choice is untrammelled and when
              nothing prevents dolor sit amet'
          />
          </div>

          <div className='development_pic_div'>
          <img src={pic2} alt='pic'/>
          <br/>
          <Text_div2
            title='Design & Prototyping'
            para='Our team sketches and models ideas
             with care,turning concepts into 
             interactive ready for feedback.
'
          />
          </div>

          <div className='development_pic_div'>
          <img src={pic3} alt='pic'/>
          <Text_div2
            title='Finial Solution'
            
            para='After refining and testing, the 
            final solution is delivered, fully 
            functional, polished, and aligned
             with project goals.'
          />
          </div>
       </div>

       
    </div>
  )
}

export default Development
