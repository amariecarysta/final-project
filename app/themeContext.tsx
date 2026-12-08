'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { ThemeProvider, CssBaseline, createTheme } from '@mui/material'
import { Open_Sans, ABeeZee } from 'next/font/google';


// create a type for your props
type ThemeContextProps = {
    darkMode: boolean,
    setDarkMode: (value: boolean) => void
}

const openSans = Open_Sans({
    weight: ['300', '400', '500', '600', '700'],
    subsets: ['latin'],
    display: 'swap',
});

const abeezee = ABeeZee({ weight: ['400'] })


// create a context variable
const ThemeContext = createContext<ThemeContextProps | undefined>(undefined)

// create a context provider
export function ThemeContextProvider(props: { children: ReactNode }) {
    const [darkMode, setDarkMode] = useState<boolean>(true)

    const theme = createTheme({
        typography: {
            fontFamily: abeezee.style.fontFamily,
        },
    
        palette: {
            mode: darkMode ? "dark" : "light",
    
            primary: {
                main: '#52050A',
                contrastText: '#E8E4DA',
            },
    
            secondary: {
                main: '#0E34A0',
                contrastText: '#E8E4DA',
            },
    
            background: {
                default: '#251605',
                paper: '#52050A',
            },
    
            text: {
                primary: '#E8E4DA',
                secondary: '#839791',
            },
    
            warning: {
                main: '#FCAB10',
            },
    
            divider: '#839791',
        },
    });

    return (
        <ThemeContext.Provider value={{ darkMode, setDarkMode }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {props.children}
            </ThemeProvider>
        </ThemeContext.Provider>
    )
}

// create a function to use the context
export function useThemeContext() {
    const context = useContext(ThemeContext)
    if (!context) {
        throw new Error('useThemeContext must be used within a ThemeContextProvider')
    }
    return context
}