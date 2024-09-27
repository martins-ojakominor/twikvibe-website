import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components"
import { API_ROUTE } from "../utils/Api";
import { refreshAccessToken } from "../utils/RefreshAccessToken";
import { BsThreeDotsVertical } from "react-icons/bs";
import { IoPaperPlane } from "react-icons/io5";
import { IoLinkOutline } from "react-icons/io5";
import IconButton from "../components/IconButton";
import { HiMiniWallet } from "react-icons/hi2";



const Container = styled.div`
    flex: 1;
`;
const ProfileContainer = styled.div`
    width: 500px;
    margin: auto;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 20px;
`;
const ProfileImageSection = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;
const ProfileImageContainer = styled.div`
    width: 90px;
    height:  90px;
    border-radius: 100%;
    overflow: hidden;
    background: var(--twikVibe-dark-grey-bg);
`;
const ProfileImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;
const ProfileTopIconsContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 20px;
`;
const WalletBalance = styled.div`
    padding: 10px;
    border-radius: 50px;
    background: var(--twikVibe-dark-grey-bg);
    color: var(--twikVibe-light-text-color);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    gap: 10px;
    font-size: 15px;
`;
const UserFullName = styled.div`
    color: var(--twikVibe-light-text-color);
    font-size: 18px;
    font-weight: 600;
`;
const Username = styled.div`
    color: var(--twikvibe-grey-color);
    font-size: 15px;
`;
const Bio = styled.div`
    color: var(--twikVibe-light-text-color);
`;
const AnalyticsSection = styled.div`
    display: flex;
    align-items: center;
    gap: 20px;
`;
const AnalyticsItem = styled.div`
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 5px;
    color: var(--twikvibe-grey-color);

    &:hover{
        text-decoration: underline;
    }
`;
const AnalyticsNumber = styled.div`
    color: var(--twikvibe-grey-color);
    font-size: 15px;

`;
const AnalyticsText = styled.div`
    color: var(--twikvibe-grey-color);
    font-size: 15px;
`;
const AnalyticsDot = styled.div`
    background: var(--twikvibe-grey-color);
    padding: 2px;
    border-radius: 100%;
`;
const FlexedDiv = styled.div`
    display: flex;
    align-items: center;
    gap: 20px;
`;
const UserLinks = styled.div`
    font-size: 15px;
`;

const SubscribeButton = styled.div`
    // color: var(--twikvibe-white-color);
    // background: var(--twikVibe-brand-color);
    color: var(--twikVibe-dark-text-color);
    background: var(--twikVibe-light-theme-bg-color);
    padding: 10px;
    flex: 1;
    border-radius: 10px;
    text-align: center;
    cursor: pointer;
    font-size: 15px;
`;
const TipButton = styled.div`
    // background: var(--twikVibe-dark-grey-bg);
    color: var(--twikVibe-light-text-color);
    border: solid .2px var(--twikvibe-grey-color);
    padding: 9.5px;
    border-radius: 10px;
    flex: 1;
    cursor: pointer;
    text-align: center;
    font-size: 15px;
`;
const WithdrawButton = styled.div`
    color: var(--twikVibe-dark-text-color);
    background: var(--twikVibe-light-theme-bg-color);
    padding: 10px;
    flex: 1;
    border-radius: 10px;
    text-align: center;
    cursor: pointer;
    font-size: 15px;
`;
const TopUpButton = styled.div`
    // background: var(--twikVibe-dark-grey-bg);
    color: var(--twikVibe-light-text-color);
    border: solid .2px var(--twikvibe-grey-color);
    padding: 9.5px;
    border-radius: 10px;
    flex: 1;
    cursor: pointer;
    text-align: center;
    font-size: 15px;
