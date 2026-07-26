import './button.css'

const Button = (props) => {
  return (
    <div>
      <button style={props.style} className='button'>{props.text}</button>
    </div>
  )
}

export default Button
