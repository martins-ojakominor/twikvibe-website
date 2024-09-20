import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

const Homepage = () => {
    const response = '';
    if(response.status === 401 || 403){
        // refresh access token
    }

    const navigate = useNavigate();

    
    return (
        <div>
            <button onClick={()=>{
                localStorage.clear()
                navigate('/login')
            }}>logout</button>
        </div>
    )
}

export default Homepage