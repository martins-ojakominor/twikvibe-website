import axios from "axios";
import styled from "styled-components"
import { API_ROUTE } from "../utils/Api";
import { useCallback, useEffect, useRef, useState } from "react";
import  io  from "socket.io-client";
import { formatDateTime } from "../utils/DateFormater";
import { BsThreeDotsVertical } from "react-icons/bs";
import { BiArrowBack } from "react-icons/bi";

const socket = io('http://localhost:5000');

const Container = styled.div`
    flex: 1;
    display: flex;
    gap: 50px;

    @media screen and (max-width: 750px){
        display: block;
    }
`;

const InboxContainer = styled.div`
    max-width: 300px;
    min-width: 300px;
    // display: flex;
    // flex-direction: column;
    // gap: 10px;
    // flex: 1;
    padding: 10px;
    border-right: solid 1px var(--twikvibe-grey-color);
    overflow-y: hidden;


    @media screen and (max-width: 750px){
        border: none;
        min-width: 0;
        max-width: none;
    }
`;

const InnerInbox = styled.div`
    height: 80vh;
    overflow-y: auto;
    padding-bottom: 50px;
`;


const SearchContainer = styled.div`
    background: var(--twikVibe-dark-grey-bg);
    border-radius: 50px;
    padding: 5px;
    display: flex;
    position: sticky;
    top: 0px;
`;

const SearchInput = styled.input`
    padding: 5px;
    border: none;
    background: none;
    font-size: 16px;
    flex: 1;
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
`;

const InboxImageAndTextCon = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
`;

const InboxImageCon = styled.div`
    width: 40px;
    height: 40px;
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
    font-size: 14px;
    font-weight: 600;
    color: var(--twikVibe-light-text-color);
`;
const InboxLastMessage = styled.div`
    font-size: 13px;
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
    height: 100vh;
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
    color: ${props =>(props.isMine? 'var(--twikVibe-dark-text-color)' : 'var(--twikVibe-dark-text-color)')}; 
    background: ${props => (props.isMine ? 'var(--twikVibe-light-theme-bg-color)' : 'var(--twikVibe-dark-grey-bg)')}; 
    border-radius: 30px;
`;


const ChatMessageDate = styled.div`
    font-size: 12px; 
    color: var(--twikvibe-grey-color); 
    // align-self: flex-end;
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
    padding: 20px;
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
    
`;
const MessageSendButton = styled.div``;


const Nomessage = styled.div`
    display: flex;
    // width: 100%;
    flex: 2;
    justify-content: center;
    align-items: center;
