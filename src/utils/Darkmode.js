import React, { useState } from 'react'
// import { MdOutlineLightMode } from "react-icons/md";
import styled from 'styled-components';
import ToggleSwitch from '../components/ToggleSwitch';
import axios from 'axios';
import { API_ROUTE } from './Api';
import { refreshAccessToken } from './RefreshAccessToken';


const DarkModeTogle = styled.div`
    
`;

const Container = styled.label`
    display: flex;
    align-items:center;
    gap: 20px;
    cursor:pointer;
    color: var(--dark_color);
    cursor:pointer;
    color: var(--dark_color);
    font-size: 15px;
    font-weight: 00;
    padding: 15px;
    border-radius:10px;
    text-align: center;

    &:hover{
        background: var(--light_transparent_black);
    }
`;

const DarkMode = () => {
    const selecetedTheme = localStorage.getItem('selectedTheme');
    const [currentMode, setCurrentMode] = useState(selecetedTheme==='dark'?'Dark Mode':'Light Mode')
    const accessToken = localStorage.getItem('accessToken')
    
    
    const setDarkModeTheme = async ({darkModeTheme}) => {
        try {
            const response = await axios.post(`${API_ROUTE}updateProfile`,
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
                    const retryResponse = await axios.post(`${API_ROUTE}updateProfile`, 
                        { darkModeTheme: darkModeTheme.toString() },
                        {
                            headers: {
                                Authorization: accessToken // Use the new token for this request
                            }
                        }
                    );
        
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
            setCurrentMode('Dark Mode');
        } else {
            setLightMode();
            setCurrentMode('Light Mode');
        }
    }
    
    return (
        <DarkModeTogle onClick={()=>{}} className='darkmodetoggle'>
            <Container>
                {/* <MdOutlineLightMode style={{cursor:'pointer', color:'var(--dark_color)'}}/> */}
                {currentMode}
                <ToggleSwitch
                    isChecked={selecetedTheme!=='dark'?false:true}
                    onChange={toggleTheme}
                />
            </Container>
            
        </DarkModeTogle>
    )
}

export default DarkMode;