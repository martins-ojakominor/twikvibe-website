import styled from "styled-components";
import { AiOutlineDollar } from "react-icons/ai";
import { AiOutlineHeart } from "react-icons/ai";
import { TbMessage2 } from "react-icons/tb";
import { Link } from "react-router-dom";

const PostParentContainer = styled.div`
display:flex;
flex-direction:column;
// padding:10px;
flex:1;
gap: 30px;
// margin-top:-14px;
`;

const PostContainer = styled.div `
padding: 10px;
// padding-left:20px;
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

const PostContentImgCon = styled.div`
background:whitesmoke;
width:auto;
height:150px;
border-radius:5px;
overflow: hidden;
cursor: pointer;
`;

const PostContentImg = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

const PostImgGridContainer = styled.div`
display:grid;
gap:5px;
grid-template-columns:repeat(2,2fr);
grid-template-rows:repeat(2,150px);
${(props)=>{
    const ImageCount=props.children.length;
    if(ImageCount===1){
        return `
        :nth-child(1){
        height:305px;
        width:470px;
        }
        `
    }
    else{
        if(ImageCount===2){
            return `
            :nth-child(1){
            height:305px;
            }
            :nth-child(2){
            height:305px
            }
            `
        }
        else{
            if(ImageCount===3){
                    return `
                    :nth-child(2){
                    height:305px;
                    }
                    `
                    }
                             }
            }
        }}
`;

const PostReactionContainer = styled.div`
font-size:27px;
display:flex;
gap:1em;
// cursor:pointer;
padding:5px;
`;


const Posts = ({posts}) => {
    return (
        <PostParentContainer>
            {posts.map((data, index)=>(
                <PostContainer key={index}>

                    {/* Post profile container beginning */}
                    <PostProfileContainer>

                    <PostProfileParentContainer>

                        {/* Post profile pics beginning */}
                        <PostProfilePics></PostProfilePics>
                    
                        {/* Post UserName Section Beginning */}
                        <PostProfileUserNameContainer>
                        <PostProfileUserName>{data.userName}</PostProfileUserName>
                        <PostTimeStamp>{data.timestamp}</PostTimeStamp>
                        </PostProfileUserNameContainer>
                    
                        </PostProfileParentContainer>

                        {/* Post profile subscription Begining */}
                        <PostProfileSubcribeBtn>Subscribe</PostProfileSubcribeBtn>

                    </PostProfileContainer>
                    {/* Profile Profile Container ending  */}

                    {/* Post Content Begining */}
                    <PostContentContainer>
                        <Link to='/post/id'>
                            <PostContent>{data.content}</PostContent>
                        </Link>

                        {/* check if this post has images */}
                        {data.images&&
                        <PostImgGridContainer>
                            {/* map throught the available images in this post */}
                            {data.images.map((image, index)=>(
                                <PostContentImgCon key={index}>
                                    <PostContentImg src={image} />
                                </PostContentImgCon>
                            ))}
                        </PostImgGridContainer>}

                    </PostContentContainer>

                    {/* Post Reaction Begining */}
                    <PostReactionContainer>
                        <AiOutlineHeart size={25} style={{cursor: 'pointer'}}/>
                        <TbMessage2 size={25} style={{cursor: 'pointer'}}/>
                        <AiOutlineDollar size={25} style={{cursor: 'pointer'}}/>
                    </PostReactionContainer>

                </PostContainer>
            ))}
        </PostParentContainer>
    )
}

export default Posts