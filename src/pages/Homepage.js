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
    border-color:#424141;
    border-width:0.5px;
    border-style:solid;
    border-top-color:transparent;
    border-bottom-color:transparent;
    display:flex;
    flex-direction:column;
    gap:2.5em;

    @media screen and (max-width: 1100px){
        margin: auto;
        border-color:transparent;
    }

    @media screen and (max-width: 800px){
        width: 100%;
    }

`;
const MenuContainer = styled.div`
    display: flex;
    align-items: center;
    position: sticky;
    top: 20px;
    gap:15em;
    justify-content:center;

    @media screen and (max-width: 600px){
        top: 50px;
        gap:5em;
    }
`;
const MenuItem = styled.div`
    padding: 10px;
    cursor: pointer;
`;

const RightContainer = styled.div`
    width: 250px;
    position: sticky;
    top: 30px;
    height: 100vh; 
    overflow: hidden;

    @media screen and (max-width: 1100px){
        display: none;
    }
`;

const Homepage = () => {

    const userId = localStorage.getItem('userId')
    const accessToken = localStorage.getItem('accessToken')
    const [posts, setPosts] = useState([])

    const getPosts = useCallback(async()=>{
        try {
            const response = await axios.get(`${API_ROUTE}getAllPosts`,{
                headers: {Authorization: accessToken}
            })

            setPosts(response.data)
            console.log(response.data)
        } catch (error) {
            // check if access token has expired
            if(error.status === 403){
                const { accessToken } = await refreshAccessToken();

                if(accessToken){
                    const response = await axios.get(`${API_ROUTE}getAllPosts`,{
                        headers: {Authorization: accessToken}
                    })
    
                    setPosts(response.data)
                }
            }else{
                console.log(error)
            }
        }
    },[accessToken])

    useEffect(()=>{
        getPosts();
    },[getPosts])

    

    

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

                    {/* <Frames /> */}

                    {posts.map((post, index)=>(
                        <div key={index}>
                            {post.content}
                        </div>
                    ))}

                </LeftContainer>

                <RightContainer>
                    suggesstions
                </RightContainer>
            </InnerContainer>
        
        </Container>
    )
}

export default Homepage