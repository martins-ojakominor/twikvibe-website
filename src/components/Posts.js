// import styled from "styled-components";
// import { AiOutlineDollar } from "react-icons/ai";
// import { AiOutlineHeart } from "react-icons/ai";
// import { TbMessage2 } from "react-icons/tb";
// import { Link } from "react-router-dom";
// import { AiFillHeart } from "react-icons/ai"; // filed icon 
// import {useCallback, useState} from "react"
// import axios from "axios";
// import { API_ROUTE } from "../utils/Api";
// import { refreshAccessToken } from "../utils/RefreshAccessToken";
// import { BsThreeDotsVertical } from "react-icons/bs";
// import PostDetailPage from "../pages/PostDetailPage";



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
//                 <Link style={{color:'var(--twikVibe-brand-color)'}} className="transparent_click" key={index} to={profileUrl}>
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

// const formatTime = (date) => {
//     const parsedDate = new Date(date);
    
//     // Check if the parsedDate is valid
//     if (isNaN(parsedDate)) {
//       return "Invalid date";
//     }
  
//     const now = new Date();
//     const secondsAgo = Math.floor((now - parsedDate) / 1000);
//     const minutesAgo = Math.floor(secondsAgo / 60);
//     const hoursAgo = Math.floor(minutesAgo / 60);
//     const daysAgo = Math.floor(hoursAgo / 24);
  
//     if (secondsAgo < 60) return `${secondsAgo}s ago`;
//     if (minutesAgo < 60) return `${minutesAgo}m ago`;
//     if (hoursAgo < 24) return `${hoursAgo}h ago`;
//     if (daysAgo <= 7) return `${daysAgo}d ago`;
  
//     // For more than 7 days, return formatted date MM/DD/YY
//     return new Intl.DateTimeFormat("en-US").format(parsedDate);
// };

// const formatLikes = (num) => {
//     if (num < 1000) return num.toString(); // 100 -> 100
//     if (num >= 1000 && num < 10000) return (num / 1000).toFixed(1) + "k"; // 1.1k
//     if (num >= 10000 && num < 100000) return (num / 1000).toFixed(2) + "k"; // 10.1k, 100.23k
//     if (num >= 100000 && num < 1000000) return (num / 1000).toFixed(1) + "k"; // 100.2k
//     if (num >= 1000000 && num < 10000000) return (num / 1000000).toFixed(2) + "m"; // 1.12m
//     if (num >= 10000000 && num < 100000000) return (num / 1000000).toFixed(1) + "m"; // 10.1m
//     if (num >= 100000000 && num < 1000000000) return (num / 1000000).toFixed(2) + "m"; // 100.4m
//     if (num >= 1000000000 && num < 10000000000) return (num / 1000000000).toFixed(2) + "b"; // 1.12b
//     if (num >= 10000000000 && num < 100000000000) return (num / 1000000000).toFixed(1) + "b"; // 12.5b
//     if (num >= 100000000000) return (num / 1000000000).toFixed(2) + "b"; // 100.2b
// };
  

// const PostParentContainer = styled.div`
//     display:flex;
//     flex-direction:column;
//     // padding:10px;
//     // flex:1;
//     gap: 20px;
//     // margin-top:-14px;
// `;


// const PostContainer = styled.div `
//     padding: 10px;
//     // padding-left:20px;
//     display:flex;
//     flex-direction:column;
//     gap:10px;
//     background-color: var(--twikVibe-dark-grey-bg);
//     border-radius: 10px;
// `;


// const PostProfileParentContainer=styled.div`
//     display:flex;
//     align-items:center;
//     gap: 10px;
// `;

// const PostProfilePicsCon= styled.div`
//     background:grey;
//     border-radius:100%;
//     width:40px;
//     height:40px;
// `;

// const PostProfilePics= styled.img`
//     border-radius:100%;
//     width:100%;
//     height:100%;
//     object-fit: cover;
// `;

// const PostProfileContainer = styled.div`
//     display:flex;
//     align-items:center;
//     gap:1em;
//     justify-content:space-between;
// `;

