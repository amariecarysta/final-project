import { Character } from '@/types/character';
import {TeamStats, TeamBattleStats,BattleResult} from '@/types/battle';

// calculate combined team stats
function calculateTeamStats(team: Character[]): TeamStats {
    return team.reduce(
        (total, character) => ({
            health: total.health + character.health,
            attack: total.attack + character.attack,
            defense: total.defense + character.defense,
            fear: total.fear + character.fear,
        }),
        {
            health: 0,
            attack: 0,
            defense: 0,
            fear: 0,
        }
    )
}

// calculate damage against opposing team
function calculateDamage(
    attacker: TeamStats,
    defender: TeamStats
): TeamBattleStats {

    // fear reduces the attacker's attack
    const fearReduction = (defender.fear / 500) * 0.25;

    // defense reduces incoming damage
    const defenseReduction = defender.defense / 1000;

    // calculate attack after fear reduction
    const effectiveAttack =
        attacker.attack * (1 - fearReduction);

    // random multiplier between 0.90 and 1.10
    const luckMultiplier = 0.9 + Math.random() * 0.2;

    // 10% chance of a critical hit
    const criticalHit = Math.random() < 0.1;

    // critical hits deal 25% extra damage
    const criticalMultiplier = criticalHit ? 1.25 : 1;

    // calculate final damage
    const damage =
        effectiveAttack *
        (1 - defenseReduction) *
        luckMultiplier *
        criticalMultiplier;

    // calculate percentage of enemy health damaged
    const damagePercentage = (damage / defender.health) * 100;

    return {
        stats: attacker,
        fearReduction,
        defenseReduction,
        effectiveAttack,
        luckMultiplier,
        criticalHit,
        damage,
        damagePercentage,
    }
}

// determine the battle winner
export function calculateBattle(
    playerTeam: Character[],
    enemyTeam: Character[]
): BattleResult {

    const playerStats = calculateTeamStats(playerTeam);
    const enemyStats = calculateTeamStats(enemyTeam);

    const player = calculateDamage(playerStats, enemyStats);
    const enemy = calculateDamage(enemyStats, playerStats);

    let winner: BattleResult['winner'] = 'draw';

    if (player.damagePercentage > enemy.damagePercentage) {
        winner = 'player';
    } else if (enemy.damagePercentage > player.damagePercentage) {
        winner = 'enemy';
    }

    return { winner, player, enemy, }
}