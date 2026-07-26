import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Services from './pages/Services/Services'
import Our_Team from './pages/Our_Team/Our_Team'
import Pricing from './pages/Pricing/Pricing'
import Case_Study from './pages/Case_study/Case_study'
import Blog from './pages/Blog/Blog'
import Contact from './pages/Contact/Contact'
import FAQ from './pages/FAQ/FAQ'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Our_Team_Detail from './pages/Our_Team_Detail/Our_Team_Detail'
import Read_More from './pages/Read_More/Read_More'


const App = () => {
  return (
    <div>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/services' element={<Services/>}/>
        <Route path='/our_team' element={<Our_Team/>}/>
        <Route path='our_teamm_detail' element={<Our_Team_Detail/>}/>
        <Route path='read_more' element={<Read_More/>}/>
        <Route path='/pricing' element={<Pricing/>}/>
        <Route path='/case_study' element={<Case_Study/>}/>
        <Route path='/blog' element={<Blog/>}/>
        <Route path='/faq' element={<FAQ/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
