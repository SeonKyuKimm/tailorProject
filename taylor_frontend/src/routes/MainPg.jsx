import { useState } from "react"

import JoojiDrow from "../assets/main/JooJiDrow.jpg"
import JoojiHand from "../assets/main/JoojiHand.jpg"

import MainJooji from "../assets/main/MainJooji.jpg"

import DarangShi from "../assets/main/DarangShi.jpg"

import './MainPg.css'

function MainPg() {
    return (
        <>
            <div class="main">
                <span className="ormm">
                    <img className="ormm" src={DarangShi}></img>
                    <h1>제주</h1>
                </span>
            </div>
            <div id="center">
                <span>test
                </span>
                <span>
                    <img src={JoojiHand}></img>
                </span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
                <span>test</span>
            </div>
        </>
    )
}

export default MainPg