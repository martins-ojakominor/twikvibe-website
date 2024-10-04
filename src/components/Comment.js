import styled from "styled-components";
import { SlOptionsVertical } from "react-icons/sl";
import { AiOutlineDollar } from "react-icons/ai";
import { AiOutlineHeart } from "react-icons/ai";
import { Link } from "react-router-dom";



function detectAndConvertLinks(text) {
    // Regex to match URLs
    const urlRegex = /((https?:\/\/[^\s]+)|(www\.[^\s]+)|([a-zA-Z0-9.-]+\.[a-zA-Z]{2,}))/g;

    // Regex to match @tags
    const tagRegex = /(@[a-zA-Z0-9_]+)/g;

    // Merge both regexes into a combined regex
    const combinedRegex = new RegExp(`${urlRegex.source}|${tagRegex.source}`, 'g');

    // Split text into paragraphs by newlines or double newlines
    const paragraphs = text.split(/\n+/);

    return paragraphs.map((paragraph, pIndex) => {
        const parts = [];
        let lastIndex = 0;

        // Replace matches (either URLs or @tags) with clickable links
        paragraph.replace(combinedRegex, (match, ...args) => {
            const index = args[args.length - 2];
            if (index > lastIndex) {
                // Push the text between the last match and the current match
                parts.push(paragraph.slice(lastIndex, index));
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
        if (lastIndex < paragraph.length) {
            parts.push(paragraph.slice(lastIndex));
        }

        // Wrap the processed text in a paragraph <p> element
        return <p key={pIndex}>{parts}</p>;
    });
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

const Container =styled.div`
    display:flex;
    flex-direction:column;
    gap:1.5em;
    color:  var(--twikVibe-light-text-color);

`;

const CommentParentContainer = styled.div`
    display:flex;
    flex-direction:column;
    gap:10px;
    background-color: var(--twikVibe-dark-grey-bg);
    border-radius: 10px;
    padding: 10px;
`;

const CommentProfileBioContainer = styled.div`
    display:flex;
    gap:0.3em;
    flex-direction:column;
`;

const CommentProfilePicsCon=styled.div`
    background:grey;
    border-radius:100px;
    width:40px;
    height:40px;
`;

const PostProfilePics= styled.img`
    border-radius:100%;
    width:100%;
    height:100%;
    object-fit: cover;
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
    color:  var(--twikVibe-light-text-color);
    font-size:15px;
`;

const CommentTimestamp = styled.div`
    font-size:12px;
    color:  var(--twikVibe-light-text-color);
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
                commentsData.map((comment, index)=>(
                    <CommentParentContainer key={index}>

                        {/* comment profile container  */}
                        <CommentParentProfileContainer>
                        <CommentProfileContainer>
                            <CommentProfilePicsCon>
                                <PostProfilePics src={comment.profilePicture}/>
                            </CommentProfilePicsCon>
                            <CommentProfileBioContainer>
                                <CommentUserName>{comment.userName}</CommentUserName>
                                <CommentTimestamp>{formatTime(comment.timeStamp)}</CommentTimestamp>
                            </CommentProfileBioContainer>
                        </CommentProfileContainer> 
                        <SlOptionsVertical/>
                        </CommentParentProfileContainer>
                        

                        {/* comment content container  */}
                        <CommentContentContainer>{detectAndConvertLinks(comment.commentContent)}</CommentContentContainer> 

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