// const PostProfileUserNameContainer = styled.div`
//     display:flex;
//     flex-direction:column;
//     gap:5px;
//     position: relative;
// `;

// const PostProfileUserName = styled.h4`
//     color:var(--twikVibe-light-theme-color);
//     font-size: 15px;

//     &:hover + .profileDetailHover{
//         visibility: visible;
//         opacity: 1;
//     }
// `;

// const ProfileDetailHover = styled.div`
//     padding: 10px;
//     background: blue;
//     width: 200px;
//     height:200px;
//     position: absolute;
//     visibility: hidden;
//     opacity: 0;
//     top: 20px;
//     border-radius: 10px;


//     background: var(--twikVibe-dark-theme-bg-color);
//     box-shadow: 0px 4px 15px rgba(0,0,0,0.2);
//     z-index: 12;

//     &:hover {
//         visibility: visible;
//         opacity: 1;
//     }

//     @media screen and (max-width: 600px){
//         display: none;
//     }
// `;

// const PostTimeStamp = styled.div`
//     font-size:13px;
//     color:var(--twikVibe-light-theme-color);
// `;

// const MoreContainer = styled.div`
//     cursor: pointer;
// `;


// const PostProfileSubcribeBtn=styled.button`
//     background:var( --twikVibe-brand-color);
//     border-style:solid;
//     border-color:transparent;
//     color:ivory;
//     font-size:12px;
//     font-weight:bold;
//     padding:8px;
//     border-radius:5px;
//     cursor:pointer;
// `;


// const PostContentContainer = styled.div`
//     display:flex;
//     flex-direction:column;
//     padding:5px;
//     color:var(--twikVibe-light-theme-color);
//     gap:1em;
// `;

// const PostContent= styled.div`
//     line-height:1.5em;
// `;

// const PostContentImgCon = styled.div`
//     background:whitesmoke;
//     width:auto;
//     height:150px;
//     border-radius:5px;
//     overflow: hidden;
//     cursor: pointer;
// `;

// const PostContentImg = styled.img`
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
// `;

// // const PostImgGridContainer = styled.div`
// // display:grid;
// // gap:5px;
// // grid-template-columns:repeat(2,2fr);
// // grid-template-rows:repeat(2,150px);
// // ${(props)=>{
// //     const ImageCount=props.children.length;
// //     if(ImageCount===1){
// //         return `
// //         :nth-child(1){
// //             height:305px;
// //             width:470px;
// //         }
// //         `
// //     }
// //     else{
// //         if(ImageCount===2){
// //             return `
// //             :nth-child(1){
// //             height:305px;
// //             }
// //             :nth-child(2){
// //             height:305px
// //             }
// //             `
// //         }
// //         else{
// //             if(ImageCount===3){
// //                     return `
// //                     :nth-child(2){
// //                     height:305px;
// //                     }
// //                     `
// //                     }
// //                              }
// //             }
// //         }}
// // `;


// const PostImgGridContainer = styled.div`
//     display:grid;
//     gap:5px;
//     grid-template-columns:repeat(2,2fr);
//     grid-template-rows:repeat(2,150px);
//     ${(props)=>{
//         const ImageCount=props.children.length;
//         if(ImageCount===1){
//             return `
//             :nth-child(1){
//                 height:305px;
//                 width:470px;
//             }

//             @media screen and (max-width: 600px){
//                 width: 100%;
//             }
//             `
//         } else if(ImageCount===2){
//             return `
//             :nth-child(1){
//             height:305px;
//             }
//             :nth-child(2){
//             height:305px
//             }
//             `
//         } else if(ImageCount===3){
//             return `
//             :nth-child(2){
//             height:305px;
//             }
//             `
//         }
//     }}
        
// `;
// const PostReactionContainer = styled.div`
//     font-size:27px;
//     display:flex;
//     gap:1em;
//     // cursor:pointer;
//     padding:5px;
// `;

