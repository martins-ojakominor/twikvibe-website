import { useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components"

const Container = styled.div``;
const ProfileImageSection = styled.div``;
const ProfileImageContainer = styled.div``;
const ProfileImage = styled.img``;
const ProfileTopIconsContainer = styled.div``;
const IconContainer = styled.div``;
const UserFullName = styled.div``;
const Username = styled.div``;
const Bio = styled.div``;
const AnalyticsSection = styled.div``;
const AnalyticsItem = styled.div``;
const AnalyticsNumber = styled.div``;
const AnalyticsDot = styled.div``;
const UserLinks = styled.div``;
const TipButton = styled.div``;
const SubscribeButton = styled.div``;



const ProfilePage = () => {

    const navigate = useNavigate();
    const { userName } = useParams();

    // this will be sent to backend witouth the @
    const cleanUsername = userName.replace('@', '');

    // check if there is no @sign before username and put it there
    useEffect(()=>{
        if(!userName.includes('@')){
            navigate(`/profile/@${userName}`);
        }
    },[])

    const getUserProfile = useCallback(async()=>{

        try {
            
        } catch (error) {
            
        }
    },[])

    
    return (

        <Container>
            
            {cleanUsername}
        </Container>
    )
}

export default ProfilePage