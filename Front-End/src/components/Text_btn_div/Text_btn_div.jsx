import './text_btn.css'
import Button from '../../components/Button/Button'
import {Link} from 'react-router-dom'


const Text_btn_div = (props) => {
  return (
    <div id='text_btn_container'>
    <div id='text_div'>
            <h4 id='text_div_h4'>{props.title}</h4>
            <h2>{props.sub_title}</h2>
    </div>
       <div id='btn_div'>
       <Link to={props.link}>
        <Button style={{width:'150px'}} text='View All'/>
        </Link>
       </div>
    </div>
  )
}

export default Text_btn_div
