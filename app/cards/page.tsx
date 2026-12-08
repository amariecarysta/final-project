'use client'

import { useEffect, useState } from 'react';
import { Box, Typography, TextField } from '@mui/material';
import CharacterCard from '@/components/CharacterCard';
import { Character } from '@/types/character';

export default function CardsPage() {

    const [characters, setCharacters] = useState<Character[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // fetch characters from internal API
    useEffect(() => {
        async function fetchCharacters() {
            try {
                const response = await fetch('/api/characters');

                if (!response.ok) {
                    throw new Error('Failed to load characters');
                }

                const data = await response.json();
                setCharacters(data);
            } catch {
                setError('Unable to load characters.');
            } finally {
                setLoading(false);
            }
        }

        fetchCharacters();
    }, []);

    // filter characters by name
    const filteredCharacters = characters.filter((character) =>
        character.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <Box sx={{ padding: 4 }}>

            {/* Page Title */}
            <Typography
                variant="h3"
                sx={{
                    textAlign: 'center',
                    fontWeight: 'bold',
                    color: '#E8E4DA',
                    mb: 4,
                }}
            >
                Nightmare Collection
            </Typography>

            {/* Search Bar */}
            <TextField
                label="Search characters"
                variant="outlined"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                fullWidth
                sx={{
                    mb: 4,

                    '& .MuiInputLabel-root': {
                        color: '#839791',
                    },

                    '& .MuiInputLabel-root.Mui-focused': {
                        color: '#FCAB10',
                    },

                    '& .MuiOutlinedInput-root': {
                        color: '#E8E4DA',

                        '& fieldset': {
                            borderColor: '#839791',
                        },

                        '&:hover fieldset': {
                            borderColor: '#E8E4DA',
                        },

                        '&.Mui-focused fieldset': {
                            borderColor: '#FCAB10',
                        },
                    },
                }}
            />

            {/* Loading Message */}
            {loading && (
                <Typography>Loading characters...</Typography>
            )}

            {/* Error Message */}
            {error && (
                <Typography color="error">{error}</Typography>
            )}

            {/* No Search Results */}
            {!loading && !error && filteredCharacters.length === 0 && (
                <Typography>No characters found.</Typography>
            )}

            {/* Character Grid */}
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, 1fr)',
                        md: 'repeat(3, 1fr)',
                        lg: 'repeat(4, 1fr)',
                        xl: 'repeat(5, 1fr)',
                    },
                    gap: 3,
                }}
            >
                {filteredCharacters.map((character) => (
                    <CharacterCard
                        key={character.id}
                        character={character}
                    />
                ))}
            </Box>

        </Box>
    )
}