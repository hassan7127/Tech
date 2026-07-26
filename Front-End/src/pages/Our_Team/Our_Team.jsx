import './our_team.css'
import team1 from '../../assets/team1.jpg'
import team2 from '../../assets/team2.jpg'
import team3 from '../../assets/team3.jpg'
import team4 from '../../assets/team4.jpg'
import team5 from '../../assets/team5.jpg'
import team6 from '../../assets/team6.jpg'
import { Link} from 'react-router-dom'
import Header2 from '../../components/Header2/Header2'



const Our_Team = () => {
  return (
    <>
    <Header2
      title='Our Team'
      sub_title='Our Team'
    />
    <div className='our_team_main_div'>
       <div className='our_team_card'>
          <img src={team1} alt='pic'/>

          <Link to='/Our_team_detail'
    state={{
    team_pic: team1,
    our_teamname: "Kashweer Ali",
    our_team_role: "Web Designer",
    our_teampara: "Experienced designer with 5 years of experience.",
    our_teamlocation: "Lahore, Pakistan",
    our_teamemail: "kashweer@gmail.com",
    our_teamcontact: "+92 300 0000000",
    collage_name: "Punjab College",
    bachelor_degree: "BS Computer Science",
    bachelor_degree_year: "2018 - 2022",
    university_name: "Punjab University",
    master_degree: "MS Software Engineering",
    master_degree_year: "2022 - 2024",
    our_teamposition: "Junior Designer",
    experience_location: "XYZ Company",
    experience_year: "2022 - 2023",
    our_teamposition2: "Senior Designer",
    experience_location2: "ABC Company",
    experience_year2: "2023 - Present",
    skill_name1: "HTML",
    personal_skill_percentage1: "90%",
    skill_name2: "CSS",
    personal_skill_percentage2: "85%",
    skill_name3: "React",
    personal_skill_percentage3: "80%",
    skill_name4: "JavaScript",
    personal_skill_percentage4: "88%"
  }}
>
          
         <div className='our_team_inner_div'>
          <h2>Kashweer Ali</h2>
          <h4>Web Designer</h4>
         </div>
          </Link>
       </div>

       <div className='our_team_card'>
          <img src={team2} alt='pic'/>
         <div className='our_team_inner_div'>
          <h2>Karniz Fatima</h2>
          <h4>Customer Support</h4>
         </div>
       </div>
       
       <div className='our_team_card'>
          <img src={team3} alt='pic'/>
         <div className='our_team_inner_div'>
          <h2>Alex Pranto</h2>
          <h4>UI/UX Designer</h4>
         </div>
       </div>

       <div className='our_team_card'>
          <img src={team4} alt='pic'/>
         <div className='our_team_inner_div'>
          <h2>Anneya Roy</h2>
          <h4>Software Engineer</h4>
         </div>
       </div>

       <div className='our_team_card'>
          <img src={team5} alt='pic'/>
         <div className='our_team_inner_div'>
          <h2>M.Arif</h2>
          <h4>Marketing</h4>
         </div>
       </div>

       <div className='our_team_card'>
          <img src={team6} alt='pic'/>
         <div className='our_team_inner_div'>
          <h2>Prince Sagor</h2>
          <h4>Programmer</h4>
         </div>
       </div>
      </div>
      </>
  )
}

export default Our_Team
