import './Header.css'
import suitFabricPng from '../assets/suitFabricPng.png'

import { Link } from 'react-router-dom' 

function Header() {
  return (
    <header>
      <div className="header-container">
        <section>
            <img src={suitFabricPng} style={{padding : "5% 5% 5% 5%"}} />
        </section>

        <section>
            <ul className="header-a-family">
                <li>RESERVATION</li>
                <li>SERVICE</li>
                <li>CONTECT US</li>
                <li>ABOUT US</li>
            </ul>
        </section>
      </div>
    </header>
  );
}

export default Header;