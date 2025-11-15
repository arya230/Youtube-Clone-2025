import React from "react";
import { useNavigate } from "react-router-dom";
import Youtube_Logo from "../assets/logos/YouTube_Logo.png"

const Navbar :React.FC = () => {
    let navigate = useNavigate();

    let handleOnLogoClick = () => {
        navigate('/');

    }
return (
    <>
    <div className="w-full h-[5vh] bg-gray-200 flex justify-between">
    {/* This is the Top-Left Container */}
    <div className="flex items-center justify-between w-[8%]">
        <span className="material-icons">menu</span>
        <img src={Youtube_Logo} alt="Youtube Logo Icon" className="w-[80px] h-[30px]" onClick={handleOnLogoClick}/>
    </div>
    {/* This is the Top-center Container */}
    {/* <div className="flex border border-black w-[35%]"> */}
    <div className="flex items-center w-[40%] ">
        <form action="/search" method="get" className="flex w-[100%] border border-black">
        <input type="search" id="search-input" name = "q" placeholder="Search" className="w-[100%] border border-black"/>
        <span className="material-icons border border-black border-l-0">search</span>
        </form>
        <span className="material-icons">mic</span>
    </div>
    {/* </div> */}
    {/* This is the top-right container */}
    <div className="flex">
        

    </div>


    </div>
    </>
    
    
)}

export default Navbar;