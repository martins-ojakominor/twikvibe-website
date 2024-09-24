import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTE } from './Api'; // Import your API route

export const ThemeContext = createContext();

export const ThemeProvider = ({ children, userId }) => {
    const [theme, setTheme] = useState('dark'); // Default to dark if nothing else
    const [loading, setLoading] = useState(true); // To handle loading state

    // Helper to refresh token if access token is expired
    const refreshAccessToken = async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken');
            const response = await axios.post(`${API_ROUTE}/refreshToken`, { refreshToken });
            const { accessToken } = response.data;

            // Save new access token in localStorage
            localStorage.setItem('accessToken', accessToken);
            return accessToken;
        } catch (error) {
            console.error('Error refreshing token:', error);
            return null;
        }
    };

    // Function to check token validity
    const isTokenExpired = (token) => {
        if (!token) return true;

        const payload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Math.floor(Date.now() / 1000);
        return currentTime > payload.exp;
    };

    // Fetch user theme if valid access token exists
    useEffect(() => {
        const fetchUserTheme = async () => {
            let accessToken = localStorage.getItem('accessToken');

            // If there's no access token, set theme to dark and stop
            if (!accessToken) {
                setTheme('dark');
                setLoading(false);
                return;
            }

            // Check if the access token is expired
            if (isTokenExpired(accessToken)) {
                // Try to refresh the token
                accessToken = await refreshAccessToken();
                if (!accessToken) {
                    // If we cannot refresh the token, set theme to dark and stop
                    setTheme('dark');
                    setLoading(false);
                    return;
                }
            }

            // Fetch theme from the backend if access token is valid
            try {
                const response = await axios.get(`${API_ROUTE}/getUserById?userWhoseAccountWeWantToGetId=${userId}`, {
                    headers: { Authorization: `Bearer ${accessToken}` }
                });
                const userTheme = response.data.darkModeTheme || 'dark'; // Default to dark if not set
                setTheme(userTheme);
                document.body.setAttribute('data-theme', userTheme);
            } catch (error) {
                console.error('Error fetching user theme', error);
                setTheme('dark'); // Default to dark in case of error
            } finally {
                setLoading(false);
            }
        };

        fetchUserTheme();
    }, [userId]);

    // Toggle the theme and update both localStorage and the backend
    const toggleTheme = async () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('selectedTheme', newTheme);
        document.body.setAttribute('data-theme', newTheme);

        const accessToken = localStorage.getItem('accessToken');
        if (accessToken && !isTokenExpired(accessToken)) {
            try {
                await axios.post(`${API_ROUTE}/updateThemePreference`, {
                    userId,
                    themePreference: newTheme,
                }, {
                    headers: { Authorization: `Bearer ${accessToken}` }
                });
            } catch (error) {
                console.error('Error updating theme in the backend:', error);
            }
        }
    };

    // Don't render children until loading is done
    if (loading) {
        return <div>Loading...</div>; // You can replace this with a loading spinner
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
