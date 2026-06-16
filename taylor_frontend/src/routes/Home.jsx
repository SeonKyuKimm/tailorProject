import { useNavigate } from "react-router-dom"

import suitFabric from "../assets/suitFabricPng.png"

import './Home.css'

function Home() {
    const navigate = useNavigate()
    
    return(
        <>
            <section id="center">
                {/* 로고 사진 */}
                <div >
                    <img src={suitFabric} className="base" alt="" />
                </div>

                {/* 글 */}
                <div className="text-2xl font-bold">
                    <p>Tailor In JEJU, SOUTH KOREA</p>
                </div>

                <div className="text-1xl">
                    <p>48, O-nam-ro, Jeju-si, Jeju Special Self-Governing Province, Republic of Korea</p>
                </div>

                <div className="btn-family">
                    <button type="button" className="btns text-1xl"  onClick={() => navigate("/login")}>
                        Login
                    </button>
                </div>
            </section>
            
        </>
    )

}

export default Home