import Text_div from '../../components/Text_div/Text_div'
import Text_div2 from '../../components/Text_div2/Text_div2'
import Button from '../../components/Button/Button'
import pic1 from '../../assets/blog-image1.webp'
import pic2 from '../../assets/blog-image2.webp'
import pic3 from '../../assets/blog-image3.webp'
import { Link } from 'react-router-dom'

const Blog_news = () => {
  return (
    <>
    <Text_div title='BLOG & NEWS'
        sub_title='Explore Blogs and News'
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
</div>
</>
  )
}

export default Blog_news
