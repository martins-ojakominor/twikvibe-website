import { Link, NavLink } from "react-router-dom";
import styled from "styled-components"
import { useState } from "react";
import MobileNavButton from "./MobileNavButton";

const Container = styled.div`
    display: flex;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 10;
    display: none;
    padding: 5px;
    gap: 5px;

    @media screen and (max-width: 600px){
        display: flex;
    }


`;

const MobileNav = () => {
    return (
        <Container>
            <MobileNavButton text='icon' link='/'/>
            <MobileNavButton text='icon' link='/search'/>
            <MobileNavButton text='icon' link='/create'/>
            <MobileNavButton text='icon' link='/inbox'/>
            <MobileNavButton text='icon' link='/notifications'/>
            <MobileNavButton text='icon' link='/profile'/>
        </Container>
    )
}

export default MobileNav