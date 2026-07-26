import './text_div2.css'

const Text_div2 = (props) => {
  return (
    <div id='text_div2' style={props.style}>
       <h5 id='text_div2_h5'>{props.sub_title}</h5>
       <h3 id='text_div2_h3'>{props.title}</h3>
       <br/>
       <p id='text_div2_p'>{props.para}</p>
    </div>
  )
}

export default Text_div2
