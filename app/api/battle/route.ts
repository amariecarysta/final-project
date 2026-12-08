import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { calculateBattle } from '@/lib/battle';

export async function POST(request: Request) {
    try {
        const { playerIds, enemyIds } = await request.json();

        // validate team sizes
        if (
            !Array.isArray(playerIds) ||
            !Array.isArray(enemyIds) ||
            playerIds.length !== 5 ||
            enemyIds.length !== 5
        ) {
            return NextResponse.json(
                { error: 'Each team must have five characters.' },
                { status: 400 }
            )
        }

        const allIds = [...playerIds, ...enemyIds];

        // validate character IDs
        if (!allIds.every((id) => Number.isInteger(id))) {
            return NextResponse.json(
                { error: 'Invalid character IDs.' },
                { status: 400 }
            )
        }

        // prevent duplicate characters
        if (new Set(allIds).size !== 10) {
            return NextResponse.json(
                { error: 'Duplicate characters are not allowed.' },
                { status: 400 }
            );
        }

        // retrieve character stats from Supabase
        const { data, error } = await supabase
            .from('characters')
            .select('*')
            .in('id', allIds);

        if (error || !data) {
            return NextResponse.json(
                { error: 'Unable to retrieve characters.' },
                { status: 500 }
            )
        }

        const playerTeam = data.filter((character) =>
            playerIds.includes(character.id)
        );

        const enemyTeam = data.filter((character) =>
            enemyIds.includes(character.id)
        );

        // verify all characters exist
        if (playerTeam.length !== 5 || enemyTeam.length !== 5) {
            return NextResponse.json(
                { error: 'Invalid team selection.' },
                { status: 400 }
            )
        }

        // validate character stats
        const validStats = data.every((character) =>
            [
                character.health,
                character.attack,
                character.defense,
                character.fear,
            ].every((stat) =>
                Number.isInteger(stat) && stat >= 1 && stat <= 100
            )
        )

        if (!validStats) {
            return NextResponse.json(
                { error: 'Invalid character stats.' },
                { status: 500 }
            )
        }

        // calculate battle results
        const result = calculateBattle(playerTeam, enemyTeam);

        return NextResponse.json(result);

    } catch {
        return NextResponse.json(
            { error: 'Unable to complete battle.' },
            { status: 500 }
        )
    }
}