// const PostPopupContainer = styled.div`
//     position: absolute;
//     padding: 5px;
//     border-radius: 10px;
//     box-shadow: 0px 4px 15px rgba(0,0,0,0.1);
//     // border: solid .2px var(--twikvibe-grey-color);
//     background: var(--twikVibe-dark-grey-bg);
//     width: 180px;
//     top: 50px;
//     right: 0px;
//     z-index: 12;
// `;

// const ProfilePopupItem = styled.div`
//     padding: 15px;
//     border-radius: 10px;
//     background: var(--twikVibe-dark-grey-bg);
//     color: var(--twikVibe-light-text-color);
//     cursor: pointer;
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//     font-size: 15px;

//     &:hover{
//         background: var(--twikVibe--darker-transparent-black-color);
//     }
// `;


// const Posts = ({posts, setPosts}) => {

//     const userId = localStorage.getItem('userId')
//     const accessToken = localStorage.getItem('accessToken')
//     const [showPostDetail, setShowPostDetail] = useState(false);


//     const togglePostReaction = async({postId, index})=>{

//         // toggle the reaction
//         setPosts((prevPosts) =>
//             prevPosts.map((post, i) =>
//               i === index
//                 ? {
//                     ...post,
//                     reactionsId: post.reactionsId.includes(userId)
//                       ? post.reactionsId.filter((id) => id !== userId) // Unlike
//                       : [...post.reactionsId, userId], // Like
//                   }
//                 : post
//             )
//         );

//         try {
//             const response = await axios.post(`${API_ROUTE}togglePostReaction?postId=${postId}`,
//             {},
//             {
//                 headers: {Authorization: accessToken}
//             })

            
//         } catch (error) {
//             if(error.status === 403){
//                 const { accessToken } = await refreshAccessToken();

//                 if(accessToken){
//                     const response = await axios.post(`${API_ROUTE}togglePostReaction?postId=${postId}`,
//                         {},
//                         {
//                             headers: {Authorization: accessToken}
//                         })

//                 }
//             }else{

//                 // toggle it back if i fails
//                 setPosts((prevPosts) =>
//                     prevPosts.map((post, i) =>
//                       i === index
//                         ? {
//                             ...post,
//                             reactionsId: post.reactionsId.includes(userId)
//                               ? post.reactionsId.filter((id) => id !== userId) // Unlike
//                               : [...post.reactionsId, userId], // Like
//                           }
//                         : post
//                     )
//                 );
//                 console.log(error)
//             }
//         }
//     }

//     const toggleSubscribeToUser = async({userIamSubscribingToId, index})=>{

//         // toggle the subscribe button
//         setPosts((prevPosts) =>
//             prevPosts.map((post, i) =>
//               i === index
//                 ? {
//                     ...post,
//                     subscribers: post.subscribers.includes(userId)
//                       ? post.subscribers.filter((id) => id !== userId) // Unlike
//                       : [...post.subscribers, userId], // Like
//                   }
//                 : post
//             )
//         );


//         try {

//             const response = await axios.post(`${API_ROUTE}toggleSubscribeToUser?userIamSubscribingToId=${userIamSubscribingToId}`,
//                 {},
//                 {
//                     headers: {Authorization: accessToken}
//                 });

//             // set the subscribe button to the opposite of what it was initially

//         } catch (error) {
//             if(error.status === 403){
//                 const { accessToken } = await refreshAccessToken();
                

//                 if(accessToken){
//                     const response = await axios.post(`${API_ROUTE}toggleSubscribeToUser?userIamSubscribingToId=${userIamSubscribingToId}`,
//                         {},
//                         {
//                             headers: {Authorization: accessToken}
//                         });
                    
//                 }
//             }else{

//                 // toggle back if it fails
//                 setPosts((prevPosts) =>
//                     prevPosts.map((post, i) =>
//                       i === index
//                         ? {
//                             ...post,
//                             subscribers: post.subscribers.includes(userId)
//                               ? post.subscribers.filter((id) => id !== userId) // Unlike
//                               : [...post.subscribers, userId], // Like
//                           }
//                         : post
//                     )
//                 );
        
