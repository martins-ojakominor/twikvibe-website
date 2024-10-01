import styled from 'styled-components';
import Header from '../components/Header';
import Posts from '../components/Posts';
import Frames from '../components/Frames';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTE } from '../utils/Api';
import { refreshAccessToken } from '../utils/RefreshAccessToken';
// import DarkMode from '../utils/Darkmode';


const Container = styled.div`
    flex: 1;  // use flex: 1 for all the pages container.
    // padding-right: 10px;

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
    width: 500px;
    // height: 1000px;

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
    top: 0px;
    background: var(--twikVibe-dark-theme-bg-color);

    @media screen and (max-width: 600px){
        top: 50px;
    }
`;
const MenuItem = styled.div`
    padding: 10px;
    cursor: pointer;
`;
const RightContainer = styled.div`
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

    // const userId = localStorage.getItem('userId')
    // const accessToken = localStorage.getItem('accessToken')
    // const [posts, setPosts] = useState([])

    // const getPosts = useCallback(async()=>{
    //     try {
    //         const response = await axios.get(`${API_ROUTE}getAllPosts`,{
    //             headers: {Authorization: accessToken}
    //         })

    //         setPosts(response.data)
    //         console.log(response.data)
    //     } catch (error) {
    //         // check if access token has expired
    //         if(error.status === 403){
    //             const { accessToken } = await refreshAccessToken();

    //             if(accessToken){
    //                 const response = await axios.get(`${API_ROUTE}getAllPosts`,{
    //                     headers: {Authorization: accessToken}
    //                 })
    
    //                 setPosts(response.data)
    //             }
    //         }else{
    //             console.log(error)
    //         }
    //     }
    // },[accessToken])

    // useEffect(()=>{
    //     getPosts();
    // },[getPosts])

    // dummy Data Object  
const dummyDataposts = [
    {
        userName:"DebbyTheGirl",
        content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
        timestamp: new Date().toISOString().slice(0,10),
        images: [
            'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
        ]
    },
    {
        userName:"DebbyTheGirl",
        content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
        timestamp: new Date().toISOString().slice(0,10),
        images: [
            'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
            'https://i.pinimg.com/564x/7e/c9/03/7ec903b3a86c80bc740ebfe18f181a5f.jpg'
        ]
    },
    {
        userName:"DebbyTheGirl",
        content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
        timestamp: new Date().toISOString().slice(0,10),
        images: [
            'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
            'https://i.pinimg.com/564x/7e/c9/03/7ec903b3a86c80bc740ebfe18f181a5f.jpg',
            'https://i.pinimg.com/564x/2e/9d/07/2e9d07a6b225b7fe5422186ff63cc92c.jpg'
        ]
    },
    {
        userName:"DebbyTheGirl",
        content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
        timestamp: new Date().toISOString().slice(0,10),
        images: [
            'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
            'https://i.pinimg.com/564x/7e/c9/03/7ec903b3a86c80bc740ebfe18f181a5f.jpg',
            'https://i.pinimg.com/564x/2e/9d/07/2e9d07a6b225b7fe5422186ff63cc92c.jpg',
             'https://i.pinimg.com/564x/2e/9d/07/2e9d07a6b225b7fe5422186ff63cc92c.jpg'
        ]
    },
]
    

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

                    {/* parse dummy data to the post component  */}
                    {/* Martins no vex say i do this thing o  */}
                    <Posts posts={dummyDataposts}/>


                </LeftContainer>

                <RightContainer>
                    suggesstions
                </RightContainer>
            </InnerContainer>
        
        </Container>
    )
}

export default Homepage