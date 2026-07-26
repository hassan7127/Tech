import Bussiness_solution from "../../components/Bussiness_solution/Bussiness_solution"
import Counter from "../../components/Counter/Counter"
import Header from "../../components/Header/Header"
import Offers from "../../components/Offers/Offers"
import Deliver from '../../components/Deliver/Deliver'
import Development from "../../components/Development/Development"
import Blog_news from "../../components/Blog_news/Blog_news"

const Home = () => {
  return (
    <>
    <Header/>
    <Offers/>
    <Bussiness_solution/>
    <Counter/>
    <Deliver/>
    <Development/>
    <Blog_news/>
    </>
  )
}

export default Home
