import './text_div.css'

const Text_div = (props) => {
  return (
    <div id='text_div'>
      <h4 id='text_div_h4'>{props.title}</h4>
      <h1 id='text_div_h1'>{props.sub_title}</h1>
    </div>
  )
}

export default Text_div
