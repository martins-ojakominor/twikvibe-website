import styled from "styled-components";
import { AiOutlineDollar } from "react-icons/ai";
import { AiOutlineHeart } from "react-icons/ai";
import { TbMessage2 } from "react-icons/tb";

const PostParentContainer = styled.div`
display:flex;
flex-direction:column;
padding:10px;
flex:1;
margin-top:-14px;
`;

const PostContainer = styled.div `
padding: 20px;
padding-left:20px;
display:flex;
flex-direction:column;
gap:10px;
`;

const PostProfilePics= styled.div`
background:grey;
border-radius:100px;
width:40px;
height:40px;
`;

const PostProfileContainer = styled.div`
display:flex;
align-items:center;
gap:1em;
justify-content:space-between;
`;

const PostProfileUserNameContainer = styled.div`
display:flex;
flex-direction:column;
gap:5px;
`;

const PostProfileUserName = styled.h4`
color:var(--twikVibe-light-theme-color);
`;

const PostTimeStamp = styled.div`
font-size:13px;
color:var(--twikVibe-light-theme-color);
`;

const PostProfileSubcribeBtn=styled.button`
background:var( --twikVibe-brand-color);
border-style:solid;
border-color:transparent;
color:ivory;
font-size:12px;
font-weight:bold;
padding:8px;
border-radius:5px;
cursor:pointer;
`;

const PostProfileParentContainer=styled.div`
display:flex;
gap:10px;
align-items:center;
`;

const PostContentContainer = styled.div`
display:flex;
flex-direction:column;
padding:5px;
color:var(--twikVibe-light-theme-color);
gap:1em;
`;

const PostContent= styled.div`
line-height:1.5em;
`;

const PostContentImg = styled.div`
background:whitesmoke;
width:auto;
height:150px;
border-radius:5px;
`;

const PostImgGridContainer = styled.div`
display:grid;
grid-template-columns:repeat(2,2fr);
gap:5px;
`;

const PostReactionContainer = styled.div`
font-size:27px;
display:flex;
gap:1em;
cursor:pointer;
padding:5px;
`;


const Posts = () => {

    const dummyDataposts = 
        {
            userName:"DebbyTheGirl",
            content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
            timestamp: new Date().toISOString().slice(0,10)
        }
    
    return (
    <>
    <PostParentContainer>
        <PostContainer>

            {/* Post profile container beginning */}
            <PostProfileContainer>

            <PostProfileParentContainer>

                {/* Post profile pics beginning */}
                <PostProfilePics></PostProfilePics>
            
                {/* Post UserName Section Beginning */}
                <PostProfileUserNameContainer>
                <PostProfileUserName>{dummyDataposts.userName}</PostProfileUserName>
                <PostTimeStamp>{dummyDataposts.timestamp}</PostTimeStamp>
                </PostProfileUserNameContainer>
            
                </PostProfileParentContainer>

                {/* Post profile subscription Begining */}
                <PostProfileSubcribeBtn>Subscribe</PostProfileSubcribeBtn>

            </PostProfileContainer>
            {/* Profile Profile Container ending  */}

            {/* Post Content Begining */}
            <PostContentContainer>
                <PostContent>{dummyDataposts.content}</PostContent>

            <PostImgGridContainer>
             <PostContentImg></PostContentImg>
             <PostContentImg></PostContentImg>
             <PostContentImg></PostContentImg>
             <PostContentImg></PostContentImg>
            </PostImgGridContainer>

            </PostContentContainer>

            {/* Post Reaction Begining */}
            <PostReactionContainer>
                <AiOutlineHeart/>
                <TbMessage2/>
                <AiOutlineDollar/>
            </PostReactionContainer>

        </PostContainer>
        </PostParentContainer>
        </>
    )
}

export default Posts