import styled from "styled-components";
import { SlOptionsVertical } from "react-icons/sl";
import { AiOutlineDollar } from "react-icons/ai";
import { AiOutlineHeart } from "react-icons/ai";
import { TbMessage2 } from "react-icons/tb";

const Container =styled.div`
display:flex;
flex-direction:column;
gap:1.5em;
color:var(--twikVibe-light-theme-color);
`;

const CommentParentContainer = styled.div`
display:flex;
flex-direction:column;
gap:10px;
`;

const CommentProfileBioContainer = styled.div`
display:flex;
gap:0.3em;
flex-direction:column;
`;

const CommentProfilePics=styled.div`
background:grey;
border-radius:100px;
width:40px;
height:40px;
`;

const CommentProfileContainer = styled.div`
display:flex;
gap:0.5em;
align-items:center;
flex:1;
`;

const CommentReactionContainer =styled.div`
display:flex;
gap:20px;
`; 

const CommentContentContainer = styled.div`
color:var(--twikVibe-light-theme-color);
font-size:14px;
padding:5px;
`;

const CommentUserName = styled.h5`
color:var(--twikVibe-light-theme-color);
font-size:15px;
`;

const CommentTimestamp = styled.div`
font-size:12px;
color:var(--twikVibe-light-theme-color);
`;

const CommentParentProfileContainer =styled.div`
display:flex;
gap:1em;
flex:1;
justify-content:space-between;
align-items:center;
`;

const Comment = ({commentsData}) => {

    return (
        <Container>
            {
                commentsData[0].comments.map((data,index)=>(
                    <CommentParentContainer key={index}>

                {/* comment profile container  */}
                <CommentParentProfileContainer>
                <CommentProfileContainer>
                    <CommentProfilePics></CommentProfilePics>
                    <CommentProfileBioContainer>
                        <CommentUserName>{data.userName}</CommentUserName>
                        <CommentTimestamp>{data.timestamp}</CommentTimestamp>
                    </CommentProfileBioContainer>
                </CommentProfileContainer> 
                <SlOptionsVertical/>
                </CommentParentProfileContainer>
                 

                {/* comment content container  */}
                <CommentContentContainer>{data.content}</CommentContentContainer> 

                {/* comment reaction container  */}
                 <CommentReactionContainer>
                    <AiOutlineHeart size={20} style={{cursor:"pointer"}}/>
                    <AiOutlineDollar size={20} style={{cursor:"pointer"}}/>
                </CommentReactionContainer> 
                
            </CommentParentContainer>

                ))
            }
        </Container>
    )
}

export default Comment