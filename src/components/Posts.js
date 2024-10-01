// import styled from "styled-components";
// import { AiOutlineDollar } from "react-icons/ai";
// import { AiOutlineHeart } from "react-icons/ai";
// import { TbMessage2 } from "react-icons/tb";
// import { Link } from "react-router-dom";


// // Function to detect and convert URLs and @tags into clickable links
// function detectAndConvertLinks(text) {
//     // Regex to match URLs
//     const urlRegex = /((https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9.-]+\.[a-zA-Z]{2,}))/g;
    
//     // Regex to match @tags
//     const tagRegex = /(@[a-zA-Z0-9_]+)/g;
  
//     // Merge both regexes into a combined regex
//     const combinedRegex = new RegExp(`${urlRegex.source}|${tagRegex.source}`, 'g');
  
//     const parts = [];
//     let lastIndex = 0;
  
//     // Replace matches (either URLs or @tags) with clickable links
//     text.replace(combinedRegex, (match, ...args) => {
//         const index = args[args.length - 2];
//         if (index > lastIndex) {
//             // Push the text between the last match and the current match
//             parts.push(text.slice(lastIndex, index));
//         }
    
//         if (match.startsWith('@')) {
//             // Handle @tags: Create custom link for your website
//             const profileUrl = `http://localhost:3000/@${match.slice(1)}`; // Your custom URL
//             parts.push(
//                 <Link key={index} to={profileUrl}>
//                     {match}
//                 </Link>
//             );
//         } else {
//             // Handle URLs: Make them clickable links
//             let href = match;
//             if (!href.startsWith('http://') && !href.startsWith('https://')) {
//                 href = 'http://' + href;
//             }

//             parts.push(
//                 <a key={index} href={href} target="_blank" rel="noopener noreferrer">
//                     {match}
//                 </a>
//             );
//         }
  
//         lastIndex = index + match.length;
//         return match; // Keep the match as it is
//     });
  
//     // Add the remaining text after the last match
//     if (lastIndex < text.length) {
//         parts.push(text.slice(lastIndex));
//     }
  
//     return parts;
// }

// const PostParentContainer = styled.div`
// display:flex;
// flex-direction:column;
// // padding:10px;
// flex:1;
// gap: 30px;
// // margin-top:-14px;
// `;

// const PostContainer = styled.div `
// padding: 10px;
// // padding-left:20px;
// display:flex;
// flex-direction:column;
// gap:10px;
// `;

// const PostProfilePics= styled.div`
// background:grey;
// border-radius:100px;
// width:40px;
// height:40px;
// `;

// const PostProfileContainer = styled.div`
// display:flex;
// align-items:center;
// gap:1em;
// justify-content:space-between;
// `;

// const PostProfileUserNameContainer = styled.div`
// display:flex;
// flex-direction:column;
// gap:5px;
// `;

// const PostProfileUserName = styled.h4`
// color:var(--twikVibe-light-theme-color);
// `;

// const PostTimeStamp = styled.div`
// font-size:13px;
// color:var(--twikVibe-light-theme-color);
// `;

// const PostProfileSubcribeBtn=styled.button`
// background:var( --twikVibe-brand-color);
// border-style:solid;
// border-color:transparent;
// color:ivory;
// font-size:12px;
// font-weight:bold;
// padding:8px;
// border-radius:5px;
// cursor:pointer;
// `;

// const PostProfileParentContainer=styled.div`
// display:flex;
// gap:10px;
// align-items:center;
// `;

// const PostContentContainer = styled.div`
// display:flex;
// flex-direction:column;
// padding:5px;
// color:var(--twikVibe-light-theme-color);
// gap:1em;
// `;

// const PostContent= styled.div`
// line-height:1.5em;
// `;

// const PostContentImgCon = styled.div`
// background:whitesmoke;
// width:auto;
// height:150px;
// border-radius:5px;
// overflow: hidden;
// cursor: pointer;
// `;

// const PostContentImg = styled.img`
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
// `;

