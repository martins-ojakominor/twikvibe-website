import styled from 'styled-components';
import Header from '../components/Header';
import Posts from '../components/Posts';
import Frames from '../components/Frames';
import { useCallback } from 'react';
import MobileNav from '../components/MobileNav';
// import DarkMode from '../utils/Darkmode';


const Container = styled.div`
    flex: 1;  // use flex: 1 for all the pages container.
    padding-right: 10px;

    @media screen and (max-width: 1100px){
        padding: 0;
    }
`;

const InnerContainer = styled.div`
    display: flex;
    justify-content: space-between;

    @media screen and (max-width: 1100px){
        display: block;
    }
`;
const LeftContainer = styled.div`
    width: 600px;
    height: 1000px;

    @media screen and (max-width: 1100px){
        margin: auto;
    }

    @media screen and (max-width: 800px){
        width: 100%;
    }

`;
const MenuContainer = styled.div`
    display: flex;
    align-items: center;
    position: sticky;
    top: 0;
`;
const MenuItem = styled.div`
    padding: 10px;
    cursor: pointer;
`;
const RightContainer = styled.div`
    background: pink;
    width: 250px;
    position: sticky;
    top: 0;
    height: 100vh; 
    overflow: hidden;

    @media screen and (max-width: 1100px){
        display: none;
    }
`;

const Homepage = () => {

    const getPosts = useCallback(async()=>{

    })
    

    return (
        <Container>

            <InnerContainer>
                <div></div>
                <div></div>
                <LeftContainer>
                    <MenuContainer>
                        <MenuItem>Discover</MenuItem>
                        <MenuItem>Following</MenuItem>
                    </MenuContainer>

                    <Posts />

                    <Frames />

                </LeftContainer>

                <RightContainer>
                    suggesstions
                </RightContainer>
            </InnerContainer>
            
            <MobileNav/>
        </Container>
    )
}

export default Homepage