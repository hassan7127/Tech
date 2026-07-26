import './header2.css'
import {Link} from 'react-router-dom'

const Header2 = (props) => {
  return (
    <div className='header2'>
      <h1>{props.title}</h1>
      <div className='header2_text'>
      <Link to='/'>
        <h5>Home</h5>
        </Link>
        <h5>{props.sub_title}</h5>
      </div>
    </div>
  )
}

export default Header2
