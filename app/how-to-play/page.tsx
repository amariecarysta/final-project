'use client'

import { Box, Typography, Button } from '@mui/material';
import Link from 'next/link';

export default function HowToPlay() {

    const sectionStyle = {
        p: 3,
        mb: 3,
        border: '1px solid #839791',
        borderRadius: 3,
        backgroundColor: 'rgba(131, 151, 145, 0.08)',
    };

    const headingStyle = {
        color: '#FCAB10',
        fontWeight: 'bold',
        mb: 2,
    };

    return (
        <Box
            component="main"
            sx={{
                maxWidth: 900,
                mx: 'auto',
                p: 4,
                color: '#E8E4DA',
            }}
        >
            {/* Page Title */}
            <Typography
                variant="h3"
                sx={{
                    textAlign: 'center',
                    fontWeight: 'bold',
                    mb: 2,
                }}
            >
                How to Play
            </Typography>

            <Typography
                sx={{
                    textAlign: 'center',
                    color: '#839791',
                    fontSize: '1.2rem',
                    mb: 5,
                }}
            >
                Build your team. Face your fears.
            </Typography>

            {/* Game Objective */}
            <Box sx={sectionStyle}>
                <Typography variant="h5" sx={headingStyle}>
                    The Objective
                </Typography>

                <Typography>
                    Assemble a team of five characters from your
                    favorite horror video games and battle against
                    a randomly generated enemy team. Choose your
                    characters wisely, balance their strengths,
                    and see if your nightmares can claim victory.
                </Typography>
            </Box>

            {/* Team Selection */}
            <Box sx={sectionStyle}>
                <Typography variant="h5" sx={headingStyle}>
                    1. Build Your Team
                </Typography>

                <Typography component="ol" sx={{ pl: 3, lineHeight: 2 }}>
                    <li>Start a new battle.</li>
                    <li>Choose one of three randomly generated characters.</li>
                    <li>Repeat this process for five rounds.</li>
                    <li>Complete your team of five nightmares.</li>
                    <li>Reveal your randomly generated enemy team.</li>
                </Typography>

                <Typography sx={{ mt: 2, color: '#839791' }}>
                    Choose carefully! Previously offered characters
                    will not appear again during the same game.
                </Typography>
            </Box>

            {/* Character Stats */}
            <Box sx={sectionStyle}>
                <Typography variant="h5" sx={headingStyle}>
                    2. Understand Your Characters
                </Typography>

                <Typography sx={{ mb: 3 }}>
                    Every character has four unique stats that
                    influence the outcome of a battle.
                </Typography>

                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: '1fr 1fr',
                        },
                        gap: 3,
                    }}
                >
                    <Box>
                        <Typography variant="h6" sx={headingStyle}>
                            Health (HP)
                        </Typography>
                        <Typography>
                            Determines how much damage your team
                            can withstand.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" sx={headingStyle}>
                            Attack (ATK)
                        </Typography>
                        <Typography>
                            Determines how much base damage your
                            team can inflict.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" sx={headingStyle}>
                            Defense (DEF)
                        </Typography>
                        <Typography>
                            Reduces incoming damage by up to 50%.
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="h6" sx={headingStyle}>
                            Fear (FEAR)
                        </Typography>
                        <Typography>
                            Intimidates the opposing team and reduces
                            their attack power by up to 25%.
                        </Typography>
                    </Box>
                </Box>
            </Box>

            {/* Battle Mechanics */}
            <Box sx={sectionStyle}>
                <Typography variant="h5" sx={headingStyle}>
                    3. Enter the Battle
                </Typography>

                <Typography sx={{ mb: 2 }}>
                    Once both teams are ready, press FIGHT!
                    The battle is calculated instantly using
                    the combined stats of both teams.
                </Typography>

                <Typography sx={{ mb: 2 }}>
                    The team that inflicts the greater percentage
                    of damage to its opponent wins the battle.
                </Typography>

                <Typography>
                    Review your battle results to see how each
                    team's stats influenced the outcome.
                </Typography>
            </Box>

            {/* Luck and Critical Strikes */}
            <Box sx={sectionStyle}>
                <Typography variant="h5" sx={headingStyle}>
                    4. Expect the Unexpected
                </Typography>

                <Typography sx={{ mb: 2 }}>
                    Even the strongest nightmares aren't
                    guaranteed to win.
                </Typography>

                <Typography sx={{ mb: 2 }}>
                    <strong>Luck:</strong> Each team receives a
                    random damage modifier between -10% and +10%.
                </Typography>

                <Typography>
                    <strong>Critical Strikes:</strong> Each team
                    has a 10% chance of dealing 25% additional damage.
                </Typography>
            </Box>

            {/* Strategy */}
            <Box sx={sectionStyle}>
                <Typography variant="h5" sx={headingStyle}>
                    Survival Tips
                </Typography>

                <Typography component="ul" sx={{ pl: 3, lineHeight: 2 }}>
                    <li>Build a balanced team instead of focusing on one stat.</li>
                    <li>High fear can weaken powerful enemies.</li>
                    <li>Strong defense and health improve survivability.</li>
                    <li>Hover over or tap character images to learn about them.</li>
                    <li>Never underestimate the power of luck.</li>
                </Typography>
            </Box>

            {/* Navigation Buttons */}
            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: 2,
                    mt: 5,
                }}
            >
                <Button
                    component={Link}
                    href="/cards"
                    variant="outlined"
                    size="large"
                    sx={{
                        color: '#E8E4DA',
                        borderColor: '#839791',
                    }}
                >
                    Explore Characters
                </Button>

                <Button
                    component={Link}
                    href="/battle"
                    variant="contained"
                    size="large"
                    sx={{
                        backgroundColor: '#52050A',
                        color: '#E8E4DA',
                        '&:hover': {
                            backgroundColor: '#78080F',
                            boxShadow: '0 0 20px #52050A',
                        },
                    }}
                >
                    Start Battle
                </Button>
            </Box>
        </Box>
    )
}