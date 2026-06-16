import { useState } from "react"

// 통신
import api from "../api/axios"

// auth 아이콘모음
import KakaoIcon from "../assets/kakao.png"
import NaverIcon from "../assets/Naver.png"
import GoogleIcon from "../assets/Google.png"
import FacebookIcon from "../assets/Facebook.png"
import AppleIcon from "../assets/Apple.png"

import suitFabric from "../assets/suitFabricPng.png"

import { useNavigate } from "react-router-dom"

function Login() {
    
    const [usrId, setUsrId] = useState("");
    const [usrPw, setUsrPw] = useState("");
    const navigate = useNavigate();
    
    const handleLogin = async () => {
        try {
            const res = await api.post("/api/auth/login", {
                usrId,
                usrPw
            })
            navigate("/main")
            //console.log(res.data)
        } catch (e) {
                console.log(e);
        }
    }

  return (
    <>
        <div id="center" >
            {/* 로고 사진 */}
            <div >
                <img src={suitFabric} className="base" alt="" />
            </div>
            <h2>Login</h2>
            <input className="inputs"
                   type="text"
                   placeholder=" ID"
                   value={usrId}
                   onChange={(e) => setUsrId(e.target.value)} />

            <input className="inputs"
                   type="password"
                   placeholder=" Password"
                   value={usrPw}
                   onChange={(e) => setUsrPw(e.target.value)} />
            <div>
                <p> Social Login</p>
                &nbsp;
                <hr style={{width: "400px", height: "0.1px", border : "none", backgroundColor : "#9CA3AF"}} />
                &nbsp;
                <ul className="a-family">
                    <li>
                        <a href="#">
                            <span className="a-link" placeholder="네이버로그인">
                                <img src={NaverIcon} />
                            </span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span className="a-link" placeholder="카카오로그인">
                                <img src={KakaoIcon} />
                            </span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span className="a-link" href='#' placeholder="구글로그인">
                                <img src={GoogleIcon} />
                            </span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span className="a-link" href='#' placeholder="애플로그인">
                                <img src={AppleIcon} />
                            </span>
                        </a>
                    </li>
                    <li>
                        <a href="#">
                            <span className="a-link" href='#' placeholder="페이스북로그인">
                                <img src={FacebookIcon} />
                            </span>
                        </a>
                    </li>
                </ul>
            </div>
            <div className="btn-family">
                <button className="btns" onClick={handleLogin}>
                    Login
                </button> &nbsp;
                <button className="btns" >
                    Sign Up
                </button>
            </div>
        </div>

    </>
  )
}
// onClick={() => console.log(id, pw)}
export default Login