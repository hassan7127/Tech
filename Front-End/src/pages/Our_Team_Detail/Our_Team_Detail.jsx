import './our_team_detail.css'
import Button from '../../components/Button/Button'
// import { FaLocationDot } from "react-icons/fa6";
// import { MdEmail } from "react-icons/md";
// import { IoMdContact } from "react-icons/io";
import {useLocation } from 'react-router-dom'
import Header2 from '../../components/Header2/Header2'



const Our_Team_Detail = () => {
      const {state} = useLocation();
  return (
    <>
    <Header2
      title='Our Team Details'
      sub_title='Our Team Details'
    />
        <div className='our_team_top_div'>
      <div className='our_team_img_div'>
        <img src={state.team_pic} className='our_team_img'/>
      </div>

      <div className='our_team_text_div'>
        <h1 className='our_team_text_h2'>{state.our_teamname}</h1>
        <h4>{state.our_team_role}</h4>
        <br/>
        <h3>About Me</h3>
        <p className='our_team_text_p'>{state.our_teampara}</p>
        <br/>
        <br/>
        <div className='our_teamicon_div'>
            {/* <FaLocationDot /> */}
            <h4 className='our_team_text_h5'>{state.our_teamlocation}</h4>
        </div>
        <br/>
        <div className='our_teamicon_div'>
            {/* <MdEmail /> */}
            <h4>{state.our_teamemail}</h4>
        </div>
        <br/>
        <div className='our_teamicon_div'>
           {/* <IoMdContact /> */}
            <h4>{state.our_teamcontact}</h4>
        </div>
        <br/>
        <div>
          <Button text='Contact'/>
        </div>
      </div>
    </div>

    <div className='our_team_bottom_div'>
        <div className='our_team_personal_info'>
           <div className='our_team_education'>
              <h2>Education</h2>
              <br/>
              <div className='bachelor_education_name'>
                <h3>{state.collage_name}</h3>
                <br/>
                <h4>{state.bachelor_degree}</h4>
                <br/>
                <h4>{state.bachelor_degree_year}</h4>
              </div>
<br/>
              <div className='master_education_name'>
                <h3>{state.university_name}</h3>
                <br/>
                <h4>{state.master_degree}</h4>
                <br/>
                <h4>{state.master_degree_year}</h4>
              </div>
           </div>

           <div className='experience_main_div'>
           <h2>Experience</h2>
           <br/>
           <div className='experience_1'>
              <h3>{state.our_teamposition}</h3>
              <br/>
              <h4>{state.experience_location}</h4>
              <br/>
              <h4>{state.experience_year}</h4>
              </div>
<br/>
               <div className='experience_2'>
              <h3>{state.our_teamposition2}</h3>
              <br/>
              <h4>{state.experience_location2}</h4>
              <br/>
              <h4>{state.experience_year2}</h4>
              </div>
           </div>
        </div>

        <div className='our_team_personal_skill'>
            <h2>Personal Education</h2>
            <br/>
            <div>
            <div className='personal_skill_text'>
              <h3>{state.skill_name1}</h3>
              <h3 className='personal_skill_ratio1'>{state.personal_skill_percentage1}</h3>
              </div>
              <br/>
              <div className='line_div'>
              <div className='inner_line1'></div>
            </div>
            </div>
            <br/>
            <div>
            <div className='personal_skill_text'>
              <h3>{state.skill_name2}</h3>
              <h3 className='personal_skill_ratio2'>{state.personal_skill_percentage2}</h3>
              </div>
              <br/>
              <div className='line_div'>
              <div className='inner_line2'></div>
            </div>
            </div>
             <br/>
             <div>
            <div className='personal_skill_text'>
              <h3>{state.skill_name3}</h3>
              <h3 className='personal_skill_ratio3'>{state.personal_skill_percentage3}</h3>
              </div>
              <br/>
              <div className='line_div'>
              <div className='inner_line3'></div>
            </div>
            </div>
            
            <div>
            <div className='personal_skill_text'>
              <h3>{state.skill_name4}</h3>
              <h3 className='personal_skill_ratio3'>{state.personal_skill_percentage4}</h3>
              </div>
              <br/>
              <div className='line_div'>
              <div className='inner_line3'></div>
            </div>
            </div>

            
        </div>
    </div>

    </>
  )
}

export default Our_Team_Detail
