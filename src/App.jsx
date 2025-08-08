import React from 'react'

function 
(props) {
  return (
    <div>
      <h1>hello{props.name} apirants</h1>
    </div>
  )
}
function App(){
return <App1 name='teks accademy' />
}
export default App



























/*import React from 'react'
import reactDom from 'react-dom'
import 'react-router-dom'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Componet/Home/Home'
import About from './Componet/About/About'
import Contact from './Componet/Contact/Contact'
import Blog from './Componet/blog/Blog'
import Service from './Componet/Service/Service'

export default function App() {
  return (
   <BrowserRouter>
   <Routes>
    <Route>
<Route path='/' element={<Home />} />
<Route path='about' element={<About />} />
<Route path='contact' element={<Contact />} />
<Route path='blog' element={<Blog/>}/>
<Route path='service' element={<Service/>} />
    </Route>
   </Routes>
   </BrowserRouter>
  )
}
*/