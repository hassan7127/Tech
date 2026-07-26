import './read_more.css'
import Button from '../../components/Button/Button'
import { useLocation } from 'react-router'
import Header2 from '../../components/Header2/Header2'
import { useState } from 'react'
import { toast } from 'react-toastify'

const Read_More = () => {

  const { state } = useLocation();

  const [commentData, setCommentData] = useState({
    username: '',
    email: '',
    comment: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCommentData({
      ...commentData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:5000/api/comment/comment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(commentData)
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Comment posted successfully!");
        setCommentData({
          username: '',
          email: '',
          comment: ''
        });
      } else {
        toast.error(data.message || "Failed to post comment");
      }

    } catch (error) {
      console.log(error);
      toast.error("Server error!");
    }
  };

  return (
    <>
      <Header2
        title='Blog Detail'
        sub_title='Blog Detail'
      />

      <div className='read_more_container'>

        <div className='read_more_img_div'>
          <img src={state.read_more_img} alt='pic' />
        </div>

        <br />

        <div className='sub_info'>
          <h4>{state.sub_info}</h4>
        </div>

        <br />

        <div className='read_more_text1'>
          <p className='read_more_p'>
            Give lady of they such they sure it. Me contained explained my education.
            Vulgar as hearts by garret. Perceived determine departure explained no forfeited he
            something an. Contrasted dissimilar get joy you instrument out reasonably. Again
            keeps at no meant stuff. To perpetual do existence northward as difficult preserved daughters.
            Continued at up to zealously necessary breakfast. Surrounded sir motionless she end literature.
            Gay direction neglected but supported yet her.

            <br /><br />

            New had happen unable uneasy. Drawings can followed improved out sociable not.
            Earnestly so do instantly pretended. See general few civilly amiable pleased account carried.
            Excellence projecting is devonshire dispatched remarkably on estimating.
            Side in so life past. Continue indulged speaking the was out horrible
            for domestic position. Seeing rather her you not esteem men settle genius excuse.
            Deal say over you age from. Comparison new ham melancholy son themselves.
          </p>
        </div>

        <br />

        <div className='read_more_text2'>
          <h2>Conduct replied off led whether?</h2>
          <br />
          <ul>
            <li>Pretty merits waited six</li>
            <br />
            <li>General few civilly amiable pleased account carried.</li>
            <br />
            <li>Continue indulged speaking</li>
            <br />
            <li>Narrow formal length my highly</li>
            <br />
            <li>Occasional pianoforte alteration unaffected impossible</li>
          </ul>
        </div>

        <div className='read_more_text3'>
          <p className='read_more_p'>
            Surrounded to me occasional pianoforte alteration unaffected impossible ye.
            For saw half than cold. Pretty merits waited six talked pulled you.
            Conduct replied off led whether any shortly why arrived adapted.
            Numerous ladyship so raillery humoured goodness received an.
            So narrow formal length my highly longer afford oh.
            Tall neat he make or at dull ye.
          </p>
        </div>

        <br />

        <div className='read_more_form_div'>
          <h2>Leave a comments</h2>
          <br />

          <form onSubmit={handleSubmit}>

            <input
              type='text'
              name='username'
              value={commentData.name}
              onChange={handleChange}
              placeholder='Name*'
              required
              className='read_more_form_input1'
            />

            <input
              type='email'
              name='email'
              value={commentData.email}
              onChange={handleChange}
              placeholder='Email*'
              required
              className='read_more_form_input2'
            />

            <br />

            <textarea
              name='comment'
              value={commentData.comment}
              onChange={handleChange}
              required
              placeholder='Comment'
              className='read_more_form_textarea'
            />

            <br />
            <Button text='Post Comment' style={{ width: '160px' }} />

          </form>
        </div>

      </div>
    </>
  )
}

export default Read_More;