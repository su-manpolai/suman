import'./contact.css'
import { Link } from 'react-router-dom'
import Nav from '../Nav/Nav'
import Header from '../Header/Header'
import Footer from '../Footer/Footer'
function Contact(){
    return(
        <div>
           <div>
           <ul>
                <li><a href=""><Link to='/'>Home</Link></a></li>
                <li><a href=""><Link to='/About'>About</Link></a></li>
                <li><a href=""><Link to='/contact'>contact</Link></a></li>
                <li><a href=""><Link to='/blog'>blog</Link></a></li>
                <li><a href=""><Link to='/service'>service</Link></a></li>
            </ul>
           </div>
           <h1>contact component</h1>
           <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Beatae officiis ut vel nobis repellendus possimus. Placeat voluptates magni laborum perferendis vitae, ad aut, iure labore fuga vel dicta. Temporibus, consequatur.</p>
        </div>
    )
}
export default Contact