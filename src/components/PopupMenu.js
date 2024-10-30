// import {  useState } from "react";
import styled from "styled-components"
import ToggleSwitch from "./ToggleSwitch";
import axios from "axios";
import { API_ROUTE } from "../utils/Api";
import { refreshAccessToken } from "../utils/RefreshAccessToken";
import { Link } from "react-router-dom";

const Container = styled.div`
    position: fixed;
    bottom: 100px;
    left: 100px;
    padding: 10px;
    background: var(--twikVibe-dark-theme-bg-color);
    z-index:12;
`;

const ThemeToggle = styled.div`
    display: block;

    // @media screen and (max-width: 600px){
    //     display: none;
    // }
`;

const PopupMenu = ({setPopupMenuOpen}) => {
    const selecetedTheme = localStorage.getItem('selectedTheme');
    // const [currentMode, setCurrentMode] = useState(selecetedTheme==='dark'?'Dark Mode':'Light Mode')
    const accessToken = localStorage.getItem('accessToken')
    
    
    const setDarkModeTheme = async ({darkModeTheme}) => {
        try {
            await axios.post(`${API_ROUTE}updateProfile`,
                { darkModeTheme: darkModeTheme.toString()},
                {headers: {
                    Authorization: accessToken
                }})

        } catch (error) {
            if(error.status === 403){
                // refresh access token
                const {accessToken} = await refreshAccessToken();

                if (accessToken) {
                    // Optionally, update the authorization header with the new token
                    setDarkModeTheme()
        
                }
            }

            console.log(error.message)
        }
    }

    const setDarkMode = ()=>{
        document.querySelector("body").setAttribute('data-theme', 'dark')
        localStorage.setItem('selectedTheme', 'dark')
        setDarkModeTheme({darkModeTheme: true})
    }

    const setLightMode = ()=>{
        document.querySelector("body").setAttribute('data-theme', 'light')
        localStorage.setItem('selectedTheme', 'light')
        setDarkModeTheme({darkModeTheme: false})
    }


    

    if(selecetedTheme==='dark' || selecetedTheme === null){
        setDarkMode();
    }



    const toggleTheme = (e)=>{
        if(selecetedTheme!=='dark'){
            setDarkMode();
            // setCurrentMode('Dark Mode');
        } else {
            setLightMode();
            // setCurrentMode('Light Mode');
        }
    }



    
    return (
        <Container>
            <Link onClick={()=>setPopupMenuOpen(prev=>!prev)} to='/settings'>
                <div>Monetisation</div>
            </Link>
            <Link onClick={()=>setPopupMenuOpen(prev=>!prev)} to='/settings'>
                <div>Settings</div>
            </Link>
            <Link onClick={()=>setPopupMenuOpen(prev=>!prev)} to='/settings'>
                <div>Settings</div>
            </Link>

            <ThemeToggle>
                <ToggleSwitch
                    isChecked={selecetedTheme!=='dark'?false:true}
                    onChange={toggleTheme}
                />
            </ThemeToggle>
        </Container>
    )
}

export default PopupMenu