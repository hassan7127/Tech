import './blog.css'
import Text_div2 from '../../components/Text_div2/Text_div2'
import Button from '../../components/Button/Button'
import pic1 from '../../assets/blog-image1.webp'
import pic2 from '../../assets/blog-image2.webp'
import pic3 from '../../assets/blog-image3.webp'
import pic4 from '../../assets/blog-image4.webp'
import pic5 from '../../assets/blog-image5.webp'
import pic6 from '../../assets/blog-image6.webp'
import {Link} from 'react-router-dom'
import Header2 from '../../components/Header2/Header2'


const Blog = () => {
  return (
    <>
      <Header2
        title='Blog'
        sub_title='Blog'
        />
    <div className='blog_main_div'>
       <div className='blog_inner_div'>
           <img src={pic1} alt='pic'/>
           <Text_div2
             title='Necessity May Give us Best Virtual Court'
           />
           <br/>
           <Link to='/read_more'
           state={{
            read_more_img:pic1,
            sub_info:'12 August 2026 Admin'
           }}
           >
           <Button text='Read More' style={{width:'150px'}}/>
           </Link>
       </div>

        <div className='blog_inner_div'>
           <img src={pic2} alt='pic'/>
           <Text_div2
             title='Tackling the Changes of Retail Industry'
           />
           <br/>
           <Link to='/read_more'
           state={{
            read_more_img:pic2,
            sub_info:'16 September 2026 HR'
           }}
           >
           <Button text='Read More' style={{width:'150px', 
           BackgroundColor:'gainsboro'}}/>
           </Link>
       </div>

        <div className='blog_inner_div'>
           <img src={pic3} alt='pic'/>
           <Text_div2
             title='Easy and Most Powerful Serve & Platform'
           />
           <br/>
           <Link to='/read_more'
           state={{
            read_more_img:pic3,
            sub_info:'24 June 2026 Adviser'
           }}
           >
           <Button text='Read More' style={{width:'150px'}}/>
           </Link>
       </div>

        <div className='blog_inner_div'>
           <img src={pic4} alt='pic'/>
           <Text_div2
             title='Keep Your Business Safe & Availability.'
           />
           <br/>
           <Link to='/read_more'
           state={{
            read_more_img:pic4,
            sub_info:'16 November 2026 Manager'
           }}
           >
           <Button text='Read More' style={{width:'150px'}}/>
           </Link>
       </div>

        <div className='blog_inner_div'>
           <img src={pic5} alt='pic'/>
           <Text_div2
             title='Powerful Server Platform Global Solution'
           />
           <br/>
           <Link to='/read_more'
           state={{
            read_more_img:pic5,
            sub_info:'5 May 2026 Rector'
           }}
           >
           <Button text='Read More' style={{width:'150px'}}/>
           </Link>
       </div>

        <div className='blog_inner_div'>
           <img src={pic6} alt='pic'/>
           <Text_div2
             title='What the Holding Back the It Solution'
           />
           <br/>
           <Link to='/read_more'
           state={{
            read_more_img:pic6,
            sub_info:'24 December 2026 CEO'
           }}
           >
           <Button text='Read More' style={{width:'150px'}}/>
           </Link>
       </div>
    </div>
</>
  )
}

export default Blog
