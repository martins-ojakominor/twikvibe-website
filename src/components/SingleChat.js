import axios from "axios";
import styled from "styled-components"
import { API_ROUTE } from "../utils/Api";
import { useCallback, useEffect, useRef, useState } from "react";
import  io  from "socket.io-client";

const socket = io('http://localhost:5000');

const MessageContainer = styled.div``;
const ChatHeader = styled.div``;
const ChatHeaderImageAndTextCon = styled.div``;
const ChatHeaderImageCon = styled.div``;
const ChatHeaderImage = styled.img``;
const ChatHeaderName = styled.div``;
const ChatHeaderActive = styled.div``;
const ChatHeaderIcon = styled.div``;

const ChatMessagesCon = styled.div``;
const ChatMessage = styled.div``;
const ChatMessageImageCon = styled.div``;
const ChatMessageUserImage = styled.img``;
const ChatMessageText = styled.div``;
const ChatMessageDate = styled.div``;


const MessageInputContainer = styled.div``;
const MessageInput = styled.textarea``;
const MessageSendButton = styled.div``;


const SingleChat = ({userId, fullName, profilePicture}) => {

    const userId = localStorage.getItem('userId')

    const [messages, setMessages] = useState([]);
    const [selectedUser, setSelectedUser] = useState({
        userId: userId,
        fullName: fullName,
        profilePicture: profilePicture
    });
    const [messageContent, setMessageContent] = useState('');
    const chatEndRef = useRef(null);

    // Scroll to the bottom when messages are loaded or updated
    const scrollToBottom = () => {
        if (chatEndRef.current) {
            chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };


    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Fetch messages with selected user
    useEffect(() => {
        if (selectedUser.userId) {
            const fetchMessages = async () => {
                const { data } = await axios.get(`${API_ROUTE}messages/${userId}/${selectedUser.userId}`);
                setMessages(data);

                // Mark messages as read
                await axios.patch(`${API_ROUTE}messages/markAsRead/${userId}/${selectedUser.userId}`);
            };

            fetchMessages();
        }
    }, [selectedUser.userId, userId, ]);

    

    useEffect(() => {
        socket.emit('join', userId);

        socket.on('newMessage', (newMessage) => {
            if (newMessage.sender === selectedUser.userId || newMessage.receiver === selectedUser.userId) {
                setMessages((prevMessages) => [...prevMessages, newMessage]);
            }
        });

        return () => {
            socket.off('newMessage');
        };
    }, [selectedUser.userId, userId]);

    const handleSendMessage = async () => {
        await axios.post(`${API_ROUTE}messages`, {
            senderId: userId,
            receiverId: selectedUser.userId,  // This should now be the userId of the selected user
            content: messageContent,
        });
        setMessageContent('');
        scrollToBottom(); 
    };


    return (
        <MessageContainer>
            <ChatHeader>
                <ChatHeaderImageAndTextCon>
                    <ChatHeaderImageCon>
                        <ChatHeaderImage src={selectedUser.profilePicture} alt="profile"/>
                    </ChatHeaderImageCon>

                    <ChatHeaderName> {selectedUser.fullName}</ChatHeaderName>
                    <ChatHeaderActive></ChatHeaderActive>
                </ChatHeaderImageAndTextCon>

                <ChatHeaderIcon></ChatHeaderIcon>
            </ChatHeader>

            <ChatMessagesCon>
                {messages.map((msg, index)=>(
                    <ChatMessage key={index}>
                        <ChatMessageText>{msg.content}</ChatMessageText>
                        <ChatMessageDate>{new Date(msg.timestamp).toLocaleString()}</ChatMessageDate>
                    </ChatMessage>
                ))}
                <div ref={chatEndRef} />
            </ChatMessagesCon>

            <MessageInputContainer>
                <MessageInput value={messageContent} onChange={(e) => setMessageContent(e.target.value)}/>
                <MessageSendButton onClick={handleSendMessage}>send</MessageSendButton>
            </MessageInputContainer>
        </MessageContainer>
    )
}

export default SingleChat