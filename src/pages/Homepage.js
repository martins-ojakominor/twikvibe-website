import styled from 'styled-components';
import Header from '../components/Header';
import Posts from '../components/Posts';
import Frames from '../components/Frames';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTE } from '../utils/Api';
import { refreshAccessToken } from '../utils/RefreshAccessToken';
import Users from '../components/Users';
import { useLocation } from 'react-router-dom';



const Container = styled.div`
    flex: 1;  // use flex: 1 for all the pages container.
    // background-color: var(--twikVibe-dark-grey-bg);

    // @media screen and (max-width: 1100px){
    //     padding: 0;
    // }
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

const PostsContainer = styled.div`
    // height: 100vh; 
    // overflow-y: auto;
    padding: 10px;


`;
const MenuContainer = styled.div`
    display: flex;
    align-items: center;
    position: sticky;
    top: 0px;
    background: var(--twikVibe-dark-theme-bg-color);
    // backdrop-filter: blur(10px);

    z-index: 11;

    @media screen and (max-width: 600px){
        top: 34px;
    }
`;
const MenuItem = styled.div`
    padding: 20px;
    cursor: pointer;
`;
const RightContainer = styled.div`
    // width: 250px;
    position: sticky;
    top: 0;
    height: 100vh; 
    overflow: hidden;

    @media screen and (max-width: 1100px){
        display: none;
    }
`;

const UsersContainer = styled.div`
    // height: 100vh; 
    // overflow-x: hidden;
    width: 380px;


`;

const Homepage = () => {

    const location = useLocation();
    const accessToken = localStorage.getItem('accessToken')
    const [posts, setPosts] = useState(() => {
        const savedPosts = localStorage.getItem('posts');
        return savedPosts ? JSON.parse(savedPosts) : [];
    });
    const [popularUsers, setPopularUsers] = useState([]);
    const [loadingPosts, setLoadingPosts] = useState(true);
    const [loadingPopularUsers, setLoadingPopularUsers] = useState(true);

    const [refresh, setRefresh] = useState(false);

    useEffect(() => {
        console.log('poping')
        const handlePopState = (event) => {
          // Access the state object if available
          const state = event.state;
    
          // Do something based on the popstate event
          console.log('Popstate event:', state);
        };
    
        window.addEventListener('popstate', handlePopState);
    
        // Cleanup on unmount
        return () => {
          window.removeEventListener('popstate', handlePopState);
        };
      }, []); 



    const getUserProfile = useCallback(async({userId})=>{
        try {
            const response = await axios.get(`${API_ROUTE}getUserById?userWhoseAccountWeWantToGetId=${userId}`,{
                headers: {Authorization: accessToken}
            });

            const userName = response.data.returnWithoutPassword.userName;
            const fullName = response.data.returnWithoutPassword.fullName;
            const profilePicture = response.data.returnWithoutPassword.profilePicture;
            const subscribers = response.data.returnWithoutPassword.subscribers;
            const hasVerificationBadge = response.data.returnWithoutPassword.hasVerificationBadge;
            const verificationBadgeType = response.data.returnWithoutPassword.verificationBadgeType;
            return {fullName: fullName, profilePicture: profilePicture, userName: userName, subscribers: subscribers, hasVerificationBadge: hasVerificationBadge, verificationBadgeType: verificationBadgeType};
        } catch (error) {
            
        }
    },[accessToken])

    const getPosts = useCallback(async()=>{
        try {
            const response = await axios.get(`${API_ROUTE}getRecommendedPosts`,{
                headers: {Authorization: accessToken}
            })

            const userData = await Promise.all(
                response.data.map(async (post) => {
                    const userProfile = await getUserProfile({ userId: post.userId });
                    return {
                        ...post,
                        userName: userProfile.userName,
                        fullName: userProfile.fullName, // Attach the fetched full name to the chat
                        profilePicture: userProfile.profilePicture, // Attach the fetched full name to the chat
                        subscribers: userProfile.subscribers,
                        hasVerificationBadge: userProfile.hasVerificationBadge,
                        verificationBadgeType: userProfile.verificationBadgeType,
                    };
                })
            );


            setPosts(userData)
            // store array in local storage
            setLoadingPosts(false)
            // console.log(response.data)
        } catch (error) {
            // check if access token has expired
            if(error.status === 403){
                const { accessToken } = await refreshAccessToken();

                if(accessToken){
                    const response = await axios.get(`${API_ROUTE}getAllPosts`,{
                        headers: {Authorization: accessToken}
                    })
                    
                    const userData = await Promise.all(
                        response.data.map(async (post) => {
                            const userProfile = await getUserProfile({ userId: post.userId });
                            return {
                                ...post,
                                userName: userProfile.userName,
                                fullName: userProfile.fullName, // Attach the fetched full name to the chat
                                profilePicture: userProfile.profilePicture, // Attach the fetched full name to the chat
                                subscribers: userProfile.subscribers,
                                hasVerificationBadge: userProfile.hasVerificationBadge,
                                verificationBadgeType: userProfile.verificationBadgeType,
                            };
                        })
                    );

                    setPosts(userData)
                    setLoadingPosts(false)
                }
            }else{
                console.log(error)
            }
        }
    },[accessToken, getUserProfile])

    const getPopularUsersWithoutVerificationBadge = useCallback(async()=>{
        try {
            const response = await axios.get(`${API_ROUTE}getPopularUsersWithoutVerificationBadge`,{
                headers: {Authorization: accessToken}
            });

            setPopularUsers(response.data);
            console.log(response.data)
            setLoadingPopularUsers(false);
        } catch (error) {
            if(error.status === 403){
                const { accessToken } = await refreshAccessToken();

                if(accessToken){
                    const response = await axios.get(`${API_ROUTE}getPopularUsersWithoutVerificationBadge`,{
                        headers: {Authorization: accessToken}
                    });
        
                    setPopularUsers(response.data);
                    setLoadingPopularUsers(false);
                }
            }else{
                console.log(error)
            }
        }
    },[accessToken])

    // useEffect(()=>{
    //     getPosts();
    //     getPopularUsersWithoutVerificationBadge();
    // },[getPosts, getPopularUsersWithoutVerificationBadge])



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
                    <PostsContainer>
                        {loadingPosts?'Loading...':(
                            // keep alive stops the posts component from refreshing
                                <Posts posts={posts} setPosts={setPosts}/>
                            )}
                    </PostsContainer>


                </LeftContainer>

                <RightContainer>
                    <UsersContainer>
                        <MenuItem>Suggestions</MenuItem>
                    
                        {loadingPopularUsers?'loading':<Users users={popularUsers} setUsers={setPopularUsers}/>}
                    </UsersContainer>
                    
                </RightContainer>
            </InnerContainer>
        
        </Container>
    )
}

export default Homepage