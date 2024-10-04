import axios from "axios";
import styled from "styled-components"
import { API_ROUTE } from "../utils/Api";
import { useCallback, useEffect, useRef, useState } from "react";
import  io  from "socket.io-client";
import { formatDateTime } from "../utils/DateFormater";
import { BsThreeDotsVertical } from "react-icons/bs";
import { BiArrowBack } from "react-icons/bi";
import { MdCancel } from "react-icons/md";


// const socket = io('https://twikvibe-node.onrender.com');
const socket = io('http://localhost:5000');

function shortenText(text, maxLength) {
    if (text.length > maxLength) {
        return text.substring(0, maxLength) + '...';
    }
    return text;
}

const Container = styled.div`
    position: fixed;
    left: 150px;
    bottom: 20px;
    width: 300px;
    background: var(--twikVibe-dark-theme-bg-color);
    height: 400px;
    border-radius: 10px;
    padding: 10px;
    box-shadow: 0px 4px 15px rgba(0,0,0,0.2);
    z-index: 12;

    @media screen and (max-width: 600px){
        left: 0;
        right: 0;
        bottom: 0;
        top: 0;
        height: auto;
        width: auto;
        border-radius: 0px;
    }
`;


const InboxContainer = styled.div`
    overflow-y: auto;
    height: 100%;
    

`;

const SearchChatHeader = styled.div`
    background: var(--twikVibe-dark-theme-bg-color);
    position: sticky;
    top: 0px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const SearchChatHeaderIconsCon = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;
const SearchChatHeaderIcon = styled.div`
    cursor: pointer;
`;

const SearchContainer = styled.div`
    background: var(--twikVibe-dark-grey-bg);
    border-radius: 50px;
    padding: 5px;
    display: flex;
    
`;

const SearchInput = styled.input`
    padding: 5px;
    border: none;
    background: none;
    font-size: 16px;
    flex: 1;
    color: var(--twikVibe-light-text-color)
`;

const InboxListContainr = styled.div`
    overflow-y: auto;
    flex-grow: 1;
`;

const InboxItem = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 10px;
    cursor: pointer;
    border-radius: 10px;
`;

const InboxImageAndTextCon = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;

const InboxImageCon = styled.div`
    width: 35px;
    height: 35px;
    background: var(--twikVibe-dark-grey-bg);
    border-radius: 100%;
    // overflow: hidden;
`;
const InboxImage = styled.img`
    width: 100%;
    height: 100%;
    border-radius: 100%;

`;
const TextCon = styled.div`
    display: flex;
    flex-direction: column;
    gap: 2px;
`;
const InboxName = styled.div`
    font-size: 13px;
    font-weight: 600;
    color: var(--twikVibe-light-text-color);
`;
const InboxLastMessage = styled.div`
    font-size: 12px;
    font-weight: 500;
    color: var(--twikVibe-light-text-color);
`;
const InboxLasTime = styled.div`
    font-size: 12px;
    font-weight: 500;
    color: var(--twikvibe-grey-color);
`;


const MessageContainer = styled.div`
    flex: 2;
    height: 100%;
    overflow: auto;
    display: flex;
    flex-direction: column;
    position: relative;
    justify-content: flex-end;
    

    @media screen and (max-width: 750px){
        // height: auto;
        box-sizing: border-box;
        // height: 80vh
    }
`;
const ChatHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px;
`;
const ChatHeaderImageAndTextCon = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;
const ChatHeaderImageCon = styled.div`
    width: 35px;
    height: 35px;
    background: var(--twikVibe-dark-grey-bg);
    border-radius: 100%;
    overflow: hidden;
`;
const ChatHeaderImage = styled.img`
    width: 100%;
    height: 100%;
`;
const ChatHeaderName = styled.div`
    font-size: 14px;
    font-weight: 600;
    color: var(--twikVibe-light-text-color);
