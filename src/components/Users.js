import { useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";


function shortenText(text, maxLength) {
    if (text.length > maxLength) {
        return text.substring(0, maxLength) + '...';
    }
    return text;
}




const Container = styled.div``;
const UserItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
`;
const UserImageAndTextCon = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;
const UserImageCon = styled.div`
    width: 40px;
    height: 40px;
    border-radius:100%;
    background: var(--twikvibe-grey-color);
    border: solid 2px var(--twikVibe-light-theme-bg-color)
`;
const UserImage = styled.img`
    border-radius:100%;
    width:100%;
    height:100%;
    object-fit: cover;
`;
const UserVerificationBadgeCon = styled.div`
    width: 15px;
    height: 15px;
    border-radius: 50px;
`;
const UserVerificationBadge = styled.img`
    width:100%;
    height:100%;
    object-fit: cover;
`;
const UserTextCon = styled.div`
    display:flex;
    flex-direction:column;
    gap:4px;
`;
const UserName = styled.div`
    color: var(--twikVibe-light-text-color);
    font-size: 15px;
    font-weight: 600;
    display:flex;
    gap:5px;
    align-items; center;
`;
const UserFullname = styled.div``;
const UserAbout = styled.div`
    color:var(--twikvibe-grey-color);
    font-size: 14px;
`;

const FollowButton = styled.div`
    color: var(--twikVibe-dark-text-color);
    padding: 10px 20px;
    border-radius: 10px;
    background-color: var(--twikVibe-light-theme-bg-color);
    cursor: pointer;
    font-size: 14px;
`;


const Users = ({users}) => {
    const [buttonScale, setButtonScale] = useState(1);
    const [clickedIndex, setClickedIndex] = useState(null);

    const handleScaleClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        // Increase the scale on click
        setButtonScale(prevScale => prevScale - 0.04);
        
        // Reset scale after a short delay
        setTimeout(() => {
            setButtonScale(1);
        }, 200);
    };

    return (
        <Container>
            {users.map((user, index)=>(
                <Link key={index} className="transparent_click" to={``}>
                    <UserItem>
                        <UserImageAndTextCon>
                            <UserImageCon>
                                <UserImage src={user.profilePicture} alt={`profile ${index}`} />
                            </UserImageCon>

                            <UserTextCon>
                                <UserName>{shortenText(user.userName, 40)}</UserName>
                                <UserAbout>{shortenText(user.about, 30)}</UserAbout>
                            </UserTextCon>
                            
                        </UserImageAndTextCon>

                        <FollowButton onClick={handleScaleClick} style={{transform: `scale(${buttonScale})`}}>Subscribe</FollowButton>
                    </UserItem>
                </Link>
            ))}
        </Container>
    )
}

export default Users