//                 console.log(error)
//             }
//         }
//     }

    

//     return (
//         <>
//             <PostParentContainer>
//                 {posts.map((post, index)=>(
//                     <PostContainer key={index}>

//                         {/* Post profile container beginning */}
//                         <PostProfileContainer>

//                             <PostProfileParentContainer>

//                                 {/* Post profile pics beginning */}
//                                 <Link className="transparent_click" to={`/@${post.userName}`}>
//                                     <PostProfilePicsCon>
//                                         <PostProfilePics src={post.profilePicture}/>
//                                     </PostProfilePicsCon>
//                                 </Link>
                            
//                                 {/* Post UserName Section Beginning */}
//                                 <PostProfileUserNameContainer>
//                                     <PostProfileUserName><Link style={{color:'var(--twikVibe-light-text-color)'}} className="transparent_click" to={`/@${post.userName}`}>{post.userName}</Link></PostProfileUserName>

//                                     {/* div appears when username is hovered */}
//                                     <ProfileDetailHover className="profileDetailHover">
//                                         {post.userName}

//                                         {/* Post profile subscription Begining */}
//                                         <PostProfileSubcribeBtn onClick={()=>toggleSubscribeToUser({userIamSubscribingToId: post.userId, index})}>{post.subscribers.includes(userId)?'Unsubscribe':'Subscribe'}</PostProfileSubcribeBtn>
//                                     </ProfileDetailHover>

//                                     <PostTimeStamp>{formatTime(post.timeStamp)}</PostTimeStamp>
//                                 </PostProfileUserNameContainer>
                                
                        
//                             </PostProfileParentContainer>

//                             <MoreContainer>
//                                 <BsThreeDotsVertical />
//                             </MoreContainer>

//                         </PostProfileContainer>
//                         {/* Profile Profile Container ending  */}

//                         {/* Post Content Begining */}
//                         <PostContentContainer>
//                             <PostContent>{detectAndConvertLinks(post.content)}</PostContent>
//                             {/* <Link to='/post/id'>
//                                 <PostContent>{post.content}</PostContent>
//                             </Link> */}

//                             {/* check if this post has images */}
                            
                            
//                             {post.files.length>0&&
//                             <PostImgGridContainer>
//                                 {/* map throught the available images in this post */}
//                                 {post.files.map((image, index)=>(
//                                     <PostContentImgCon key={index}>
//                                         <PostContentImg src={image.pinataUrl} />
//                                     </PostContentImgCon>
//                                 ))}
//                             </PostImgGridContainer>}
                            
                            

//                         </PostContentContainer>

//                         {/* Post Reaction Begining */}
                
//                         <PostReactionContainer>

//                             {post.reactionsId.includes(userId)
//                             ?<AiFillHeart size={25} style={{cursor:'pointer' ,fill:'var(--twikVibe-brand-color)'}} onClick={()=>togglePostReaction({postId: post._id, index})} /> 
//                             :<AiOutlineHeart size={25}  style={{cursor: 'pointer', }} onClick={()=>togglePostReaction({postId: post._id, index})} />} 
//                             {/* post likes */}
//                             <span>{formatLikes(post.reactionsId.length)}</span>
//                             <TbMessage2 onClick={()=>setShowPostDetail(!showPostDetail)} size={25} style={{cursor: 'pointer'}}/>
//                             <AiOutlineDollar size={25}  style={{cursor: 'pointer'}}/>
//                         </PostReactionContainer>

//                     </PostContainer>
//                 ))}

                
//             </PostParentContainer>

//             {showPostDetail&&<div>hey man</div>}
//         </>
        
//     )
// }

// export default Posts


