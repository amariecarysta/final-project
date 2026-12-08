'use client'

import { useEffect, useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import CharacterCard from '@/components/CharacterCard';
import { Character } from '@/types/character';
import { BattleResult } from '@/types/battle';

export default function Battle() {

    const [characters, setCharacters] = useState<Character[]>([]);
    const [choices, setChoices] = useState<Character[]>([]);
    const [availableCharacters, setAvailableCharacters] = useState<Character[]>([]);
    const [gameStarted, setGameStarted] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [playerTeam, setPlayerTeam] = useState<Character[]>([]);
    const [enemyTeam, setEnemyTeam] = useState<Character[]>([]);
    const [battleResult, setBattleResult] = useState<BattleResult | null>(null);
    const [battling, setBattling] = useState(false);

    // fetch characters from the API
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

    // generate three random characters
    function generateChoices(pool: Character[]) {
        const remaining = [...pool];
        const randomChoices: Character[] = [];

        for (let i = 0; i < 3 && remaining.length > 0; i++) {
            const randomIndex = Math.floor(
                Math.random() * remaining.length
            )

            randomChoices.push(remaining[randomIndex]);
            remaining.splice(randomIndex, 1);
        }

        setChoices(randomChoices);
        setAvailableCharacters(remaining);
    }

    // start a new game
    function startGame() {
        setGameStarted(true);
        generateChoices(characters);
    }

    // add selected character to the player's team
    function selectCharacter(character: Character) {

        if (playerTeam.length >= 5) {
            return;
        }

        const updatedTeam = [...playerTeam, character];

        setPlayerTeam(updatedTeam);

        // generate the next round of choices
        if (updatedTeam.length < 5) {
            generateChoices(availableCharacters);
        } else {
            setChoices([]);
        }
    }

    // generate five random enemy characters
    function generateEnemyTeam() {
        const remaining = [...availableCharacters];
        const randomTeam: Character[] = [];

        for (let i = 0; i < 5 && remaining.length > 0; i++) {
            const randomIndex = Math.floor(
                Math.random() * remaining.length
            )

            randomTeam.push(remaining[randomIndex]);
            remaining.splice(randomIndex, 1);
        }

        setEnemyTeam(randomTeam);
    }

    // send both teams to the battle API
    async function fight() {
        if (battling || battleResult) {
            return;
        }

        setBattling(true);
        setError('');

        try {
            const response = await fetch('/api/battle', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    playerIds: playerTeam.map((character) => character.id),
                    enemyIds: enemyTeam.map((character) => character.id),
                }),
            })

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Battle failed.');
            }

            setBattleResult(data);

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'Unable to complete battle.'
            )
        } finally {
            setBattling(false);
        }
    }

    // reset the game
    function resetGame() {
        setPlayerTeam([]);
        setEnemyTeam([]);
        setChoices([]);
        setAvailableCharacters([]);
        setBattleResult(null);
        setBattling(false);
        setError('');
        setGameStarted(false);
    }

    return (
        <Box sx={{ padding: 4, textAlign: 'center' }}>

            {/* Page Title */}
            <Typography
                variant="h3"
                sx={{
                    color: '#E8E4DA',
                    fontWeight: 'bold',
                    mb: 4,
                }}
            >
                Nightmare Battle
            </Typography>

            {loading && (
                <Typography>Loading characters...</Typography>
            )}

            {error && (
                <Typography color="error">{error}</Typography>
            )}

            {/* Start Game */}
            {!gameStarted && !loading && !error && (
                <Button
                    variant="contained"
                    size="large"
                    onClick={startGame}
                    disabled={characters.length < 20}
                >
                    Start Battle
                </Button>
            )}

            {/* Character Selection */}
            {gameStarted && (
                <>
                    <Typography variant="h4" sx={{ mb: 2 }}>
                        {playerTeam.length < 5
                            ? 'Build Your Team'
                            : 'Your Team Is Ready!'}
                    </Typography>

                    {/* Current Round */}
                    {playerTeam.length < 5 && (
                        <>
                            <Typography
                                variant="h6"
                                sx={{ color: '#FCAB10', mb: 2 }}
                            >
                                Round {playerTeam.length + 1} of 5
                            </Typography>

                            <Typography
                                sx={{ color: '#839791', mb: 4 }}
                            >
                                Choose your next nightmare...
                            </Typography>

                            {/* Random Character Choices */}
                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: {
                                        xs: '1fr',
                                        sm: 'repeat(3, 1fr)',
                                    },
                                    gap: 3,
                                    maxWidth: 1000,
                                    margin: 'auto',
                                }}
                            >
                                {choices.map((character) => (
                                    <Box
                                        key={character.id}
                                        sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: 2,
                                        }}
                                    >
                                        <CharacterCard
                                            character={character}
                                        />

                                        <Button
                                            variant="contained"
                                            fullWidth
                                            onClick={() =>
                                                selectCharacter(character)
                                            }
                                        >
                                            Select Character
                                        </Button>
                                    </Box>
                                ))}
                            </Box>
                        </>
                    )}

                    {/* Player Team */}
                    <Typography
                        variant="h4"
                        sx={{
                            mt: 6,
                            mb: 3,
                            color: '#E8E4DA',
                        }}
                    >
                        Your Team ({playerTeam.length}/5)
                    </Typography>

                    {/* Player Team Grid */}
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: 'repeat(2, 1fr)',
                                md: 'repeat(5, 1fr)',
                            },
                            gap: 2,
                            maxWidth: 1200,
                            margin: 'auto',
                        }}
                    >
                        {Array.from({ length: 5 }, (_, index) => {
                            const character = playerTeam[index];

                            return character ? (
                                <CharacterCard
                                    key={index}
                                    character={character}
                                />
                            ) : (
                                <Box
                                    key={index}
                                    sx={{
                                        minHeight: 200,
                                        border: '2px dashed #839791',
                                        borderRadius: 3,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#839791',
                                    }}
                                >
                                    Empty Slot
                                </Box>
                            );
                        })}
                    </Box>
                    {/* Reveal Enemy Team */}
                    {playerTeam.length === 5 && enemyTeam.length === 0 && (
                        <Button
                            variant="contained"
                            size="large"
                            onClick={generateEnemyTeam}
                            sx={{
                                mt: 4,
                                backgroundColor: '#52050A',
                                color: '#E8E4DA',
                                '&:hover': {
                                    backgroundColor: '#78080F',
                                },
                            }}
                        >
                            Reveal Enemy Team
                        </Button>
                    )}

                    {/* Enemy Team */}
                    {enemyTeam.length === 5 && (
                        <>
                            <Typography
                                variant="h3"
                                sx={{
                                    mt: 5,
                                    mb: 5,
                                    color: '#FCAB10',
                                    fontWeight: 'bold',
                                }}
                            >
                                VS
                            </Typography>

                            <Typography
                                variant="h4"
                                sx={{
                                    mb: 3,
                                    color: '#E8E4DA',
                                }}
                            >
                                Enemy Team
                            </Typography>

                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: {
                                        xs: 'repeat(2, 1fr)',
                                        md: 'repeat(5, 1fr)',
                                    },
                                    gap: 2,
                                    maxWidth: 1200,
                                    margin: 'auto',
                                }}
                            >
                                {enemyTeam.map((character) => (
                                    <CharacterCard
                                        key={character.id}
                                        character={character}
                                    />
                                ))}
                            </Box>
                            {/* Fight Button */}
                            {!battleResult && (
                                <Button
                                    variant="contained"
                                    size="large"
                                    onClick={fight}
                                    disabled={battling}
                                    sx={{
                                        mt: 5,
                                        px: 8,
                                        py: 2,
                                        fontSize: '1.5rem',
                                        fontWeight: 'bold',
                                        backgroundColor: '#52050A',
                                        color: '#E8E4DA',
                                        '&:hover': {
                                            backgroundColor: '#78080F',
                                            boxShadow: '0 0 20px #52050A',
                                        },
                                    }}
                                >
                                    {battling ? 'Battling...' : 'FIGHT!'}
                                </Button>
                            )}
                            {/* Battle Result */}
                            {battleResult && (
                                <Box sx={{ mt: 5 }}>
                                    <Typography
                                        variant="h2"
                                        sx={{
                                            fontWeight: 'bold',
                                            color: battleResult.winner === 'player'
                                                ? '#FCAB10'
                                                : battleResult.winner === 'enemy'
                                                    ? '#E57373'
                                                    : '#E8E4DA',
                                        }}
                                    >
                                        {battleResult.winner === 'player'
                                            ? 'VICTORY!'
                                            : battleResult.winner === 'enemy'
                                                ? 'DEFEAT!'
                                                : 'DRAW!'}
                                    </Typography>

                                    {/* Combined Team Stats */}
                                    <Box
                                        sx={{
                                            mt: 4,
                                            p: 3,
                                            maxWidth: 700,
                                            mx: 'auto',
                                            border: '1px solid #839791',
                                            borderRadius: 3,
                                            backgroundColor: 'rgba(131, 151, 145, 0.08)',
                                        }}
                                    >
                                        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
                                            Team Comparison
                                        </Typography>

                                        <Box
                                            sx={{
                                                display: 'grid',
                                                gridTemplateColumns: '1fr 1fr 1fr',
                                                gap: 2,
                                                alignItems: 'center',
                                            }}
                                        >
                                            <Typography sx={{ fontWeight: 'bold' }}>
                                                Your Team
                                            </Typography>

                                            <Typography sx={{ color: '#839791' }}>
                                                Stat
                                            </Typography>

                                            <Typography sx={{ fontWeight: 'bold' }}>
                                                Enemy Team
                                            </Typography>

                                            {(['health', 'attack', 'defense', 'fear'] as const).map((stat) => {
                                                const playerValue = battleResult.player.stats[stat];
                                                const enemyValue = battleResult.enemy.stats[stat];

                                                return (
                                                    <Box key={stat} sx={{ display: 'contents' }}>
                                                        <Typography
                                                            sx={{
                                                                color: playerValue > enemyValue
                                                                    ? '#FCAB10'
                                                                    : '#E8E4DA',
                                                                fontWeight: 'bold',
                                                            }}
                                                        >
                                                            {playerValue}
                                                        </Typography>

                                                        <Typography
                                                            sx={{
                                                                textTransform: 'uppercase',
                                                                color: '#839791',
                                                            }}
                                                        >
                                                            {stat}
                                                        </Typography>

                                                        <Typography
                                                            sx={{
                                                                color: enemyValue > playerValue
                                                                    ? '#FCAB10'
                                                                    : '#E8E4DA',
                                                                fontWeight: 'bold',
                                                            }}
                                                        >
                                                            {enemyValue}
                                                        </Typography>
                                                    </Box>
                                                );
                                            })}
                                        </Box>
                                    </Box>

                                    {/* Battle Breakdown */}
                                    <Box
                                        sx={{
                                            mt: 3,
                                            p: 3,
                                            maxWidth: 700,
                                            mx: 'auto',
                                            border: '1px solid #839791',
                                            borderRadius: 3,
                                            backgroundColor: 'rgba(131, 151, 145, 0.08)',
                                        }}
                                    >
                                        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
                                            Battle Breakdown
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
                                            {/* Player Breakdown */}
                                            <Box>
                                                <Typography variant="h6" sx={{ color: '#FCAB10', mb: 2 }}>
                                                    Your Team
                                                </Typography>

                                                <Typography>
                                                    Attack lost to fear:
                                                    {' '}{(battleResult.player.fearReduction * 100).toFixed(1)}%
                                                </Typography>

                                                <Typography>
                                                    Damage blocked by enemy defense:
                                                    {' '}{(battleResult.player.defenseReduction * 100).toFixed(1)}%
                                                </Typography>

                                                <Typography>
                                                    Luck modifier:
                                                    {' '}{((battleResult.player.luckMultiplier - 1) * 100).toFixed(1)}%
                                                </Typography>

                                                <Typography>
                                                    Critical hit:
                                                    {' '}{battleResult.player.criticalHit ? 'Yes' : 'No'}
                                                </Typography>

                                                <Typography sx={{ mt: 2, fontWeight: 'bold' }}>
                                                    Enemy health damaged:
                                                    {' '}{battleResult.player.damagePercentage.toFixed(1)}%
                                                </Typography>
                                            </Box>

                                            {/* Enemy Breakdown */}
                                            <Box>
                                                <Typography variant="h6" sx={{ color: '#E57373', mb: 2 }}>
                                                    Enemy Team
                                                </Typography>

                                                <Typography>
                                                    Attack lost to fear:
                                                    {' '}{(battleResult.enemy.fearReduction * 100).toFixed(1)}%
                                                </Typography>

                                                <Typography>
                                                    Damage blocked by your defense:
                                                    {' '}{(battleResult.enemy.defenseReduction * 100).toFixed(1)}%
                                                </Typography>

                                                <Typography>
                                                    Luck modifier:
                                                    {' '}{((battleResult.enemy.luckMultiplier - 1) * 100).toFixed(1)}%
                                                </Typography>

                                                <Typography>
                                                    Critical hit:
                                                    {' '}{battleResult.enemy.criticalHit ? 'Yes' : 'No'}
                                                </Typography>

                                                <Typography sx={{ mt: 2, fontWeight: 'bold' }}>
                                                    Player health damaged:
                                                    {' '}{battleResult.enemy.damagePercentage.toFixed(1)}%
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Box>

                                    <Typography sx={{ mt: 2 }}>
                                        Damage Inflicted: {battleResult.player.damage.toFixed(1)}
                                    </Typography>

                                    <Typography>
                                        Damage Received: {battleResult.enemy.damage.toFixed(1)}
                                    </Typography>

                                    {battleResult.player.criticalHit && (
                                        <Typography
                                            variant="h5"
                                            sx={{ color: '#FCAB10', mt: 2 }}
                                        >
                                            CRITICAL STRIKE! +25% DAMAGE
                                        </Typography>
                                    )}

                                    {battleResult.enemy.criticalHit && (
                                        <Typography
                                            variant="h5"
                                            sx={{ color: '#E57373', mt: 2 }}
                                        >
                                            ENEMY CRITICAL STRIKE!
                                        </Typography>
                                    )}

                                    <Button
                                        variant="contained"
                                        size="large"
                                        onClick={resetGame}
                                        sx={{
                                            mt: 4,
                                            px: 6,
                                            py: 1.5,
                                            fontSize: '1.2rem',
                                            fontWeight: 'bold',
                                            backgroundColor: '#52050A',
                                            color: '#E8E4DA',
                                            '&:hover': {
                                                backgroundColor: '#78080F',
                                                boxShadow: '0 0 20px #52050A',
                                            },
                                        }}
                                    >
                                        Play Again
                                    </Button>
                                </Box>
                            )}
                        </>
                    )}
                </>
            )}
        </Box>


    )
}