`;


const Inboxpage = ({setShowHeader}) => {
    
    const [chatList, setChatList] = useState([]);
    const userId = localStorage.getItem('userId')
    const accessToken = localStorage.getItem('accessToken')
    const [messages, setMessages] = useState([]);
    const [screenWidth, setScreenWidth] = useState(window.innerWidth);
    const [selectedUser, setSelectedUser] = useState({
        userId: null,
        fullName: null,
        profilePicture: null
    });
    const [messageContent, setMessageContent] = useState('');
    const chatEndRef = useRef(null);
    const textareaRef = useRef(null);

    
    const getUserProfile = async({userId})=>{
        try {
            const response = await axios.get(`${API_ROUTE}getUserById?userWhoseAccountWeWantToGetId=${userId}`,{
                headers: {Authorization: accessToken}
            });
            console.log(response.data)

            const fullName = response.data.returnWithoutPassword.fullName;
            const profilePicture = response.data.returnWithoutPassword.profilePicture;
            return {fullName: fullName, profilePicture: profilePicture};
        } catch (error) {
            
        }
    }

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
                        fullName: userProfile.fullName, // Attach the fetched full name to the chat
                        profilePicture: userProfile.profilePicture, // Attach the fetched full name to the chat
                    };
                })
            );

            // console.log(chatListWithNames)
            setChatList(chatListWithNames);
        } catch (error) {
            console.error('Error fetching chat list', error);
        }
    }, [userId]);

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
    
    const handleSelectUser = ({userId, profilePicture, fullName}) => {
        setSelectedUser((prevUser)=>({
            ...prevUser,
            userId: userId,
            profilePicture: profilePicture,
            fullName: fullName,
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


    // check screen width
    useEffect(() => {
        // Function to update screen width
        const handleResize = () => {
            setScreenWidth(window.innerWidth);
        };

        if(screenWidth<750 && selectedUser.userId){
            setShowHeader(false)
        }else{
            setShowHeader(true);
        }
    
        // Set up the event listener
        window.addEventListener("resize", handleResize);
    
        // Clean up the event listener on component unmount
        return () => {
          window.removeEventListener("resize", handleResize);
        };
    }, [screenWidth]); 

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
            }))
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <Container>

            {screenWidth>750
            ?<>
                {/* chat list  */}
                {<InboxContainer>
                    <InnerInbox>

                    
                    <SearchContainer>
                        <SearchInput placeholder="name" type="text"/>
                    </SearchContainer>

                    <InboxListContainr>
                        
                    {chatList.map((chat, index)=>(
                        <InboxItem style={{backgroundColor: chat.unreadCount > 0 && chat.lastMessage.receiver===userId ? 'var(--twikVibe-dark-grey-bg)' : 'var(--twikVibe-dark-theme-bg-color)'}} onClick={() => handleSelectUser({userId:chat.userId, fullName: chat.fullName, profilePicture: chat.profilePicture})} key={index}>
                            <InboxImageAndTextCon>
                                <InboxImageCon>
                                    <InboxImage src={chat.profilePicture} alt="profile"/>
                                </InboxImageCon>
                                <TextCon>
                                    <InboxName>{chat.fullName}</InboxName>
                                    <InboxLastMessage>{chat.lastMessage.content}</InboxLastMessage>
                                </TextCon>
                            </InboxImageAndTextCon>

                            <InboxLasTime>{formatDateTime(chat.lastMessage.timestamp)} {chat.unreadCount > 0 && chat.lastMessage.receiver===userId && <span> ({chat.unreadCount} unread)</span>}</InboxLasTime>
                        </InboxItem>
                    ))}
                        
                    </InboxListContainr>

                    </InnerInbox>
                </InboxContainer>}
                
                {selectedUser.userId
                    ?<MessageContainer>
                        <ChatHeader>
                            <ChatHeaderImageAndTextCon>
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

                        <ChatMessagesCon>
                            {messages.map((msg, index)=>(
                                <ChatMessage isMine={msg.sender === userId} key={index}>
                                    <ChatMessageText isMine={msg.sender === userId}>{msg.content}</ChatMessageText>
                                    <ChatMessageDate>{formatDateTime(msg.timestamp)}</ChatMessageDate>
                                </ChatMessage>
                            ))}
                            <div ref={chatEndRef} />
                        </ChatMessagesCon>
                        <BottomInputContainer>
                            <MessageInputContainer>
                                <MessageInput rows={1} ref={textareaRef} placeholder="message" value={messageContent} onChange={(e) => handleInputChange(e)}/>
                            </MessageInputContainer>
                            <MessageSendButton onClick={handleSendMessage}>send</MessageSendButton>
                        </BottomInputContainer>
                    </MessageContainer>
                    :<Nomessage>select a chat to see messages</Nomessage>}
            </>


// for small screens =========================================================================
            :<>
                {/* chat list  */}
                {!selectedUser.userId
                ?<InboxContainer>
                    <InnerInbox>

                    
                        <SearchContainer>
                            <SearchInput placeholder="name" type="text"/>
                        </SearchContainer>

                        <InboxListContainr>
                            
                        {chatList.map((chat, index)=>(
                            <InboxItem style={{backgroundColor: chat.unreadCount > 0 && chat.lastMessage.receiver===userId ? 'var(--twikVibe-dark-grey-bg)' : 'var(--twikVibe-dark-theme-bg-color)'}} onClick={() => handleSelectUser({userId:chat.userId, fullName: chat.fullName, profilePicture: chat.profilePicture})} key={index}>
                                <InboxImageAndTextCon>
                                    <InboxImageCon>
                                        <InboxImage src={chat.profilePicture} alt="profile"/>
                                    </InboxImageCon>
                                    <TextCon>
                                        <InboxName>{chat.fullName}</InboxName>
                                        <InboxLastMessage>{chat.lastMessage.content}</InboxLastMessage>
                                    </TextCon>
                                </InboxImageAndTextCon>

                                <InboxLasTime>{formatDateTime(chat.lastMessage.timestamp)} {chat.unreadCount > 0 && chat.lastMessage.receiver===userId && <span> ({chat.unreadCount} unread)</span>}</InboxLasTime>
                            </InboxItem>
                        ))}
                            
                        </InboxListContainr>

                    </InnerInbox>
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

                    <ChatMessagesCon>
                        {messages.map((msg, index)=>(
                            <ChatMessage isMine={msg.sender === userId} key={index}>
                                <ChatMessageText isMine={msg.sender === userId}>{msg.content}</ChatMessageText>
                                <ChatMessageDate>{formatDateTime(msg.timestamp)}</ChatMessageDate>
                            </ChatMessage>
                        ))}
                        <div ref={chatEndRef} />
                    </ChatMessagesCon>
                    <BottomInputContainer>
                        <MessageInputContainer>
                            <MessageInput rows={1} ref={textareaRef} placeholder="message" value={messageContent} onChange={(e) => handleInputChange(e)}/>
                        </MessageInputContainer>
                        <MessageSendButton onClick={handleSendMessage}>send</MessageSendButton>
                    </BottomInputContainer>
                </MessageContainer>}
            </>}
            
            



            {/* {screenWidth} */}
        </Container>
    )
}

export default Inboxpage