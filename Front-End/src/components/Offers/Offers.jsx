import './offers.css'
import Text_btn_div from '../Text_btn_div/Text_btn_div'

const Offers = () => {
  return (
    <div className='offer_container'>
     <Text_btn_div 
     title='What We OFFER'
      sub_title='Excellent It Services'
      link='/services'
     />
      <div className='box_div'>
        <div className='box_inner_div'>
            <h3>IT Management</h3>
            <br/>
            <p>Pellentesque nec the condimentum nec lorem nulla augue est ultricies ac iaculis ut euismod quis sapien.</p>
        </div>

        <div className='box_inner_div'>
            <h3>Cyber Security</h3>
            <br/>
            <p>Donec cursus purus in lectus efficitur, ac volutpat libero mattis. Integer vel sem vitae lacus finibus laoreet a ut nulla. Suspendisse potenti.</p>
        </div>

        <div className='box_inner_div'>
            <h3>Web Development</h3>
            <br/>
            <p>Vivamus tincidunt arcu a urna luctus, vel efficitur magna fermentum. Curabitur at nisl sed erat malesuada fringilla a at turpis.</p>
        </div>
      </div>
    </div>
  )
}

export default Offers
