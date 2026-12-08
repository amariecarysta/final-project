'use client'

import { Box, Typography, Button, Stack } from '@mui/material';
import Link from 'next/link';

export default function Home() {
    return (
        <Box
            component="main"
            sx={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                padding: 3,
            }}
        >
            <Typography
                variant="h1"
                sx={{
                    fontSize: { xs: '3rem', md: '5rem' },
                    fontWeight: 'bold',
                    letterSpacing: 4,
                    mb: 2,
                }}
            >
                NIGHTMARE WARS
            </Typography>

            <Typography
                variant="h6"
                color="text.secondary"
                sx={{ mb: 5 }}
            >
                Build your team. Face your fears.
            </Typography>

            <Stack spacing={2} sx={{ width: 250 }}>

                <Button
                    component={Link}
                    href="/battle"
                    variant="contained"
                    color="primary"
                    size="large"
                >
                    Play Now
                </Button>

                <Button
                    component={Link}
                    href="/how-to-play"
                    variant="outlined"
                    color="warning"
                    size="large"
                >
                    How to Play
                </Button>

            </Stack>
        </Box>
    )
}
