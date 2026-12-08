export interface TeamStats {
    health: number;
    attack: number;
    defense: number;
    fear: number;
}

export interface TeamBattleStats {
    stats: TeamStats;
    fearReduction: number;
    defenseReduction: number;
    effectiveAttack: number;
    luckMultiplier: number;
    criticalHit: boolean;
    damage: number;
    damagePercentage: number;
}

export interface BattleResult {
    winner: 'player' | 'enemy' | 'draw';
    player: TeamBattleStats;
    enemy: TeamBattleStats;
}