// const PostImgGridContainer = styled.div`
// display:grid;
// gap:5px;
// grid-template-columns:repeat(2,2fr);
// grid-template-rows:repeat(2,150px);
// ${(props)=>{
//     const ImageCount=props.children.length;
//     if(ImageCount===1){
//         return `
//         :nth-child(1){
//         height:305px;
//         width:470px;
//         }
//         `
//     }
//     else{
//         if(ImageCount===2){
//             return `
//             :nth-child(1){
//             height:305px;
//             }
//             :nth-child(2){
//             height:305px
//             }
//             `
//         }
//         else{
//             if(ImageCount===3){
//                     return `
//                     :nth-child(2){
//                     height:305px;
//                     }
//                     `
//                     }
//                     else{
//                     if(ImageCount===4){

//                     }
//                     }
//                 }
//             }
//         }}
// `;

// const PostReactionContainer = styled.div`
// font-size:27px;
// display:flex;
// gap:1em;
// // cursor:pointer;
// padding:5px;
// `;


// const Posts = ({posts}) => {

//     const dummyDataposts = [
//         {
//             userName:"DebbyTheGirl",
//             content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
//             timestamp: new Date().toISOString().slice(0,10),
//             images: [
//                 'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
//             ]
//         },
//         {
//             userName:"DebbyTheGirl",
//             content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
//             timestamp: new Date().toISOString().slice(0,10),
//             images: [
//                 'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
//                 'https://i.pinimg.com/564x/7e/c9/03/7ec903b3a86c80bc740ebfe18f181a5f.jpg'
//             ]
//         },
//         {
//             userName:"DebbyTheGirl",
//             content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
//             timestamp: new Date().toISOString().slice(0,10),
//             images: [
//                 'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
//                 'https://i.pinimg.com/564x/7e/c9/03/7ec903b3a86c80bc740ebfe18f181a5f.jpg',
//                 'https://i.pinimg.com/564x/2e/9d/07/2e9d07a6b225b7fe5422186ff63cc92c.jpg'
//             ]
//         },
//         {
//             userName:"DebbyTheGirl",
//             content:"Just checking out my ass,loremn ipt sun rgtkjh some daa krhhr you mmight like lorem ipsum ipt tohem doreh  it lol",
//             timestamp: new Date().toISOString().slice(0,10),
//             images: [
//                 'https://i.pinimg.com/564x/a4/be/48/a4be48abc1c1c1fb2601e1b0580a3ec9.jpg',
//                 'https://i.pinimg.com/564x/7e/c9/03/7ec903b3a86c80bc740ebfe18f181a5f.jpg',
//                 'https://i.pinimg.com/564x/2e/9d/07/2e9d07a6b225b7fe5422186ff63cc92c.jpg',
//                  'https://i.pinimg.com/564x/2e/9d/07/2e9d07a6b225b7fe5422186ff63cc92c.jpg'
//             ]
//         },
        
//     ]
//     return (
//         <PostParentContainer>
//             {dummyDataposts.map((post, index)=>(
//                 <PostContainer key={index}>

//                     {/* Post profile container beginning */}
//                     <PostProfileContainer>

//                     <PostProfileParentContainer>

//                         {/* Post profile pics beginning */}
//                         <PostProfilePics></PostProfilePics>
                    
//                         {/* Post UserName Section Beginning */}
//                         <PostProfileUserNameContainer>
//                         <PostProfileUserName>{post.userName}</PostProfileUserName>
//                         <PostTimeStamp>{post.timestamp}</PostTimeStamp>
//                         </PostProfileUserNameContainer>
                    
//                         </PostProfileParentContainer>

//                         {/* Post profile subscription Begining */}
//                         <PostProfileSubcribeBtn>Subscribe</PostProfileSubcribeBtn>

//                     </PostProfileContainer>
//                     {/* Profile Profile Container ending  */}

//                     {/* Post Content Begining */}
//                     <PostContentContainer>
//                         <PostContent>{detectAndConvertLinks(post.content)}</PostContent>

//                         {/* check if this post has images */}
//                         {post.images&&
//                         <PostImgGridContainer>
//                             {/* map throught the available images in this post */}
//                             {post.images.map((image, index)=>(
//                                 <PostContentImgCon key={index}>
//                                     <PostContentImg src={image} />
//                                 </PostContentImgCon>
//                             ))}
//                         </PostImgGridContainer>}

