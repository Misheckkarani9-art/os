import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

// Components
// Pages
import Signup from './components/Signup';
import Signin from './components/Signin';
import Getproduct from './components/Getproducts';
import Makepayment from './components/Makepayment';
import Notfound from './components/Notfound';
import { useState } from 'react';
import Addproducts from './components/Addproducts';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer'
import Explore from './components/Explore';
import Profile from './components/Profile';


import About from './components/About';
import ContactUs from './components/Contact';
import Cart from './components/Cart';
import ChatBox from './components/Chatbox';











function App() {
  // Lifted search state
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <Router>
      <div className="App">
        <Navbar/><br /><br />
        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route 
            path="/getproducts" 
            element={<Getproduct searchQuery={searchQuery} />} 
          />
          <Route path="/addproducts" element={<Addproducts />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/makepayment" element={<Makepayment />} />
          <Route path="*" element={<Notfound />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/chartbox' element={<ChatBox/>}/>

       
        
         
         
          
        </Routes>
         <>
      <ChatBox />
    </>

       <Footer/>
      </div>
    </Router>
  );
}

export default App;