import styled from "styled-components";
import { AiOutlineDollar } from "react-icons/ai";
import { AiOutlineHeart } from "react-icons/ai";
import { TbMessage2 } from "react-icons/tb";
import { Link } from "react-router-dom";
import { AiFillHeart } from "react-icons/ai"; // filed icon 
import {useCallback, useState} from "react"
import axios from "axios";
import { API_ROUTE } from "../utils/Api";
import { refreshAccessToken } from "../utils/RefreshAccessToken";
import { BsThreeDotsVertical } from "react-icons/bs";
import PostDetailPage from "../pages/PostDetailPage";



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
                <Link style={{color:'var(--twikVibe-brand-color)'}} className="transparent_click" key={index} to={profileUrl}>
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

const formatTime = (date) => {
    const parsedDate = new Date(date);
    
    // Check if the parsedDate is valid
    if (isNaN(parsedDate)) {
      return "Invalid date";
    }
  
    const now = new Date();
    const secondsAgo = Math.floor((now - parsedDate) / 1000);
    const minutesAgo = Math.floor(secondsAgo / 60);
    const hoursAgo = Math.floor(minutesAgo / 60);
    const daysAgo = Math.floor(hoursAgo / 24);
  
    if (secondsAgo < 60) return `${secondsAgo}s ago`;
    if (minutesAgo < 60) return `${minutesAgo}m ago`;
    if (hoursAgo < 24) return `${hoursAgo}h ago`;
    if (daysAgo <= 7) return `${daysAgo}d ago`;
  
    // For more than 7 days, return formatted date MM/DD/YY
    return new Intl.DateTimeFormat("en-US").format(parsedDate);
};

const formatLikes = (num) => {
    if (num < 1000) return num.toString(); // 100 -> 100
    if (num >= 1000 && num < 10000) return (num / 1000).toFixed(1) + "k"; // 1.1k
    if (num >= 10000 && num < 100000) return (num / 1000).toFixed(2) + "k"; // 10.1k, 100.23k
    if (num >= 100000 && num < 1000000) return (num / 1000).toFixed(1) + "k"; // 100.2k
    if (num >= 1000000 && num < 10000000) return (num / 1000000).toFixed(2) + "m"; // 1.12m
    if (num >= 10000000 && num < 100000000) return (num / 1000000).toFixed(1) + "m"; // 10.1m
    if (num >= 100000000 && num < 1000000000) return (num / 1000000).toFixed(2) + "m"; // 100.4m
    if (num >= 1000000000 && num < 10000000000) return (num / 1000000000).toFixed(2) + "b"; // 1.12b
    if (num >= 10000000000 && num < 100000000000) return (num / 1000000000).toFixed(1) + "b"; // 12.5b
    if (num >= 100000000000) return (num / 1000000000).toFixed(2) + "b"; // 100.2b
};
  

const PostParentContainer = styled.div`
    display:flex;
    flex-direction:column;
    // padding:10px;
    // flex:1;
    gap: 20px;
    // margin-top:-14px;
`;


const PostContainer = styled.div `
    padding: 10px;
    // padding-left:20px;
    display:flex;
    flex-direction:column;
    gap:10px;
    background-color: var(--twikVibe-dark-grey-bg);
    border-radius: 10px;
`;


const PostProfileParentContainer=styled.div`
    display:flex;
    align-items:center;
    gap: 10px;
`;

const PostProfilePicsCon= styled.div`
    background:grey;
    border-radius:100%;
    width:40px;
    height:40px;
`;

const PostProfilePics= styled.img`
    border-radius:100%;
    width:100%;
    height:100%;
    object-fit: cover;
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
    position: relative;
`;

const PostProfileUserName = styled.h4`
    color:var(--twikVibe-light-theme-color);
    font-size: 15px;

    &:hover + .profileDetailHover{
        visibility: visible;
        opacity: 1;
    }
`;

const ProfileDetailHover = styled.div`
    padding: 10px;
    background: blue;
    width: 200px;
    height:200px;
    position: absolute;
    visibility: hidden;
    opacity: 0;
    top: 20px;
    border-radius: 10px;


    background: var(--twikVibe-dark-theme-bg-color);
    box-shadow: 0px 4px 15px rgba(0,0,0,0.2);
    z-index: 12;

    &:hover {
        visibility: visible;
        opacity: 1;
    }

    @media screen and (max-width: 600px){
        display: none;
    }
`;

