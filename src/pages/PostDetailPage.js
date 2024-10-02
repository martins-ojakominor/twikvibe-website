import styled from "styled-components";
import Posts from "../components/Posts";
import { IoArrowBackOutline } from "react-icons/io5"
import { SlOptionsVertical } from "react-icons/sl";
import Comment from "../components/Comment"
import {Link} from "react-router-dom"

import { BsFillSendFill } from "react-icons/bs";

const Container = styled.div`
    background: var(--twikVibe--darker-transparent-black-color);
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 11;
    
`;

const PostDetailContainer = styled.div`
display:flex;
width:500px;
padding:25px;
flex-direction:column;
gap:1.5em;
`;

const PostCommentParentContainer = styled.div`
padding:15px;
display:flex;
flex:1;
gap:1.5em;
flex-direction:column;
`;

const PostDetailHeaderParentContainer =styled.div`
position:sticky;
top:0px;
padding:10px;
background:var(--twikVibe-dark-theme-bg-color);
backdrop-filter:blur(70px);
flex:1;

`;

const PostDetailsHeaderContainer = styled.div`
display:flex;
font-size:20px;
justify-content:space-between;
align-items:center;
`;

const PostDetailHeaderTxt=styled.h4`
font-size:14px;
`;

const CommentParentTxt=styled.h4`
font-size:15px;
`;

const CommentContainer=styled.div``;

// comment input section 
const CommentInputParentContainer =styled.div`
position:sticky;
bottom:0px;
padding:20px;
background:var(--twikVibe-dark-theme-bg-color);
border-style:solid;
border-color:var(--twikVibe-dark-grey-bg);
border-width:1px;
border-radius:5px;
`;

const CommentInputBox =styled.input`
height:60px;
width:400px;
border-radius:5px;
border:solid, transparent;
text-align:center;
font-size:14px;
color:ivory;
background:var(--twikVibe-dark-theme-color);
`;

const CommentInputContainer = styled.div`
display:flex;
gap:50px;
align-items:center;
`;

const PostDetailPage = () => {
  // the checking of id will be done from the backend before sednign to the frontend
  // martins abeg no still vex 
  const dummyData=[{
    userName:"DebbyTheGirl",
    content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
    timestamp: new Date().toISOString().slice(0,10),
    images: [
        'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
        'https://i.pinimg.com/564x/7e/c9/03/7ec903b3a86c80bc740ebfe18f181a5f.jpg',
        'https://i.pinimg.com/564x/2e/9d/07/2e9d07a6b225b7fe5422186ff63cc92c.jpg'
    ],
    comments:[
    {
    userName:"HandsomeDude",
    profilePics:'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
    content:"Your Pics Look Nice, Can We Meet",
    timestamp:new Date().toString().slice(0,10)
    },
    {
    userName:"UglyDude_since_2009",
    profilePics:'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
    content:"I have an Ugly Face , but i wish to meet you",
    timestamp:new Date().toString().slice(0,10)
    }
    ]}]

    return (
      <Container>
      
      {/*  post detail   */}
    <PostDetailContainer>

    {/* post comment header section  */}
    <PostDetailHeaderParentContainer>
      <PostDetailsHeaderContainer>
        <Link to="/">
        <IoArrowBackOutline style={{cursor:"pointer"}} />
        </Link>
        <PostDetailHeaderTxt>Comments</PostDetailHeaderTxt>
        <SlOptionsVertical style={{cursor:"pointer"}} />
      </PostDetailsHeaderContainer>
    </PostDetailHeaderParentContainer>

    {/* render post component and pass data to component  */}
    <Posts posts={dummyData}/>

    {/*comment parent header section or container   */}
    <PostCommentParentContainer>
      <CommentParentTxt>Comments ({dummyData[0].comments.length})</CommentParentTxt>
      
      {/* comment Component  */}
      <Comment commentsData={dummyData}/>
      
    </PostCommentParentContainer>

        {/* comment section container  */}
        <CommentInputParentContainer>
          <CommentInputContainer>
          <CommentInputBox placeholder="What do you have to say ?" />
          <BsFillSendFill size={25} style={{cursor:"pointer"}}/>
          </CommentInputContainer>
        </CommentInputParentContainer>

    </PostDetailContainer>



      </Container>
    )
}

export default PostDetailPage