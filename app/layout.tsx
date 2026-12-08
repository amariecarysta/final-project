import type { Metadata } from "next";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { ThemeContextProvider } from './themeContext';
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
                        {children}
                    </ThemeContextProvider>
                </AppRouterCacheProvider>
            </body>
        </html>
    )
}