const PostTimeStamp = styled.div`
    font-size:13px;
    color:var(--twikVibe-light-theme-color);
`;

const MoreContainer = styled.div`
    cursor: pointer;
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

const PostImgGridContainer = styled.div`
    
`;
const PostContentImgCon = styled.div`
    background:whitesmoke;
    // width:auto;
    width:300px;
    height:300px;
    border-radius:10px;
    overflow: hidden;
    cursor: pointer;
    transform:  rotate(10deg);
    margin: auto;
`;

const PostContentImg = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;





const PostReactionContainer = styled.div`
    font-size:27px;
    display:flex;
    gap:1em;
    // cursor:pointer;
    padding:5px;
`;

const PostPopupContainer = styled.div`
    position: absolute;
    padding: 5px;
    border-radius: 10px;
    box-shadow: 0px 4px 15px rgba(0,0,0,0.1);
    // border: solid .2px var(--twikvibe-grey-color);
    background: var(--twikVibe-dark-grey-bg);
    width: 180px;
    top: 50px;
    right: 0px;
    z-index: 12;
`;

const ProfilePopupItem = styled.div`
    padding: 15px;
    border-radius: 10px;
    background: var(--twikVibe-dark-grey-bg);
    color: var(--twikVibe-light-text-color);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 15px;

    &:hover{
        background: var(--twikVibe--darker-transparent-black-color);
    }
