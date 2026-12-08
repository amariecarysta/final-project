'use client';

import { useState } from 'react';
import { Box, Card, CardContent, Typography } from '@mui/material';
import { Character } from '@/types/character';

interface CharacterCardProps {
    character: Character;
}

export default function CharacterCard({ character }: CharacterCardProps) {

    const [showDescription, setShowDescription] = useState(false);

    return (
        <Card
            sx={{
                backgroundColor: '#251605',
                color: '#E8E4DA',
                border: '2px solid #52050A',
                borderRadius: 3,
                overflow: 'hidden',
                height: '100%',
                transition: 'transform 0.3s, box-shadow 0.3s',

                '&:hover': {
                    transform: 'scale(1.03)',
                    boxShadow: '0 0 20px #52050A',
                },
            }}
        >
            {/* Character Image */}
            <Box
                component="button"
                type="button"
                aria-label={`Description of ${character.name}`}
                aria-expanded={showDescription}
                onClick={() => setShowDescription(!showDescription)}
                sx={{
                    position: 'relative',
                    height: 300,
                    width: '100%',
                    display: 'block',
                    padding: 0,
                    border: 0,
                    backgroundColor: '#251605',
                    cursor: 'pointer',
                    overflow: 'hidden',

                    '&:hover .description, &:focus-visible .description': {
                        opacity: 1,
                    },
                }}
            >
                <Box
                    component="img"
                    src={character.image_url}
                    alt={character.name}
                    sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        objectPosition: 'center',
                        padding: 2,
                        boxSizing: 'border-box',
                    }}
                />

                {/* Description Overlay */}
                <Box
                    component="span"
                    className="description"
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.85)',
                        color: '#E8E4DA',
                        opacity: showDescription ? 1 : 0,
                        transition: 'opacity 0.3s ease',
                        display: 'block',
                        padding: 3,
                        overflowY: 'auto',
                        textAlign: 'center',
                    }}
                >
                    <Typography component="span" variant="body2">
                        {character.description}
                    </Typography>
                </Box>
            </Box>

            <CardContent>

                {/* Character Name */}
                <Typography
                    variant="h5"
                    sx={{
                        fontWeight: 'bold',
                        textAlign: 'center',
                    }}
                >
                    {character.name}
                </Typography>

                {/* Game Name */}
                <Typography
                    variant="body2"
                    sx={{
                        textAlign: 'center',
                        color: '#839791',
                        mb: 2,
                    }}
                >
                    {character.game}
                </Typography>

                {/* Character Stats */}
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 2,
                        textAlign: 'center',
                        color: '#FCAB10',
                    }}
                >
                    <Typography>
                        HP: {character.health}
                    </Typography>

                    <Typography>
                        ATK: {character.attack}
                    </Typography>

                    <Typography>
                        DEF: {character.defense}
                    </Typography>

                    <Typography>
                        FEAR: {character.fear}
                    </Typography>
                </Box>

            </CardContent>
        </Card>
    )
}