`;



// loadding
const LoadingContainer = styled.div``;

// isBlocked container
const IsBlockedContainer = styled.div``;


// isSuspended container
const IsSuspendedContainer = styled.div``;



const ProfilePage = () => {
    const [user, setUser] = useState({});
    const [isMyProfile, setIsMyProfile] = useState(false)
    const [loading, setLoading] = useState(true)
    const [isSubscribed, setIsSubscribed] = useState(false)
    const navigate = useNavigate();
    const { userName } = useParams();
    const accessToken = localStorage.getItem('accessToken')
    const userId = localStorage.getItem('userId')

    const [subscribeScale, setSubscribeScale] = useState(1);
    const [tipScale, setTipScale] = useState(1);
    const [withdrawScale, setWithdrawScale] = useState(1);
    const [topUpScale, setTopUpScale] = useState(1);

    const handlesubscribeScaleClick = () => {
        // Increase the scale on click
        setSubscribeScale(prevScale => prevScale - 0.03);
        toggleSubscribeToUser();
        
        // Reset scale after a short delay
        setTimeout(() => {
            setSubscribeScale(1);
        }, 200);
    };
    const handletipScaleClick = () => {
        // Increase the scale on click
        setTipScale(prevScale => prevScale - 0.03);
        
        // Reset scale after a short delay
        setTimeout(() => {
        setTipScale(1);
        }, 200);
    };
    const handlewithdrawScaleScaleClick = () => {
        // Increase the scale on click
        setWithdrawScale(prevScale => prevScale - 0.03);
        
        // Reset scale after a short delay
        setTimeout(() => {
        setWithdrawScale(1);
        }, 200);
    };
    const handletopUpScaleClick = () => {
        // Increase the scale on click
        setTopUpScale(prevScale => prevScale - 0.03);
        
        // Reset scale after a short delay
        setTimeout(() => {
        setTopUpScale(1);
        }, 200);
    };
    

    // this will be sent to backend witouth the @
    const cleanUsername = userName.replace('@', '');

    // check if there is no @sign before username and put it there
    useEffect(()=>{
        if(!userName.includes('@')){
            navigate(`/profile/@${userName}`);
        }
    },[navigate, userName])

    const getUserProfile = useCallback(async()=>{

        try {
            const response = await axios.get(`${API_ROUTE}getUserByUsername?userWhoseAccountWeWantToGetUserName=${cleanUsername}`,{
                headers: {Authorization: accessToken}
            })

            console.log(response.data)

            // check if the profile is mine
            if(response.data.returnWithoutPassword._id===userId){
                setIsMyProfile(true)
            }else{
                setIsMyProfile(false)
            }

            // check if user is subscribed
            if(response.data.returnWithoutPassword.subscribers.includes(userId)){
                setIsSubscribed(true);
            }else{
                setIsSubscribed(false);
            }

            setUser(response.data)
            setLoading(false);
        } catch (error) {
            // check if accesstoken has expired and refresh
            if(error.status === 403){
                const { accessToken } = await refreshAccessToken();

                if(accessToken){
                    const response = await axios.get(`${API_ROUTE}getUserByUsername?userWhoseAccountWeWantToGetUserName=${cleanUsername}`,{
                        headers: {Authorization: accessToken}
                    })

                    // check if the profile is mine
                    if(response.data.returnWithoutPassword._id===userId){
                        setIsMyProfile(true)
                    }else{
                        setIsMyProfile(false)
                    }

                    // check if user is subscribed
                    if(response.data.returnWithoutPassword.subscribers.includes(userId)){
                        setIsSubscribed(true);
                    }else{
                        setIsSubscribed(false);
                    }
    
                    setUser(response.data)
                    setLoading(false)
                }
            }else if(error.status === 404){
                // navigate to not found if no user exists with this username
                console.log(error)
            }else{
                console.log(error)
            }
        }
    },[accessToken, cleanUsername, userId])

    useEffect(()=>{
        getUserProfile();
    },[getUserProfile])

    const toggleSubscribeToUser = async()=>{

        try {

            const response = await axios.post(`${API_ROUTE}toggleSubscribeToUser?userIamSubscribingToId=${user.returnWithoutPassword._id}`,
                {},
                {
                    headers: {Authorization: accessToken}
                });

            // set the subscribe button to the opposite of what it was initially
            setIsSubscribed(prev => !prev);

        } catch (error) {
            if(error.status === 403){
                const { accessToken } = await refreshAccessToken();
                

                if(accessToken){
                    const response = await axios.post(`${API_ROUTE}toggleSubscribeToUser?userIamSubscribingToId=${user.returnWithoutPassword._id}`,
                        {},
                        {
                            headers: {Authorization: accessToken}
                        });

                    // set the subscribe button to the opposite of what it was initially
                    setIsSubscribed(prev => !prev);
                }
            }else{
                console.log(error)
            }
        }
    }

    
    
    return (

        <Container>
            {loading?
            <LoadingContainer>
                loading...
            </LoadingContainer>
            :user.isBlocked?
            <IsBlockedContainer>
                you are blocked from viewing {userName}'s profile'
            </IsBlockedContainer>
            :user.returnWithoutPassword.isUserSuspended?
            <IsSuspendedContainer>
                this user is suspended
            </IsSuspendedContainer>
            :<ProfileContainer>
                <ProfileImageSection>
                    <ProfileImageContainer>
                        <ProfileImage src={user.returnWithoutPassword.profilePicture} alt="profile"/>
                    </ProfileImageContainer>

                    <ProfileTopIconsContainer>
                        {!isMyProfile&&<IconButton icon={<IoPaperPlane />}/>}
                        {isMyProfile&&<WalletBalance><HiMiniWallet /> ${user.returnWithoutPassword.walletBalance.toFixed(2)}</WalletBalance>}
                        <IconButton icon={<BsThreeDotsVertical />}/>
                    </ProfileTopIconsContainer>
                </ProfileImageSection>

                <UserFullName>{user.returnWithoutPassword.fullName}</UserFullName>
                <Username>@{user.returnWithoutPassword.userName}</Username>
                {user.returnWithoutPassword.about&&<Bio>{user.returnWithoutPassword.about}</Bio>}

                {/* analytics sections followers,  */}
                <AnalyticsSection>
                    <AnalyticsItem>
                        <AnalyticsNumber>{user.subscribersLength}</AnalyticsNumber>
                        <AnalyticsText>subscribers</AnalyticsText>
                    </AnalyticsItem>

                    <AnalyticsDot/>

                    <AnalyticsItem>
                        <AnalyticsNumber>{user.subscribedToLength}</AnalyticsNumber>
                        <AnalyticsText>following</AnalyticsText>
                    </AnalyticsItem>

                    <AnalyticsDot/>

                </AnalyticsSection>
                
                {/* social and website links */}
                <UserLinks>

                </UserLinks>


                {/* show subscribe button if its not my profile */}
                {isMyProfile&&
                <FlexedDiv>
                    <SubscribeButton style={{transform: `scale(${subscribeScale})`}} onClick={()=>{handlesubscribeScaleClick();}}>{isSubscribed?'Unsubscribe':'Subscribe'}</SubscribeButton>
                    <TipButton style={{transform: `scale(${tipScale})`}} onClick={()=>{handletipScaleClick()}}>Tip @{user.returnWithoutPassword.userName}</TipButton>
                </FlexedDiv>}

                {/* show topup button if its my wallet */}
                {isMyProfile&&
                <FlexedDiv>
                    <WithdrawButton style={{transform: `scale(${withdrawScale})`}} onClick={()=>{handlewithdrawScaleScaleClick()}}>Withdraw</WithdrawButton>
                    <TopUpButton style={{transform: `scale(${topUpScale})`}} onClick={()=>{handletopUpScaleClick()}}>Top Up Wallet</TopUpButton>
                </FlexedDiv>}
            </ProfileContainer>}
        </Container>
    )
}

export default ProfilePage