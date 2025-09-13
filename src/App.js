import './App.css';
//import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function App() {
  return (
    <div className="App poppins-regular">
      
     

      <BrowserRouter>








      <header >
  <div class="container">
            <nav class="navbar navbar-expand-lg p-1 col-lg-6 col-md-8 mx-auto border-bottom">

    <Link class="navbar-brand fw-normal fs-4" to="/">Sai Srikanth</Link>
    <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler border-0 shadow-none">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="">
  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5" />
</svg>

      </span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNavDropdown">
      <ul class="navbar-nav ms-auto">

        <li class="nav-item px-lg-2">
            
          <Link class="nav-link" to="https://medium.com/@saisrikanths" target='_blank'>Thoughts</Link>
        </li>
        <li class="nav-item px-lg-2">
          <Link class="nav-link" to="/projects">Projects</Link>
        </li>
        <li class="nav-item ps-lg-2">
          <Link class="nav-link" to="/contact">Connect</Link>
        </li>

      </ul>
    </div>
    </nav>
  </div>


    </header>


















        <Routes>

          <Route path="/" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>



    </div>
  );
}

export default App;