`;
const ChatHeaderActive = styled.div``;
const ChatHeaderIcon = styled.div`
    cursor: pointer;
`;

const ChatMessagesCon = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;

    // height: 80vh;
    overflow-y: auto;
    padding: 10px; 
    flex-grow: 1;
    
`;

const ChatMessage = styled.div`
    position: relative;
    width: auto;
    max-width: 400px;
    border-radius: 8px;
    margin-bottom: 10px;
    flex-direction: column;
    width: fit-content;
    min-width: 100px;
    align-self: ${props => (props.isMine ? 'flex-end' : 'flex-start')}; 
`;

const ChatMessageImageCon = styled.div`
    margin-right: 10px; 
`;

const ChatMessageUserImage = styled.img`
    width: 30px; 
    height: 30px; 
    border-radius: 50%; 
`;

const ChatMessageText  = styled.div`
    padding: 10px; 
    font-size: 15px; 
    color: ${props =>(props.isMine? 'var(--twikVibe-dark-text-color)' : 'var(--twikVibe-light-text-color)')}; 
    background: ${props => (props.isMine ? 'var(--twikVibe-light-theme-bg-color)' : 'var(--twikVibe-dark-grey-bg)')}; 
    border-radius: 30px;
    word-break: break-word;
    margin-right:  ${props =>(props.isMine? '0' : '50px')}; 
    margin-left:  ${props =>(props.isMine? '50px' : '0')}; 
`;


const ChatMessageDate = styled.div`
    font-size: 12px; 
    color: var(--twikvibe-grey-color); 
    // align-self: flex-end;
    margin-right:  ${props =>(props.isMine? '0' : '50px')}; 
    margin-left:  ${props =>(props.isMine? '50px' : '0')}; 
`;



const BottomInputContainer = styled.div`
    padding: 10px;
    display: flex;
    align-items: center;
    gap: 20px;
`;
const MessageInputContainer = styled.div`
    display: flex;
    flex-grow: 1;
    background: var(--twikVibe-dark-grey-bg);
    border-radius: 50px;
    padding: 15px;
`;
const MessageInput = styled.textarea`
    width: 100%;
    font-size: 16px;
    color: var(--twikVibe-light-text-color);
    background: none;
    border: none;
    resize: none !important;
    draggable: false !important; 
    max-height: 100px;
    // padding: 1px;
    // background: blue;
`;
const MessageSendButton = styled.button``;

const NoChatlist = styled.div``;
const NoMessage = styled.div``;


const ShimmeringCountriesContainer = styled.div`
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 15px;
`;
const ShimmeringItem = styled.div`
    display: flex;
    flex-direction: row;
    gap: 10px;
    align-items: center;
`;
const ShimmeringImage = styled.div`
    width: 40px;
    height: 40px;
    border-radius: 100%;
    background: var(--twikVibe-dark-grey-bg);

    position: relative;
    overflow: hidden;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: -150%;
        height: 100%;
        width: 150%;
        background: linear-gradient(
            90deg,
            transparent,
            var(--twikVibe-grey-color),
            transparent
        );
        animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
        0% {
            transform: translateX(-100%);
        }
        100% {
            transform: translateX(100%);
        }
    }
`;
const ShimmeringNameAndMessageCon = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;
const ShimmeringName = styled.div`
    padding: 6px;
    border-radius: 10px;
    background: var(--twikVibe-dark-grey-bg);
    width: 100px;

    position: relative;
    overflow: hidden;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: -150%;
        height: 100%;
        width: 150%;
        background: linear-gradient(
            90deg,
            transparent,
            var(--twikVibe-grey-color),
            transparent
        );
        animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
        0% {
            transform: translateX(-100%);
        }
        100% {
            transform: translateX(100%);
        }
    }
`;
const ShimmeringMessage = styled.div`
    padding: 5px;
    border-radius: 10px;
    background: var(--twikVibe-dark-grey-bg);
    width: 150px;

    position: relative;
    overflow: hidden;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: -150%;
        height: 100%;
        width: 150%;
        background: linear-gradient(
            90deg,
            transparent,
            var(--twikVibe-grey-color),
            transparent
        );
        animation: shimmer 2s infinite;
    }

    @keyframes shimmer {
        0% {
            transform: translateX(-100%);
        }
        100% {
            transform: translateX(100%);
        }
    }
`;


