import type { Metadata } from "next";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { ThemeContextProvider } from './themeContext';
import { Box, Stack } from '@mui/material';
import Link from 'next/link';
import "./globals.css";

export const metadata: Metadata = {
    title: "Nightmare Wars",
    description: "Build your nightmare team and battle against the computer.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en">
            <body>
                <AppRouterCacheProvider>
                    <ThemeContextProvider>

                        <Box
                            component="nav"
                            sx={{
                                backgroundColor: '#52050A',
                                padding: 2,
                                borderBottom: '1px solid #839791',
                            }}
                        >
                            <Stack
                                direction="row"
                                spacing={{ xs: 2, md: 4 }}
                                sx={{
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    color: '#E8E4DA',
                                    fontWeight: 'bold',
                                    fontSize: { xs: '0.9rem', md: '1rem' },
                                    '& a': {
                                        color: 'inherit',
                                        textDecoration: 'none',
                                    },
                                    '& a:hover': {
                                        color: '#FCAB10',
                                    },
                                }}
                            >
                                <Link href="/">Home</Link>
                                <Link href="/battle">Battle</Link>
                                <Link href="/cards">Cards</Link>
                                <Link href="/how-to-play">How to Play</Link>
                            </Stack>
                        </Box>

                        {children}

                    </ThemeContextProvider>
                </AppRouterCacheProvider>
            </body>
        </html>
    )
}
