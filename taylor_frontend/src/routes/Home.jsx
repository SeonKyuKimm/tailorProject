import { useNavigate } from "react-router-dom"
import { useState } from "react"
import suitFabric from "../assets/suitFabricPng.png"

import Login from './Login'
import './Home.css'

function Home() {
    const navigate = useNavigate()
    
    const [showLogin, setShowLogin] = useState(false);

     return (
        <section id="center">

            <div style={{paddingTop : "17%"}}>
                <img src={suitFabric} className="base" alt="" />
            </div>

            {!showLogin && (
                <>
                    <div className="text-2xl font-bold">
                        <p>Tailor In JEJU, SOUTH KOREA</p>
                    </div>

                    <div className="text-1xl">
                        <p>
                            48, O-nam-ro, Jeju-si, Jeju Special Self-Governing Province,
                            Republic of Korea
                        </p>
                        &nbsp;
                    </div>

                    <div className="btn-family">
                        <button
                            type="button"
                            className="btns text-1xl"
                            onClick={ () => setShowLogin(true) }
                        >
                            Login
                        </button>
                    </div>
                </>
            )}

            {showLogin && <Login />}
        </section>
    );

}

export default Home