import styled from 'styled-components';
import Header from '../components/Header';
import Posts from '../components/Posts';
import Frames from '../components/Frames';
import { useCallback, useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { API_ROUTE } from '../utils/Api';
import { refreshAccessToken } from '../utils/RefreshAccessToken';
import Users from '../components/Users';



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


const Homepage = ({setShowHeader, storedHomepageScrollPosition, setStoredHomepageScrollPosition, setHomepageStoredPopularUsers, storedHomepagePopularUsers, storedHomepagePosts, setStoredHomepagePosts}) => {    
    const accessToken = localStorage.getItem('accessToken')
    const [posts, setPosts] = useState([]);
    const [popularUsers, setPopularUsers] = useState([]);
    const [loadingPosts, setLoadingPosts] = useState(true);
    const [loadingPopularUsers, setLoadingPopularUsers] = useState(true);
    const [showPosts, setShowPosts] = useState(true)

    const userId = localStorage.getItem('userId')


    // scroll position state
    const [scrollPosition, setScrollPosition] = useState(0);

    const scrollPositionRef = useRef(null);



    // reveal side bar 
    useEffect(()=>{
        setShowHeader(true);
    },[setShowHeader])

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

    const getPostComments = useCallback(async(postId) => {
        try {
            const response = await axios.get(`${API_ROUTE}getComments?postId=${postId}`, {
                headers: { Authorization: accessToken },
            });
            return response.data; // Assuming response.data is an array of comments
        } catch (error) {
            console.error("Error fetching comments:", error);
            return [];
        }
    }, [accessToken]);
    
    const getPosts = useCallback(async () => {
        try {
            const response = await axios.get(`${API_ROUTE}getLatestPosts`, {
                headers: { Authorization: accessToken },
            });


    
            if (response.data.length) {
                const userData = await Promise.all(
                    response.data.map(async (post) => {
                        const userProfile = await getUserProfile({ userId: post.userId });
                        
                        // Get comments for this post
                        const comments = await getPostComments(post._id);
                        
                        // Fetch user profiles for each comment's userId
                        const commentData = await Promise.all(
                            comments.map(async (comment) => {
                                const commentUserProfile = await getUserProfile({ userId: comment.userId });
                                return {
                                    ...comment,
                                    profilePicture: commentUserProfile.profilePicture,
                                    subscribers: commentUserProfile.subscribers,
                                };
                            })
                        );
    
                        // Filter comments where the logged-in user is subscribed to the commenter
                        const subscribedComments = commentData.filter(comment =>
                            comment.subscribers.includes(userId)
                        );
    
                        // Get profile pictures of first 3 subscribed commenters
                        const firstThreeProfilePics = subscribedComments
                            .slice(0, 3)
                            .map(comment => comment.profilePicture);
    
                        // Add comments count and the profile pictures to the post data
                        return {
                            ...post,
                            userName: userProfile.userName,
                            fullName: userProfile.fullName,
                            profilePicture: userProfile.profilePicture,
                            subscribers: userProfile.subscribers,
                            hasVerificationBadge: userProfile.hasVerificationBadge,
                            verificationBadgeType: userProfile.verificationBadgeType,
                            commentsCount: comments.length,
                            firstThreeCommenters: firstThreeProfilePics,
                        };
                    })
                );

                console.log(userData)
    
                setPosts(userData);
    
                // Optionally store posts in local storage or state
                setStoredHomepagePosts(userData);
            }
    
            setLoadingPosts(false);
        } catch (error) {
            if (error.status === 403) {
                const { accessToken } = await refreshAccessToken();
                if (accessToken) {
                    // Retry fetching posts with refreshed token
                    getPosts();
                }
            } else {
                console.error(error);
            }
        }
    }, [accessToken, getUserProfile, getPostComments, userId, setStoredHomepagePosts]);
    
    

    const getPopularUsersWithoutVerificationBadge = useCallback(async()=>{
        try {
            const response = await axios.get(`${API_ROUTE}getPopularUsersWithVerificationBadge`,{
                headers: {Authorization: accessToken}
            });

            setPopularUsers(response.data);

            // set the the stored user for the general app as well to avoid refreh
            setHomepageStoredPopularUsers(response.data)
            
            
            setLoadingPopularUsers(false);
        } catch (error) {
            if(error.status === 403){
                const { accessToken } = await refreshAccessToken();

                if(accessToken){
                    const response = await axios.get(`${API_ROUTE}getPopularUsersWithVerificationBadge`,{
                        headers: {Authorization: accessToken}
                    });
        
                    setPopularUsers(response.data);

                    // set the the stored user for the general app as well to avoid refreh
                    setHomepageStoredPopularUsers(response.data)
                    
                    
                    setLoadingPopularUsers(false);
                }
            }else{
                console.log(error)
            }
        }
    },[accessToken, setHomepageStoredPopularUsers])

    const scrollToPosition = () => {
        setTimeout(() => {
            window.scrollTo({ 
                top: storedHomepageScrollPosition,
                behavior: "smooth"
            });

            // set the back button tp to false in other for the page to not misbehave
            setShowPosts(false)
        }, 100);
    };

    useEffect(()=>{

        // check if there are any posts stored  in the general app state first and if the back button was pressed
        if(storedHomepagePosts&&showPosts){
            setPosts(storedHomepagePosts);
            setPopularUsers(storedHomepagePopularUsers);

            scrollToPosition();

            

            setLoadingPosts(false);
            setLoadingPopularUsers(false);
        }else{

            // call new posts if there are no already stored posts in the state
            getPosts();
            getPopularUsersWithoutVerificationBadge();
        }
        
    },[])


    // check the exact position i am at in the screen
    useEffect(() => {
        const handleScroll = () => {
            setScrollPosition(window.scrollY);
            setStoredHomepageScrollPosition(window.scrollY)
        };
    
        window.addEventListener("scroll", handleScroll);
    
        // Cleanup the event listener when the component unmounts
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [setStoredHomepageScrollPosition]);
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