`;


const Posts = ({posts, setPosts}) => {

    const userId = localStorage.getItem('userId')
    const accessToken = localStorage.getItem('accessToken')
    const [showPostDetail, setShowPostDetail] = useState(false);


    const togglePostReaction = async({postId, index})=>{

        // toggle the reaction
        setPosts((prevPosts) =>
            prevPosts.map((post, i) =>
              i === index
                ? {
                    ...post,
                    reactionsId: post.reactionsId.includes(userId)
                      ? post.reactionsId.filter((id) => id !== userId) // Unlike
                      : [...post.reactionsId, userId], // Like
                  }
                : post
            )
        );

        try {
            const response = await axios.post(`${API_ROUTE}togglePostReaction?postId=${postId}`,
            {},
            {
                headers: {Authorization: accessToken}
            })

            
        } catch (error) {
            if(error.status === 403){
                const { accessToken } = await refreshAccessToken();

                if(accessToken){
                    const response = await axios.post(`${API_ROUTE}togglePostReaction?postId=${postId}`,
                        {},
                        {
                            headers: {Authorization: accessToken}
                        })

                }
            }else{

                // toggle it back if i fails
                setPosts((prevPosts) =>
                    prevPosts.map((post, i) =>
                      i === index
                        ? {
                            ...post,
                            reactionsId: post.reactionsId.includes(userId)
                              ? post.reactionsId.filter((id) => id !== userId) // Unlike
                              : [...post.reactionsId, userId], // Like
                          }
                        : post
                    )
                );
                console.log(error)
            }
        }
    }

    const toggleSubscribeToUser = async({userIamSubscribingToId, index})=>{

        // toggle the subscribe button
        setPosts((prevPosts) =>
            prevPosts.map((post, i) =>
              i === index
                ? {
                    ...post,
                    subscribers: post.subscribers.includes(userId)
                      ? post.subscribers.filter((id) => id !== userId) // Unlike
                      : [...post.subscribers, userId], // Like
                  }
                : post
            )
        );


        try {

            const response = await axios.post(`${API_ROUTE}toggleSubscribeToUser?userIamSubscribingToId=${userIamSubscribingToId}`,
                {},
                {
                    headers: {Authorization: accessToken}
                });

            // set the subscribe button to the opposite of what it was initially

        } catch (error) {
            if(error.status === 403){
                const { accessToken } = await refreshAccessToken();
                

                if(accessToken){
                    const response = await axios.post(`${API_ROUTE}toggleSubscribeToUser?userIamSubscribingToId=${userIamSubscribingToId}`,
                        {},
                        {
                            headers: {Authorization: accessToken}
                        });
                    
                }
            }else{

                // toggle back if it fails
                setPosts((prevPosts) =>
                    prevPosts.map((post, i) =>
                      i === index
                        ? {
                            ...post,
                            subscribers: post.subscribers.includes(userId)
                              ? post.subscribers.filter((id) => id !== userId) // Unlike
                              : [...post.subscribers, userId], // Like
                          }
                        : post
                    )
                );
        
                console.log(error)
            }
        }
    }

    

    return (
        <>
            <PostParentContainer>
                {posts.map((post, index)=>(
                    <PostContainer key={index}>

                        {/* Post profile container beginning */}
                        <PostProfileContainer>

                            <PostProfileParentContainer>

                                {/* Post profile pics beginning */}
                                <Link className="transparent_click" to={`/@${post.userName}`}>
                                    <PostProfilePicsCon>
                                        <PostProfilePics src={post.profilePicture}/>
                                    </PostProfilePicsCon>
                                </Link>
                            
                                {/* Post UserName Section Beginning */}
                                <PostProfileUserNameContainer>
                                    <PostProfileUserName><Link style={{color:'var(--twikVibe-light-text-color)'}} className="transparent_click" to={`/@${post.userName}`}>{post.userName}</Link></PostProfileUserName>

                                    {/* div appears when username is hovered */}
                                    <ProfileDetailHover className="profileDetailHover">
                                        {post.userName}

                                        {/* Post profile subscription Begining */}
                                        <PostProfileSubcribeBtn onClick={()=>toggleSubscribeToUser({userIamSubscribingToId: post.userId, index})}>{post.subscribers.includes(userId)?'Unsubscribe':'Subscribe'}</PostProfileSubcribeBtn>
                                    </ProfileDetailHover>

                                    <PostTimeStamp>{formatTime(post.timeStamp)}</PostTimeStamp>
                                </PostProfileUserNameContainer>
                                
                        
                            </PostProfileParentContainer>

                            <MoreContainer>
                                <BsThreeDotsVertical />
                            </MoreContainer>

                        </PostProfileContainer>
                        {/* Profile Profile Container ending  */}

                        {/* Post Content Begining */}
                        <PostContentContainer>
                            <PostContent>{detectAndConvertLinks(post.content)}</PostContent>

                            {/* check if this post has images */}
                            
                            
                            
                            <PostImgGridContainer>
                                <PostContentImgCon >
                                {/* https://i.pinimg.com/564x/de/72/9e/de729edd2474bb0a8b84e36f9bf009bc.jpg */}
                                    <PostContentImg src='https://i.pinimg.com/564x/e1/7d/af/e17daf952bf9ad839c2517ea33ed7229.jpg' />
                                </PostContentImgCon>
                            </PostImgGridContainer>
                            
                            

                        </PostContentContainer>

                        {/* Post Reaction Begining */}
                
                        <PostReactionContainer>

                            {post.reactionsId.includes(userId)
                            ?<AiFillHeart size={25} style={{cursor:'pointer' ,fill:'var(--twikVibe-brand-color)'}} onClick={()=>togglePostReaction({postId: post._id, index})} /> 
                            :<AiOutlineHeart size={25}  style={{cursor: 'pointer', }} onClick={()=>togglePostReaction({postId: post._id, index})} />} 
                            {/* post likes */}
                            <span>{formatLikes(post.reactionsId.length)}</span>
                            <TbMessage2 onClick={()=>setShowPostDetail(!showPostDetail)} size={25} style={{cursor: 'pointer'}}/>
                            <AiOutlineDollar size={25}  style={{cursor: 'pointer'}}/>
                        </PostReactionContainer>

                    </PostContainer>
                ))}

                
            </PostParentContainer>

            {showPostDetail&&<div>hey man</div>}
        </>
        
    )
}

export default Posts