const PopupBackground = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 11;
    cursor: pointer;
`;




const ChatInbox = ({setShowChat, showChat}) => {

    const [chatList, setChatList] = useState([]);
    const [filteredChatList, setFilteredChatList] = useState([])
    const userId = localStorage.getItem('userId')
    const accessToken = localStorage.getItem('accessToken')
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchChatQuery, setSearchChatQuery] = useState('');
    const [selectedUser, setSelectedUser] = useState({
        userId: null,
        fullName: null,
        profilePicture: null,
        userName: null
    });
    const [messageContent, setMessageContent] = useState('');
    const chatEndRef = useRef(null);
    const textareaRef = useRef(null);

    
    const handleChatQuery =(e)=>{
        const value = e.target.value;

        setSearchChatQuery(value)

        // Filter the chat list based on the search query
        const filtered = chatList.filter(chat => 
            chat.fullName.toLowerCase().includes(value.toLowerCase()) || 
            chat.userName.toLowerCase().includes(value.toLowerCase()) 
        );

        setFilteredChatList(filtered);

    }

    
    const getUserProfile = useCallback(async({userId})=>{
        try {
            const response = await axios.get(`${API_ROUTE}getUserById?userWhoseAccountWeWantToGetId=${userId}`,{
                headers: {Authorization: accessToken}
            });

            const userName = response.data.returnWithoutPassword.userName;
            const fullName = response.data.returnWithoutPassword.fullName;
            const profilePicture = response.data.returnWithoutPassword.profilePicture;
            return {fullName: fullName, profilePicture: profilePicture, userName: userName};
        } catch (error) {
            
        }
    },[accessToken])

    // Fetch chat list
    const fetchChatList = useCallback(async () => {
        try {
            const response = await axios.get(`${API_ROUTE}getChatList/${userId}`);
            // Sort the chat list based on the timestamp of the last message in descending order

            const sortedChatList = response.data.sort((a, b) => new Date(b.lastMessage.timestamp) - new Date(a.lastMessage.timestamp));

            const chatListWithNames = await Promise.all(
                sortedChatList.map(async (chat) => {
                    const userProfile = await getUserProfile({ userId: chat.userId });
                    return {
                        ...chat,
                        userName: userProfile.userName,
                        fullName: userProfile.fullName, // Attach the fetched full name to the chat
                        profilePicture: userProfile.profilePicture, // Attach the fetched full name to the chat
                    };
                })
            );

            // console.log(chatListWithNames)
            
            setChatList(chatListWithNames);
            setFilteredChatList(chatListWithNames)
            setLoading(false);
        } catch (error) {
            console.error('Error fetching chat list', error);
        }
    }, [userId, getUserProfile]);

    // Scroll to the bottom when messages are loaded or updated
    const scrollToBottom = () => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };


    useEffect(() => {
        scrollToBottom();
    }, [messages]);


    

    useEffect(() => {
        fetchChatList();

        socket.on('chatListUpdate', fetchChatList);

        return () => {
             socket.off('chatListUpdate');
        };
    }, [userId, fetchChatList]);

    // Fetch messages with selected user
    useEffect(() => {
        if (selectedUser.userId) {
            const fetchMessages = async () => {
                const { data } = await axios.get(`${API_ROUTE}messages/${userId}/${selectedUser.userId}`);
                setMessages(data);

                // Mark messages as read
                await axios.patch(`${API_ROUTE}messages/markAsRead/${userId}/${selectedUser.userId}`);
                fetchChatList(); // Refresh chat list to update unread counts
            };

            fetchMessages();
        }
    }, [selectedUser.userId, userId, fetchChatList]);

    

    useEffect(() => {
        socket.emit('join', userId);

        socket.on('newMessage', (newMessage) => {
            if (newMessage.sender === selectedUser.userId || newMessage.receiver === selectedUser.userId) {
                setMessages((prevMessages) => [...prevMessages, newMessage]);
            }
            fetchChatList(); // Refresh chat list to update unread counts
        });

        return () => {
            socket.off('newMessage');
        };
    }, [selectedUser.userId, userId, fetchChatList]);

    const handleSendMessage = async () => {

        if(!messageContent){
            return;
        }
        await axios.post(`${API_ROUTE}messages`, {
            senderId: userId,
            receiverId: selectedUser.userId,  // This should now be the userId of the selected user
            content: messageContent,
        });
        setMessageContent('');
        scrollToBottom(); 
    };
    
    const handleSelectUser = ({userId, profilePicture, fullName, userName}) => {
        setSelectedUser((prevUser)=>({
            ...prevUser,
            userId: userId,
            profilePicture: profilePicture,
            fullName: fullName,
            userName: userName,
        }));
        setMessages([]); // Clear messages when switching user
    };

    const handleInputChange = (e)=>{
        const value = e.target.value;
        setMessageContent(value);

        const maxRows = 5;

        const textarea = textareaRef.current;

        textarea.style.height = "auto";

        // Calculate the number of rows based on the scrollHeight
        const rows = Math.min(textarea.scrollHeight / textarea.offsetHeight, maxRows);

        if (rows >= maxRows) {
            textarea.style.height = `${textarea.scrollHeight}px`;
            textarea.style.overflowY = "scroll"; // Enable scrolling after reaching max rows
          } else {
            textarea.style.height = `${textarea.scrollHeight}px`;
            textarea.style.overflowY = "hidden"; // Disable scrolling while growing
          }

    }



    const goBackToChatList=async()=>{
        try {
            // Mark messages as read
            await axios.patch(`${API_ROUTE}messages/markAsRead/${userId}/${selectedUser.userId}`);
            fetchChatList();
            handleSelectUser((prev)=>({
                ...prev,
                userId: null,
                profilePicture: null,
                fullName: null,
                userName: null,
            }))
        } catch (error) {
            console.log(error)
        }
    }

    // remove scrollbar if popup is open
    if(showChat){
        document.body.style.overflow = 'hidden';
    }else{
        document.body.style.overflow = 'auto';
    }
    
    return (
        <>
            <Container>
                {!selectedUser.userId
                ?<InboxContainer>

                    <SearchChatHeader>
                        <SearchChatHeaderIconsCon>
                            <h2>Inbox</h2>
                            <SearchChatHeaderIcon onClick={()=>setShowChat(false)}>
                                <MdCancel style={{right: 0, color: 'var(--twikvibe-grey-color)', }} size={20}  />
                            </SearchChatHeaderIcon>
                        </SearchChatHeaderIconsCon>
                        <SearchContainer>
                            <SearchInput disabled={loading} onChange={(e)=>handleChatQuery(e)} value={searchChatQuery} placeholder="full name, username, last message" type="text"/>
                        </SearchContainer>
                    </SearchChatHeader>
                    
                    {/* check if chat list is still loading */}
                    {!chatList.length && loading
                    ?<InboxListContainr>
                        {Array.from({ length: 5 }).map((_, index) => (
                            <ShimmeringItem style={{marginBottom:'10px'}}>
                                <ShimmeringImage />
                                <ShimmeringNameAndMessageCon>
                                    <ShimmeringName />
                                    <ShimmeringMessage />
                                </ShimmeringNameAndMessageCon>
                            </ShimmeringItem>
                            ))}

                    </InboxListContainr>

                    // {/* check if chat list has loaded but no chat list */}
                    :!chatList.length && !loading
                    ?<InboxListContainr>
                        <NoChatlist>
                            No chat list, find a friend to chat with.
                        </NoChatlist>    
                    </InboxListContainr>

                    // {/* check if chat list has loaded and there is chat list */}
                    :chatList.length && !loading
                    ?<InboxListContainr>
                    {filteredChatList.map((chat, index)=>(
                        <InboxItem style={{backgroundColor: chat.unreadCount > 0 && chat.lastMessage.receiver===userId ? 'var(--twikVibe-dark-grey-bg)' : 'var(--twikVibe-dark-theme-bg-color)'}} onClick={() => handleSelectUser({userId:chat.userId, fullName: chat.fullName, profilePicture: chat.profilePicture, userName: chat.userName})} key={index}>
                            <InboxImageAndTextCon>
                                <InboxImageCon>
                                    <InboxImage src={chat.profilePicture} alt="profile"/>
                                </InboxImageCon>
                                <TextCon>
                                    <InboxName>{shortenText(chat.fullName, 15)}</InboxName>
                                    <InboxLastMessage>{shortenText(chat.lastMessage.content,15)}</InboxLastMessage>
                                </TextCon>
                            </InboxImageAndTextCon>

                            <InboxLasTime>{formatDateTime(chat.lastMessage.timestamp)} {chat.unreadCount > 0 && chat.lastMessage.receiver===userId && <span> ({chat.unreadCount} unread)</span>}</InboxLasTime>
                        </InboxItem>
                    ))}
                    </InboxListContainr>:null}

                </InboxContainer>
                
                :<MessageContainer>
                    <ChatHeader>
                        <ChatHeaderImageAndTextCon>
                            <ChatHeaderIcon onClick={goBackToChatList}>
                                <BiArrowBack color="var(--twikVibe-light-text-color)" />
                            </ChatHeaderIcon>
                            <ChatHeaderImageCon>
                                <ChatHeaderImage src={selectedUser.profilePicture} alt="profile"/>
                            </ChatHeaderImageCon>

                            <ChatHeaderName> {selectedUser.fullName}</ChatHeaderName>
                            <ChatHeaderActive></ChatHeaderActive>
                        </ChatHeaderImageAndTextCon>

                        <ChatHeaderIcon>
                            <BsThreeDotsVertical color="var(--twikVibe-light-text-color)" />
                        </ChatHeaderIcon>
                    </ChatHeader>

                    {messages.length
                    ?<ChatMessagesCon>
                        {messages.map((msg, index)=>(
                            <ChatMessage isMine={msg.sender === userId} key={index}>
                                <ChatMessageText isMine={msg.sender === userId}>{msg.content}</ChatMessageText>
                                <ChatMessageDate isMine={msg.sender === userId}>{formatDateTime(msg.timestamp)}</ChatMessageDate>
                            </ChatMessage>
                        ))}
                        <small>all messages are end to end encrypted</small>
                        <div ref={chatEndRef} />
                    </ChatMessagesCon>
                    :<ChatMessagesCon>
                        <NoMessage>
                            No messages between you and {selectedUser.fullName}, tell them hello
                            <small>all messages are end to end encrypted</small>
                        </NoMessage>
                    </ChatMessagesCon>}
                    
                    <BottomInputContainer>
                        <MessageInputContainer>
                            <MessageInput rows={1} ref={textareaRef} placeholder="message" value={messageContent} onChange={(e) => handleInputChange(e)}/>
                        </MessageInputContainer>
                        <MessageSendButton type="submit" onClick={handleSendMessage}>send</MessageSendButton>
                    </BottomInputContainer>
                </MessageContainer>}

                
            </Container>
            {showChat&&<PopupBackground onClick={()=>setShowChat(false)}/>}
        </>
    )
}

export default ChatInbox
