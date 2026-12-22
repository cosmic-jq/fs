import React from 'react';

function Home() {
    return (
        <div className="page">
            <h1>Home Page</h1>
            <p>Welcome to the homepage of our application!</p>
        </div>
    );
}

export default Home;



import React from 'react';

function About() {
    return (
        <div className="page">
            <h1>About Us</h1>
            <p>This is the about page, where you can learn more about us.</p>
        </div>
    );
}

export default About;




import React from 'react';
import { useNavigate } from 'react-router-dom';

function Contact() {
    const navigate = useNavigate();

    return (
        <div className="page">
            <h1>Contact Page</h1>
            <p>Get in touch with us through this contact page.</p>

            <button onClick={() => navigate('/')}>
                Go to Home
            </button>
        </div>
    );
}

export default Contact;






import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <div className="App">
                <nav>
                    <h2>My Application</h2>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </nav>

                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;






import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
);






body {
    font-family: Arial;
}

nav {
    background: white;
    padding: 15px;
    display: flex;
    justify-content: space-between;
}

nav ul {
    display: flex;
    gap: 20px;
}

nav a {
    color: black;
}

main {
    text-align: center;
    padding: 30px;
}

.page {
    background: rgb(255, 255, 255);
    padding: 30px;
}

h1 {
    color: rgb(0, 0, 0);
}

button {
    background: gray;
    color: white;
    padding: 10px;
}