//                     </PostContentContainer>

//                     {/* Post Reaction Begining */}
//                     <PostReactionContainer>
//                         <AiOutlineHeart size={25} style={{cursor: 'pointer'}}/>
//                         <TbMessage2 size={25} style={{cursor: 'pointer'}}/>
//                         <AiOutlineDollar size={25} style={{cursor: 'pointer'}}/>
//                     </PostReactionContainer>

//                 </PostContainer>
//             ))}
//         </PostParentContainer>
//     )
// }

// export default Posts



import styled from "styled-components";
import { AiOutlineDollar } from "react-icons/ai";
import { AiOutlineHeart } from "react-icons/ai";
import { TbMessage2 } from "react-icons/tb";
import { Link } from "react-router-dom";
import Lottie from "react-lottie";
import { AiFillHeart } from "react-icons/ai"; // filed icon 
import {useState} from "react"

// Function to detect and convert URLs and @tags into clickable links
function detectAndConvertLinks(text) {
    // Regex to match URLs
    const urlRegex = /((https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9.-]+\.[a-zA-Z]{2,}))/g;
    
    // Regex to match @tags
    const tagRegex = /(@[a-zA-Z0-9_]+)/g;
  
    // Merge both regexes into a combined regex
    const combinedRegex = new RegExp(`${urlRegex.source}|${tagRegex.source}`, 'g');
  
    const parts = [];
    let lastIndex = 0;
  
    // Replace matches (either URLs or @tags) with clickable links
    text.replace(combinedRegex, (match, ...args) => {
        const index = args[args.length - 2];
        if (index > lastIndex) {
            // Push the text between the last match and the current match
            parts.push(text.slice(lastIndex, index));
        }
    
        if (match.startsWith('@')) {
            // Handle @tags: Create custom link for your website
            const profileUrl = `http://localhost:3000/@${match.slice(1)}`; // Your custom URL
            parts.push(
                <Link key={index} to={profileUrl}>
                    {match}
                </Link>
            );
        } else {
            // Handle URLs: Make them clickable links
            let href = match;
            if (!href.startsWith('http://') && !href.startsWith('https://')) {
                href = 'http://' + href;
            }

            parts.push(
                <a key={index} href={href} target="_blank" rel="noopener noreferrer">
                    {match}
                </a>
            );
        }
  
        lastIndex = index + match.length;
        return match; // Keep the match as it is
    });
  
    // Add the remaining text after the last match
    if (lastIndex < text.length) {
        parts.push(text.slice(lastIndex));
    }
  
    return parts;
}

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

    const [isFilled,setFilled] =useState({
        showFilled:"none",
        showOutlined:"block"
    })
    const [isPlaying,setAnimationPlay] = useState(false)

    const fillIcon =()=>{
        setFilled({
            toggleFilled:"block",
            toggleOutlined:"none"
        })
        // handle animation after react button is clicked 
        if(isPlaying){
            setAnimationPlay(true);
            setTimeout(()=>{
                setAnimationPlay(false)
            },1000)
        }
    }

    const unFilIcon=()=>{
        setFilled({
            toggleFilled:"none",
            toggleOutlined:"block"
        });
    }

    // define lottie options params 
    const defaultOptions={
        loop:false,
        autoplay:true,
        animationData:require("./animation.json")
    }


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
                        {/* <PostContent>{detectAndConvertLinks(data.content)}</PostContent> */}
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
                    <Lottie options={defaultOptions} width={40} height={40} />
                    <PostReactionContainer>
                        <AiFillHeart size={25} style={{cursor:'pointer',display:isFilled.toggleFilled,fill:'var(--twikVibe-brand-color)'}} onClick={unFilIcon} /> 
                        <AiOutlineHeart size={25}  style={{cursor: 'pointer', display:isFilled.toggleOutlined}} onClick={fillIcon} />
                        <TbMessage2 size={25} style={{cursor: 'pointer'}}/>
                        <AiOutlineDollar size={25}  style={{cursor: 'pointer'}}/>
                    </PostReactionContainer>

                </PostContainer>
            ))}
        </PostParentContainer>
    )
}

export default Posts