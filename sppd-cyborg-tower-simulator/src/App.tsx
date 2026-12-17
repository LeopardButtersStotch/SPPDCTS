/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"Do not steal this game. All rights reserved for owner. Copying is prohibited"

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Ghost,
  Fish,
  Wrench,
  Zap, 
  Target, 
  ShieldAlert, 
  Play, 
  RotateCcw, 
  Cpu, 
  Activity,
  Trophy,
  Heart,
  Skull,
  Mountain,
  Snowflake,
  PawPrint,
  Flame,
  Moon,
  Sword,
  ShieldX,
  Beef,
  ShoppingCart,
  TrendingUp,
  HardDrive,
  Hammer,
  ShieldCheck,
  Shield,
  Bomb,
  Bug,
  Crosshair,
  Bot,
  Copy,
  Square,
  Music,
  Disc,
  DiscAlbum,
  Dog,
  Trash2,
  Unplug,
  Star,
  Sparkles,
  Crown,
  Languages,
  Volume2,
  VolumeX,
  Video,
  Download,
  CheckCircle2,
  Sliders
} from 'lucide-react';
import { renderGameToCanvas, RenderGameState } from './utils/recordCanvasRenderer';

// --- Types ---
type Language = 'en' | 'es' | 'fr' | 'de' | 'zh';

const TRANSLATIONS: Record<Language, any> = {
  en: {
    title: "Cyborg Simulator",
    sector: "Sector",
    wave: "Wave",
    sciFiTheme: "SCI-FI THEME",
    coreMetrics: "Core Metrics",
    integrity: "Integrity",
    dataCorrupted: "Data Corrupted",
    energyCost: "Energy Cost",
    rampUpRate: "Ramp-up Rate",
    simulationUtility: "Simulation Utility",
    tacticalShop: "Tactical Shop",
    intelligenceDatabase: "Intelligence Database",
    resetArena: "Reset Arena",
    initiateSequence: "Initiate Defensive Sequence",
    simulationTerminated: "Simulation Terminated",
    rebootSystem: "Reboot System",
    sectorClear: "SECTOR CLEAR",
    protocolsUnlocked: "Advanced Tactical Protocols Unlocked",
    bossIntegrity: "Boss Integrity",
    chargingAoe: "Charging AOE...",
    flameOfUdun: "Flame of Udûn...",
    stunned: "STUNNED",
    returnToArena: "Return to Arena",
    authorizedOnly: "Authorized Personnel Only // Tactical Data Stream",
    availableData: "Available Data",
    weaponOverclock: "Weapon Overclock",
    weaponOverclockDesc: "Increases base tower damage by +1. Essential for high-wave penetration.",
    reinforcedChassis: "Reinforced Chassis",
    reinforcedChassisDesc: "Increases Cyborg Tower maximum HP by +5.",
    energyMatrix: "Energy Matrix expansion",
    energyMatrixDesc: "Increases maximum Energy capacity by +1 unit.",
    level: "Level",
    max: "Max",
    vitalityClass: "Vitality Class",
    locomotion: "Locomotion",
    threatLevel: "Threat Level",
    finalScore: "Final Score",
    sectorDepth: "Sector Depth",
    reinitialize: "Re-Initialize",
    simulationSettings: "Simulation Settings",
    manualOverride: "Manual Override",
    addEnemySwarm: "Add Enemy Swarm",
    spawnSectorGuardian: "Spawn Sector Guardian",
    energyReserves: "Energy Reserves",
    simulationTime: "Simulation Time",
    mute: "Mute",
    unmute: "Unmute",
    audioSettings: "Audio Settings",
    threatDatabase: "Threat Database",
    enemyIntel: "Enemy Intelligence & Tactical Analysis",
    selectEnhancement: "Select an enhancement to specialize your profile",
    cyborg: "Cyborg",
    puncher: "Puncher",
    shield: "Shield",
    landmine: "Landmine",
    cannon: "Cannon",
    hyperFrequency: "Hyper-Frequency",
    hyperFrequencyDesc: "Increases attack speed ceiling by 20% when targeting tanks.",
    neuralLink: "Neural Link",
    neuralLinkDesc: "Mind Control duration extended by 1.5s on death rattle.",
    titaniumPlating: "Titanium Plating",
    titaniumPlatingDesc: "Locked: Sector 10 required.",
    tutorialWelcome: "Welcome to Cyborg Simulator",
    tutorialWelcomeDesc: "Guardian, the sector is under siege. You are our last line of defense against the corruption.",
    tutorialEnergy: "Energy Management",
    tutorialEnergyDesc: "Energy (bottom left) regenerates over time. Use it to deploy tactical units onto the arena.",
    tutorialPlacement: "Defensive Grid",
    tutorialPlacementDesc: "Click anywhere on the blue grid (left side) to place your selected tower. Each tower has unique costs and abilities.",
    tutorialTowers: "Unit Specialization",
    tutorialTowersDesc: "Switch between Cyborgs (DPS), Punchers (Melee), Shields (Tank), and Landmines (Burst) to counter different threats.",
    tutorialShop: "Tactical Enhancements",
    tutorialShopDesc: "Use scores from destroyed hostiles to buy permanent upgrades in the Tactical Shop.",
    tutorialFinish: "Operational Readiness",
    tutorialFinishDesc: "Hostile swarms are approaching. Initiate the sequence when you are ready. Good luck.",
    nextStep: "Next Step",
    closeTutorial: "Understood",
    difficulty: "Difficulty",
    combatMode: "Combat Mode",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    impossible: "Impossible",
    easyBadge: "RECRUIT",
    mediumBadge: "OPERATIVE",
    hardBadge: "VETERAN",
    impossibleBadge: "CYBORG HELL",
    easyDesc: "Reinforced 15 HP base, rapid +33% energy recharge, +25% score bonus, and softer hostiles.",
    mediumDesc: "Standard balanced simulation. Calibrated hostile endurance and 1.0s energy recharge.",
    hardDesc: "Hardened hostiles (+40% HP, +15% SPD), 7 base HP, accelerated spawns, and +50% score boost.",
    impossibleDesc: "Brutal nightmare: 2x hostile HP, +35% movement speed, 5 base HP, rapid swarms, and +150% score.",
    modeModifiers: "Mode Modifiers",
    hostileHp: "Hostile Vitality",
    hostileSpeed: "Hostile Velocity",
    energyRate: "Energy Charge",
    scoreMultiplier: "Score Multiplier",
    modeActive: "Protocol Active",
    switchDifficulty: "Switch Mode",
    selectProtocolPrompt: "Select Combat Protocol",
    protocolDesc: "Calibrate operational parameters before initiating defensive deployment",
    recordRun: "Record Run",
    recordingActive: "Recording Active",
    stopAndDownload: "Stop & Download MP4",
    recordGameplay: "Record Gameplay (.MP4)",
    recordingSaved: "Gameplay recorded! Downloading MP4...",
    recordingStarted: "Recording started! Capturing gameplay to MP4...",
    recordTime: "REC",
    downloadMp4: "Download MP4",
    downloadAgain: "Download Again",
    runRecordedNotice: "Gameplay Recording Ready",
    downloadOst: "Download OST (.MP3)",
    downloadOstTooltip: "Download official background soundtrack: 'The Traveler' (192kbps MP3)",
    downloadingOst: "Downloading OST MP3...",
    ostDownloaded: "Soundtrack downloaded! (The Traveler.mp3)",
    ostBadge: "192 KBPS MP3",
    perkPoints: "Perk Points",
    perksTerminal: "Perk Terminal",
    aegisMegaBarrier: "Aegis Mega-Barrier",
    aegisMegaBarrierDesc: "Colossal quantum fortification with 2,500 HP (over 6x regular Shield HP).",
    gravitationalSingularity: "Singularity",
    gravitationalSingularityDesc: "Radiates 50 continuous DWA (Damage While Alive) to all nearby hostiles, vastly out-damaging Puncher.",
    subatomicShockwave: "EMP Shockwave",
    subatomicShockwaveDesc: "Instantly kills all cockroaches, heavily impacts non-boss tanks (75% HP + 5s stun), and chips Bosses.",
    perkCost: "Cost",
    ppEarned: "Perk Points Earned",
    deployPerk: "Deploy",
    detonateShockwave: "Detonate",
    notEnoughPP: "Not enough Perk Points! Clear sectors to earn PP.",
    megaBoss: "Mega Boss",
    megaBossWall: "Fortress Wall",
    megaBossIntegrity: "Mega Boss Wall Integrity",
    spawnMegaBoss: "Spawn Mega Boss (Sector 10)",
    megaBossAwakened: "MEGA BOSS AWAKENED - APOCALYPSE PROTOCOL!",
    wallBreach: "WALL BREACH DETECTED!",
    megaBossClass: "NEW CLASS: MEGA BOSS",
    megaBossDesc: "Spawns every 10 sectors. Starts as an idle fortified wall with significantly higher HP than normal bosses.",
    jumpToSector10: "Jump to Sector 10 (Boss Wave)",
    megaBossDecimated: "MEGA BOSS DECIMATED!",
    spawnMaoZedong: "Spawn Mao Zedong (Boss)",
    maoZedong: "Mao Zedong",
    communist: "Communist",
    summonCommunist: "Summoning Communist Vanguard...",
  },
  es: {
    title: "Simulador de Cyborgs",
    sector: "Sector",
    wave: "Oleada",
    sciFiTheme: "TEMA CIENCIA FICCIÓN",
    coreMetrics: "Métricas del Núcleo",
    integrity: "Integridad",
    dataCorrupted: "Datos Corruptos",
    energyCost: "Coste de Energía",
    rampUpRate: "Tasa de Aceleración",
    simulationUtility: "Utilidad de Simulación",
    tacticalShop: "Tienda Táctica",
    intelligenceDatabase: "Base de Datos de Inteligencia",
    resetArena: "Reiniciar Arena",
    initiateSequence: "Iniciar Secuencia Defensiva",
    simulationTerminated: "Simulación Terminada",
    rebootSystem: "Reiniciar Sistema",
    sectorClear: "SECTOR COMPLETADO",
    protocolsUnlocked: "Protocolos Tácticos Avanzados Desbloqueados",
    bossIntegrity: "Integridad del Jefe",
    chargingAoe: "Cargando AOE...",
    flameOfUdun: "Llama de Udûn...",
    stunned: "ATURDIDO",
    returnToArena: "Volver a la Arena",
    authorizedOnly: "Solo Personal Autorizado // Flujo de Datos Tácticos",
    availableData: "Datos Disponibles",
    weaponOverclock: "Overclock de Arma",
    weaponOverclockDesc: "Aumenta el daño base de la torre en +1. Esencial para oleadas altas.",
    reinforcedChassis: "Chasis Reforzado",
    reinforcedChassisDesc: "Aumenta la vida máxima de la torre Cyborg en +5.",
    energyMatrix: "Expansión de Matriz de Energía",
    energyMatrixDesc: "Aumenta la capacidad máxima de energía en +1 unidad.",
    level: "Nivel",
    max: "Máx",
    vitalityClass: "Clase de Vitalidad",
    locomotion: "Locomoción",
    threatLevel: "Nivel de Amenaza",
    finalScore: "Puntuación Final",
    sectorDepth: "Profundidad del Sector",
    reinitialize: "Reinicializar",
    simulationSettings: "Ajustes de Simulación",
    manualOverride: "Anulación Manual",
    addEnemySwarm: "Añadir Enjambre",
    spawnSectorGuardian: "Invocar Guardián",
    threatDatabase: "Base de Datos de Amenazas",
    enemyIntel: "Inteligencia Enemiga y Análisis Táctico",
    selectEnhancement: "Selecciona una mejora para especializar tu perfil",
    energyReserves: "Reservas de Energía",
    simulationTime: "Tiempo de Simulación",
    cyborg: "Cyborg",
    puncher: "Golpeador",
    shield: "Escudo",
    landmine: "Mina",
    cannon: "Cañón",
    hyperFrequency: "Hiperfrecuencia",
    hyperFrequencyDesc: "Aumenta la velocidad de ataque en un 20% contra tanques.",
    neuralLink: "Enlace Neuronal",
    neuralLinkDesc: "Duración del Control Mental extendida 1.5s al morir.",
    titaniumPlating: "Blindaje de Titanio",
    titaniumPlatingDesc: "Bloqueado: Requiere Sector 10.",
    tutorialWelcome: "Bienvenido al Simulador de Cyborgs",
    tutorialWelcomeDesc: "Guardián, el sector está bajo asedio. Eres nuestra última línea de defensa contra la corrupción.",
    tutorialEnergy: "Gestión de Energía",
    tutorialEnergyDesc: "La energía (abajo a la izquierda) se regenera con el tiempo. Úsala para desplegar unidades tácticas en la arena.",
    tutorialPlacement: "Red Defensiva",
    tutorialPlacementDesc: "Haz clic en cualquier lugar de la cuadrícula azul (lado izquierdo) para colocar tu torre seleccionada. Cada torre tiene costes y habilidades únicos.",
    tutorialTowers: "Especialización de Unidades",
    tutorialTowersDesc: "Cambia entre Cyborgs (DPS), Golpeadores (Melee), Escudos (Tanque) y Minas (Explosión) para contrarrestar diferentes amenazas.",
    tutorialShop: "Mejoras Tácticas",
    tutorialShopDesc: "Usa las puntuaciones de los hostiles destruidos para comprar mejoras permanentes en la Tienda Táctica.",
    tutorialFinish: "Preparación Operativa",
    tutorialFinishDesc: "Se acercan enjambres hostiles. Inicia la secuencia cuando estés listo. Buena suerte.",
    nextStep: "Siguiente Paso",
    closeTutorial: "Entendido",
    difficulty: "Dificultad",
    combatMode: "Modo de Combate",
    easy: "Fácil",
    medium: "Medio",
    hard: "Difícil",
    impossible: "Imposible",
    easyBadge: "RECLUTA",
    mediumBadge: "OPERATIVO",
    hardBadge: "VETERANO",
    impossibleBadge: "INFIERNO CYBORG",
    easyDesc: "Base reforzada con 15 PV, recarga de energía +33% rápida, +25% puntuación y hostiles más suaves.",
    mediumDesc: "Simulación estándar equilibrada. Resistencia calibrada de hostiles y recarga a 1.0s.",
    hardDesc: "Hostiles endurecidos (+40% PV, +15% VEL), 7 PV de base, oleadas aceleradas y +50% puntuación.",
    impossibleDesc: "Pesadilla implacable: 2x PV hostil, +35% velocidad, 5 PV de base, enjambres continuos y +150% puntuación.",
    modeModifiers: "Modificadores de Modo",
    hostileHp: "Vitalidad Hostil",
    hostileSpeed: "Velocidad Hostil",
    energyRate: "Carga de Energía",
    scoreMultiplier: "Multiplicador de Puntuación",
    modeActive: "Protocolo Activo",
    switchDifficulty: "Cambiar Modo",
    selectProtocolPrompt: "Seleccionar Protocolo de Combate",
    protocolDesc: "Calibra los parámetros operativos antes de iniciar el despliegue defensivo",
    recordRun: "Grabar Partida",
    recordingActive: "Grabando Partida",
    stopAndDownload: "Detener y Descargar MP4",
    recordGameplay: "Grabar Partida (.MP4)",
    recordingSaved: "¡Partida grabada! Descargando MP4...",
    recordingStarted: "¡Grabación iniciada! Capturando partida a MP4...",
    recordTime: "REC",
    downloadMp4: "Descargar MP4",
    downloadAgain: "Descargar de Nuevo",
    runRecordedNotice: "Grabación de Partida Lista",
    downloadOst: "Descargar BSO (.MP3)",
    downloadOstTooltip: "Descargar banda sonora de fondo: 'The Traveler' (192kbps MP3)",
    downloadingOst: "Descargando BSO MP3...",
    ostDownloaded: "¡Banda sonora descargada! (The Traveler.mp3)",
    ostBadge: "192 KBPS MP3",
    perkPoints: "Puntos de Ventaja",
    perksTerminal: "Terminal de Ventajas",
    aegisMegaBarrier: "Mega-Barrera Égida",
    aegisMegaBarrierDesc: "Fortificación cuántica colosal con 2,500 HP (más de 6 veces la salud del Escudo).",
    gravitationalSingularity: "Singularidad",
    gravitationalSingularityDesc: "Inflige 50 DWA (daño mientras esté viva) continuo en área, superando con creces al Golpeador.",
    subatomicShockwave: "Onda de Choque EMP",
    subatomicShockwaveDesc: "Elimina al instante todas las cucarachas, devasta tanques no-jefes (75% HP + 5s stun) y desgasta jefes.",
    perkCost: "Coste",
    ppEarned: "Puntos de Ventaja Ganados",
    deployPerk: "Desplegar",
    detonateShockwave: "Detonar",
    notEnoughPP: "¡Puntos insuficientes! Supera sectores para ganar PP.",
    megaBoss: "Mega Jefe",
    megaBossWall: "Muro de Fortaleza",
    megaBossIntegrity: "Integridad del Muro Mega Jefe",
    spawnMegaBoss: "Invocar Mega Jefe (Sector 10)",
    megaBossAwakened: "¡MEGA JEFE DESPERTADO - PROTOCOLO APOCALIPSIS!",
    wallBreach: "¡BRECHA EN EL MURO DETECTADA!",
    megaBossClass: "NUEVA CLASE: MEGA JEFE",
    megaBossDesc: "Aparece cada 10 sectores. Comienza como un muro inmóvil fortificado con mucha más salud que los jefes normales.",
    jumpToSector10: "Saltar al Sector 10 (Ola de Jefe)",
    megaBossDecimated: "¡MEGA JEFE DESTRUIDO!",
    spawnMaoZedong: "Invocar Mao Zedong (Jefe)",
    maoZedong: "Mao Zedong",
    communist: "Comunista",
    summonCommunist: "Convocando Vanguardia Comunista...",
  },
  fr: {
    title: "Simulateur de Cyborg",
    sector: "Secteur",
    wave: "Vague",
    sciFiTheme: "THÈME SCI-FI",
    coreMetrics: "Mesures de Base",
    integrity: "Intégrité",
    dataCorrupted: "Données Corrompues",
    energyCost: "Coût Énergétique",
    rampUpRate: "Taux de Montée",
    simulationUtility: "Utilitaire de Simulation",
    tacticalShop: "Boutique Tactique",
    intelligenceDatabase: "Base de Données d'Intelligence",
    resetArena: "Réinitialiser l'Arène",
    initiateSequence: "Lancer la Séquence Défensive",
    simulationTerminated: "Simulation Terminée",
    rebootSystem: "Redémarrer le Système",
    sectorClear: "SECTEUR TERMINÉ",
    protocolsUnlocked: "Protocoles Tactiques Avancés Débloqués",
    bossIntegrity: "Intégrité du Boss",
    chargingAoe: "Chargement AOE...",
    flameOfUdun: "Flamme d'Udûn...",
    stunned: "ÉTOURDI",
    returnToArena: "Retour à l'Arène",
    authorizedOnly: "Personnel Autorisé Uniquement // Flux de Données Tactiques",
    availableData: "Données Disponibles",
    weaponOverclock: "Surcadençage d'Arme",
    weaponOverclockDesc: "Augmente les dégâts de base de la tour de +1. Essentiel pour les vagues élevées.",
    reinforcedChassis: "Châssis Renforcé",
    reinforcedChassisDesc: "Augmente les PV max de la tour Cyborg de +5.",
    energyMatrix: "Expansion de Matrice d'Énergie",
    energyMatrixDesc: "Augmente la capacité d'énergie maximale de +1 unité.",
    level: "Niveau",
    max: "Max",
    vitalityClass: "Classe de Vitalité",
    locomotion: "Locomotion",
    threatLevel: "Niveau de Menace",
    finalScore: "Score Final",
    sectorDepth: "Profondeur du Secteur",
    reinitialize: "Réinitialiser",
    simulationSettings: "Paramètres de Simulation",
    manualOverride: "Commande Manuelle",
    addEnemySwarm: "Ajouter un Essaim",
    spawnSectorGuardian: "Invoquer le Gardien",
    threatDatabase: "Base de Données des Menaces",
    enemyIntel: "Intelligence Ennemie & Analyse Tactique",
    selectEnhancement: "Sélectionnez une amélioration pour spécialiser votre profil",
    energyReserves: "Réserves d'Énergie",
    simulationTime: "Temps de Simulation",
    cyborg: "Cyborg",
    puncher: "Frappeur",
    shield: "Bouclier",
    landmine: "Mine",
    cannon: "Canon",
    hyperFrequency: "Hyper-Fréquence",
    hyperFrequencyDesc: "Augmente la vitesse d'attaque de 20% contre les tanks.",
    neuralLink: "Lien Neural",
    neuralLinkDesc: "Durée du contrôle mental prolongée de 1,5 s à la mort.",
    titaniumPlating: "Placage en Titane",
    titaniumPlatingDesc: "Verrouillé : Secteur 10 requis.",
    tutorialWelcome: "Bienvenue dans le Simulateur de Cyborg",
    tutorialWelcomeDesc: "Gardien, le secteur est assiégé. Vous êtes notre dernière ligne de défense contre la corruption.",
    tutorialEnergy: "Gestion de l'Énergie",
    tutorialEnergyDesc: "L'énergie (en bas à gauche) se régénère avec le temps. Utilisez-la pour déployer des unités tactiques dans l'arène.",
    tutorialPlacement: "Grille Défensive",
    tutorialPlacementDesc: "Cliquez n'importe où sur la grille bleue (côté gauche) pour placer votre tour sélectionnée. Chaque tour a des coûts et des capacités uniques.",
    tutorialTowers: "Spécialisation des Unités",
    tutorialTowersDesc: "Basculez entre Cyborgs (DPS), Frappeurs (Mêlée), Boucliers (Tank) et Mines (Explosion) pour contrer différentes menaces.",
    tutorialShop: "Améliorations Tactiques",
    tutorialShopDesc: "Utilisez les scores des hostiles détruits pour acheter des améliorations permanentes dans la boutique tactique.",
    tutorialFinish: "Préparation Opérationnelle",
    tutorialFinishDesc: "Des essaims hostiles approchent. Lancez la séquence quand vous êtes prêt. Bonne chance.",
    nextStep: "Étape Suivante",
    closeTutorial: "Compris",
    difficulty: "Difficulté",
    combatMode: "Mode de Combat",
    easy: "Facile",
    medium: "Moyen",
    hard: "Difficile",
    impossible: "Impossible",
    easyBadge: "RECRUE",
    mediumBadge: "OPÉRATEUR",
    hardBadge: "VÉTÉRAN",
    impossibleBadge: "ENFER CYBORG",
    easyDesc: "Base renforcée de 15 PV, recharge d'énergie +33% rapide, bonus de score et hostiles adoucis.",
    mediumDesc: "Simulation standard équilibrée. Endurance calibrée des hostiles et recharge à 1.0s.",
    hardDesc: "Hostiles renforcés (+40% PV, +15% VIT), 7 PV de base, vagues accélérées et +50% de score.",
    impossibleDesc: "Cauchemar impitoyable : PV hostiles x2, +35% de vitesse, 5 PV de base et +150% de score.",
    modeModifiers: "Modificateurs de Mode",
    hostileHp: "Vitalité Hostile",
    hostileSpeed: "Vélocité Hostile",
    energyRate: "Charge d'Énergie",
    scoreMultiplier: "Multiplicateur de Score",
    modeActive: "Protocole Actif",
    switchDifficulty: "Changer de Mode",
    selectProtocolPrompt: "Sélectionner le Protocole de Combat",
    protocolDesc: "Calibrez les paramètres opérationnels avant d'initialiser le déploiement défensif",
    recordRun: "Enregistrer",
    recordingActive: "Enregistrement en cours",
    stopAndDownload: "Arrêter & Télécharger MP4",
    recordGameplay: "Enregistrer la Partie (.MP4)",
    recordingSaved: "Partie enregistrée ! Téléchargement MP4...",
    recordingStarted: "Enregistrement démarré ! Capture vers MP4...",
    recordTime: "REC",
    downloadMp4: "Télécharger MP4",
    downloadAgain: "Télécharger à Nouveau",
    runRecordedNotice: "Enregistrement de la Partie Prêt",
    downloadOst: "Télécharger l'OST (.MP3)",
    downloadOstTooltip: "Télécharger la bande originale : 'The Traveler' (192kbps MP3)",
    downloadingOst: "Téléchargement de l'OST MP3...",
    ostDownloaded: "Bande originale téléchargée ! (The Traveler.mp3)",
    ostBadge: "192 KBPS MP3",
    perkPoints: "Points d'Atout",
    perksTerminal: "Terminal d'Atouts",
    aegisMegaBarrier: "Méga-Barrière Égide",
    aegisMegaBarrierDesc: "Fortification quantique colossale de 2 500 PV (plus de 6x la vie du Bouclier).",
    gravitationalSingularity: "Singularité",
    gravitationalSingularityDesc: "Inflige 50 DWA (dégâts tant qu'en vie) de zone continus, surclassant largement le Frappeur.",
    subatomicShockwave: "Onde de Choc EMP",
    subatomicShockwaveDesc: "Annihile instantanément tous les cafards, pulvérise les tanks hors-boss (75% PV + 5s étourdissement) et ébrèche les boss.",
    perkCost: "Coût",
    ppEarned: "Points d'Atout Gagnés",
    deployPerk: "Déployer",
    detonateShockwave: "Déclencher",
    notEnoughPP: "Points d'atout insuffisants ! Terminez des secteurs pour en gagner.",
    megaBoss: "Méga Boss",
    megaBossWall: "Mur de Forteresse",
    megaBossIntegrity: "Intégrité du Mur Méga Boss",
    spawnMegaBoss: "Invoquer Méga Boss (Secteur 10)",
    megaBossAwakened: "MÉGA BOSS RÉVEILLÉ - PROTOCOLE APOCALYPSE !",
    wallBreach: "BRÈCHE DE MUR DÉTECTÉE !",
    megaBossClass: "NOUVELLE CLASSE : MÉGA BOSS",
    megaBossDesc: "Apparaît tous les 10 secteurs. Débute sous la forme d'un mur stationnaire avec des PV largement supérieurs.",
    jumpToSector10: "Sauter au Secteur 10 (Vague Boss)",
    megaBossDecimated: "MÉGA BOSS DÉCIMÉ !",
    spawnMaoZedong: "Invoquer Mao Zedong (Boss)",
    maoZedong: "Mao Zedong",
    communist: "Communiste",
    summonCommunist: "Invocation de l'Avant-garde Communiste...",
  },
  de: {
    title: "Cyborg-Simulator",
    sector: "Sektor",
    wave: "Welle",
    sciFiTheme: "SCI-FI-THEMA",
    coreMetrics: "Kern-Metriken",
    integrity: "Integrität",
    dataCorrupted: "Daten Korrumpiert",
    energyCost: "Energiekosten",
    rampUpRate: "Hochlauf-Rate",
    simulationUtility: "Simulations-Dienstprogramme",
    tacticalShop: "Taktik-Shop",
    intelligenceDatabase: "Aufklärungs-Datenbank",
    resetArena: "Arena Zurücksetzen",
    initiateSequence: "Defensiv-Sequenz Einleiten",
    simulationTerminated: "Simulation Beendet",
    rebootSystem: "System Neustarten",
    sectorClear: "SEKTOR GEREINIGT",
    protocolsUnlocked: "Erweiterte Taktik-Protokolle Entsperrt",
    bossIntegrity: "Boss-Integrität",
    chargingAoe: "AOE-Aufladung...",
    flameOfUdun: "Flamme von Udûn...",
    stunned: "BETÄUBT",
    returnToArena: "Zurück zur Arena",
    authorizedOnly: "Nur Autorisierte Personen // Taktischer Datenstrom",
    availableData: "Verfügbare Daten",
    weaponOverclock: "Waffen-Übertaktung",
    weaponOverclockDesc: "Erhöht den Basis-Turmschaden um +1. Essenziell für hohe Wellen.",
    reinforcedChassis: "Verstärktes Chassis",
    reinforcedChassisDesc: "Erhöht die maximalen HP des Cyborg-Turms um +5.",
    energyMatrix: "Energiematrix-Erweiterung",
    energyMatrixDesc: "Erhöht die maximale Energiekapazität um +1 Einheit.",
    level: "Stufe",
    max: "Max",
    vitalityClass: "Vitalitätsklasse",
    locomotion: "Fortbewegung",
    threatLevel: "Bedrohungsstufe",
    finalScore: "Endpunktzahl",
    sectorDepth: "Sektortiefe",
    reinitialize: "Neu Initialisieren",
    simulationSettings: "Simulations-Einstellungen",
    manualOverride: "Manuelle Übersteuerung",
    addEnemySwarm: "Gegnerschwarm Hinzufügen",
    spawnSectorGuardian: "Sektor-Wächter Beschwören",
    threatDatabase: "Bedrohungs-Datenbank",
    enemyIntel: "Feindliche Aufklärung & Taktische Analyse",
    selectEnhancement: "Wähle eine Erweiterung, um dein Profil zu spezialisieren",
    energyReserves: "Energiereserven",
    simulationTime: "Simulationszeit",
    cyborg: "Cyborg",
    puncher: "Schläger",
    shield: "Schild",
    landmine: "Landmine",
    cannon: "Kanone",
    hyperFrequency: "Hyperfrequenz",
    hyperFrequencyDesc: "Erhöht die Angriffsgeschwindigkeit gegen Tanks um 20%.",
    neuralLink: "Neuro-Link",
    neuralLinkDesc: "Gedankenkontroll-Dauer bei Tod um 1,5 s verlängert.",
    titaniumPlating: "Titan-Panzerung",
    titaniumPlatingDesc: "Gesperrt: Sektor 10 erforderlich.",
    tutorialWelcome: "Willkommen beim Cyborg-Simulator",
    tutorialWelcomeDesc: "Wächter, der Sektor wird belagert. Du bist unsere letzte Verteidigungslinie gegen die Korruption.",
    tutorialEnergy: "Energie-Management",
    tutorialEnergyDesc: "Energie (unten links) regeneriert sich mit der Zeit. Nutze sie, um taktische Einheiten in der Arena einzusetzen.",
    tutorialPlacement: "Verteidigungs-Gitter",
    tutorialPlacementDesc: "Klicke irgendwo auf das blaue Gitter (linke Seite), um deine ausgewählte Verteidigungseinheit zu platzieren. Jeder Turm hat eigene Kosten und Fähigkeiten.",
    tutorialTowers: "Einheiten-Spezialisierung",
    tutorialTowersDesc: "Wechsle zwischen Cyborgs (DPS), Schlägern (Nahkampf), Schildforschern (Tank) und Landminen (Explosion), um verschiedenen Bedrohungen entgegenzuwirken.",
    tutorialShop: "Taktische Erweiterungen",
    tutorialShopDesc: "Nutze Punkte von zerstörten Feinden, um permanente Upgrades im Taktik-Shop zu kaufen.",
    tutorialFinish: "Einsatzbereitschaft",
    tutorialFinishDesc: "Feindliche Schwärme nähern sich. Leite die Sequenz ein, wenn du bereit bist. Viel Glück.",
    nextStep: "Nächster Schritt",
    closeTutorial: "Verstanden",
    difficulty: "Schwierigkeit",
    combatMode: "Kampfmodus",
    easy: "Einfach",
    medium: "Mittel",
    hard: "Schwer",
    impossible: "Unmöglich",
    easyBadge: "REKRUT",
    mediumBadge: "AGENT",
    hardBadge: "VETERAN",
    impossibleBadge: "CYBORG-HÖLLE",
    easyDesc: "Verstärkte Basis mit 15 LP, 33% schnellere Energieaufladung, Punktebonus und mildere Feinde.",
    mediumDesc: "Standardmäßig ausbalancierte Simulation. Kalibrierte Feindausdauer und 1,0s Energieaufladung.",
    hardDesc: "Gehärtete Feinde (+40% LP, +15% Tempo), 7 Basis-LP, schnellere Wellen und +50% Punktestand.",
    impossibleDesc: "Gnadenloser Albtraum: 2x Feind-LP, +35% Tempo, 5 Basis-LP, extreme Schwärme und +150% Punktestand.",
    modeModifiers: "Modus-Modifikatoren",
    hostileHp: "Feindliche Vitalität",
    hostileSpeed: "Feindliches Tempo",
    energyRate: "Energieaufladung",
    scoreMultiplier: "Punktemultiplikator",
    modeActive: "Protokoll Aktiv",
    switchDifficulty: "Modus Wechseln",
    selectProtocolPrompt: "Kampfprotokoll Auswählen",
    protocolDesc: "Kalibriere Betriebsparameter vor dem Start der defensiven Sequenz",
    recordRun: "Run Aufnehmen",
    recordingActive: "Aufnahme Läuft",
    stopAndDownload: "Stoppen & MP4 Herunterladen",
    recordGameplay: "Gameplay Aufnehmen (.MP4)",
    recordingSaved: "Gameplay aufgezeichnet! MP4 wird heruntergeladen...",
    recordingStarted: "Aufnahme gestartet! Gameplay wird als MP4 erfasst...",
    recordTime: "REC",
    downloadMp4: "MP4 Herunterladen",
    downloadAgain: "Erneut Herunterladen",
    runRecordedNotice: "Gameplay-Aufnahme Bereit",
    downloadOst: "OST Herunterladen (.MP3)",
    downloadOstTooltip: "Offiziellen Hintergrund-Soundtrack herunterladen: 'The Traveler' (192kbps MP3)",
    downloadingOst: "OST MP3 wird heruntergeladen...",
    ostDownloaded: "Soundtrack heruntergeladen! (The Traveler.mp3)",
    ostBadge: "192 KBPS MP3",
    perkPoints: "Vorteilspunkte",
    perksTerminal: "Vorteilsterminal",
    aegisMegaBarrier: "Aegis-Mega-Barriere",
    aegisMegaBarrierDesc: "Kolossale Quantenfestung mit 2.500 TP (mehr als das 6-fache des normalen Schildes).",
    gravitationalSingularity: "Singularität",
    gravitationalSingularityDesc: "Verursacht 50 kontinuierlichen DWA-Schaden an allen nahen Feinden und übertrifft den Schläger deutlich.",
    subatomicShockwave: "EMP-Schockwelle",
    subatomicShockwaveDesc: "Tötet sofort alle Kakerlaken, erschüttert Nicht-Boss-Tanks schwer (75% TP + 5s Betäubung) und beschädigt Bosse.",
    perkCost: "Kosten",
    ppEarned: "Vorteilspunkte Erhalten",
    deployPerk: "Einsetzen",
    detonateShockwave: "Auslösen",
    notEnoughPP: "Nicht genug Vorteilspunkte! Schließe Sektoren ab, um VP zu erhalten.",
    megaBoss: "Mega-Boss",
    megaBossWall: "Festungsmauer",
    megaBossIntegrity: "Mega-Boss Mauerintegrität",
    spawnMegaBoss: "Mega-Boss beschwören (Sektor 10)",
    megaBossAwakened: "MEGA-BOSS ERWACHT - APOCALYPSE-PROTOKOLL!",
    wallBreach: "MAUERDURCHBRUCH ERKANNT!",
    megaBossClass: "NEUE KLASSE: MEGA-BOSS",
    megaBossDesc: "Erscheint alle 10 Sektoren. Startet als unbewegliche Schutzmauer mit massiv höheren LP als normale Bosse.",
    jumpToSector10: "Zu Sektor 10 springen (Boss-Welle)",
    megaBossDecimated: "MEGA-BOSS ZERSTÖRT!",
    spawnMaoZedong: "Mao Zedong beschwören (Boss)",
    maoZedong: "Mao Zedong",
    communist: "Kommunist",
    summonCommunist: "Kommunistische Vorhut wird herbeigerufen...",
  },
  zh: {
    title: "赛博格模拟器",
    sector: "扇区",
    wave: "波次",
    sciFiTheme: "科幻主题",
    coreMetrics: "核心指标",
    integrity: "完整性",
    dataCorrupted: "数据损毁",
    energyCost: "能量消耗",
    rampUpRate: "提升速率",
    simulationUtility: "模拟实用程序",
    tacticalShop: "战术商店",
    intelligenceDatabase: "情报数据库",
    resetArena: "重置竞技场",
    initiateSequence: "启动防御序列",
    simulationTerminated: "模拟终止",
    rebootSystem: "重新启动系统",
    sectorClear: "扇区已清除",
    protocolsUnlocked: "高级战术协议已解锁",
    bossIntegrity: "首领完整性",
    chargingAoe: "AOE 充能中...",
    flameOfUdun: "乌顿之火...",
    stunned: "眩晕",
    returnToArena: "返回竞技场",
    authorizedOnly: "仅限授权人员 // 战术数据流",
    availableData: "可用数据",
    weaponOverclock: "武器超频",
    weaponOverclockDesc: "增加基础防御塔伤害 +1。高波次突破必备。",
    reinforcedChassis: "强化底盘",
    reinforcedChassisDesc: "增加赛博格防御塔最大生命值 +5。",
    energyMatrix: "能量矩阵扩张",
    energyMatrixDesc: "增加最大能量容量 +1 单位。",
    level: "等级",
    max: "最大值",
    vitalityClass: "生命等级",
    locomotion: "机动性",
    threatLevel: "威胁等级",
    finalScore: "最终得分",
    sectorDepth: "扇区深度",
    reinitialize: "重新初始化",
    simulationSettings: "模拟设置",
    manualOverride: "手动覆盖",
    addEnemySwarm: "添加敌人群",
    spawnSectorGuardian: "召唤扇区守护者",
    threatDatabase: "威胁数据库",
    enemyIntel: "敌人情报与战术分析",
    selectEnhancement: "选择一项增强功能以专门化您的个人资料",
    energyReserves: "能量储备",
    simulationTime: "模拟时间",
    cyborg: "赛博格",
    puncher: "击打者",
    shield: "护盾",
    landmine: "地雷",
    cannon: "加农炮",
    hyperFrequency: "高频",
    hyperFrequencyDesc: "针对坦克单位时增加 20% 攻击速度上限。",
    neuralLink: "神经链接",
    neuralLinkDesc: "死亡时心智控制持续时间延长 1.5 秒。",
    titaniumPlating: "钛金装甲",
    titaniumPlatingDesc: "锁定：需要扇区 10。",
    tutorialWelcome: "欢迎来到赛博格模拟器",
    tutorialWelcomeDesc: "守护者，扇区正受到围攻。你是我们对抗腐蚀的最后一道防线。",
    tutorialEnergy: "能量管理",
    tutorialEnergyDesc: "能量（左下角）会随时间再生。使用它在竞技场上部署战术单位。",
    tutorialPlacement: "防御网格",
    tutorialPlacementDesc: "点击蓝色网格（左侧）的任何位置来放置您选择的防御塔。每种塔都有独特的消耗和能力。",
    tutorialTowers: "单位专业化",
    tutorialTowersDesc: "在赛博格（输出）、击打者（近战）、护盾（坦克）和地雷（爆发）之间切换，以应对不同的威胁。",
    tutorialShop: "战术增强",
    tutorialShopDesc: "使用被摧毁敌方的得分在战术商店购买永久升级。",
    tutorialFinish: "作战就绪",
    tutorialFinishDesc: "敌群正在接近。准备就绪后启动序列。祝你好运。",
    nextStep: "下一步",
    closeTutorial: "明白",
    difficulty: "难度",
    combatMode: "战斗模式",
    easy: "简单",
    medium: "普通",
    hard: "困难",
    impossible: "地狱",
    easyBadge: "新兵",
    mediumBadge: "特工",
    hardBadge: "老兵",
    impossibleBadge: "赛博炼狱",
    easyDesc: "基地强化 15 点生命，能量充能加速 33%，积分加成 25%，敌人更加温和。",
    mediumDesc: "标准平衡模拟。校准的敌方生命与 1.0 秒常规能量恢复。",
    hardDesc: "强化的敌人群体（生命+40%、移速+15%），基地仅 7 生命，刷怪节奏紧凑，积分+50%。",
    impossibleDesc: "残酷绝境：敌人 2 倍生命，移动速度+35%，基地仅 5 生命，疯狂狂潮刷怪，积分+150%。",
    modeModifiers: "模式修正器",
    hostileHp: "敌人生命倍率",
    hostileSpeed: "敌人物理移速",
    energyRate: "能量恢复速率",
    scoreMultiplier: "积分获取倍率",
    modeActive: "协议已激活",
    switchDifficulty: "切换模式",
    selectProtocolPrompt: "选择作战协议",
    protocolDesc: "在启动防御部署前校准作战参数",
    recordRun: "录制战斗",
    recordingActive: "正在录制战局",
    stopAndDownload: "停止并下载 MP4",
    recordGameplay: "录制战局 (.MP4)",
    recordingSaved: "战局录制完成！正在下载 MP4 文件...",
    recordingStarted: "录制已启动！正在实时捕获游戏画面至 MP4...",
    recordTime: "录制中",
    downloadMp4: "下载 MP4",
    downloadAgain: "再次下载",
    runRecordedNotice: "战局录像已就绪",
    downloadOst: "下载原声音乐 (.MP3)",
    downloadOstTooltip: "下载官方背景原声音乐：'The Traveler' (192kbps MP3)",
    downloadingOst: "正在下载原声带 MP3...",
    ostDownloaded: "原声音乐已下载！（The Traveler.mp3）",
    ostBadge: "192 KBPS MP3",
    perkPoints: "特权点数",
    perksTerminal: "特权终端",
    aegisMegaBarrier: "宙斯盾超级护障",
    aegisMegaBarrierDesc: "拥有2,500点超高生命的量子防线（是普通护盾的6倍以上）。",
    gravitationalSingularity: "引力奇点",
    gravitationalSingularityDesc: "在存活时持续对周围敌人造成50点高额范围伤害（DWA），输出远超击打者。",
    subatomicShockwave: "EMP冲击波",
    subatomicShockwaveDesc: "瞬间秒杀所有蟑螂，重创非Boss坦克（75%生命伤害+5秒眩晕），并对Boss造成削弱伤害。",
    perkCost: "消耗",
    ppEarned: "获得特权点数",
    deployPerk: "部署",
    detonateShockwave: "引爆",
    notEnoughPP: "特权点数不足！通关扇区以获得点数。",
    megaBoss: "超级首领",
    megaBossWall: "要塞巨墙",
    megaBossIntegrity: "超级首领要塞巨墙完整度",
    spawnMegaBoss: "召唤超级首领 (扇区10)",
    megaBossAwakened: "超级首领苏醒 - 天启毁灭协议！",
    wallBreach: "检测到城墙防御结构破损！",
    megaBossClass: "全新阶级：超级首领",
    megaBossDesc: "每10个扇区降临一次。初始作为敌方刷怪侧静止不动的要塞巨墙，生命值远超同扇区同难度的普通Boss，可被所有防御塔攻击。",
    jumpToSector10: "直达第10扇区 (Boss战)",
    megaBossDecimated: "超级首领已歼灭！",
    spawnMaoZedong: "召唤毛泽东 (首领)",
    maoZedong: "毛泽东",
    communist: "共产党员",
    summonCommunist: "正在召唤共产党员先锋...",
  }
};

// --- Constants ---
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 500;
const ENERGY_MAX = 10;
const TOWER_COST = 4;
const TOWER_RANGE = 200;
const TOWER_BASE_SPEED = 10; // Frames between shots (initial)
const TOWER_MAX_SPEED = 2;    // Frames between shots (max ramp-up)
const RAMP_UP_RATE = 0.05;    // Speed increase per frame of continuous fire
const PUNCHER_COST = 5;
const PUNCHER_RANGE = 70;
const PUNCHER_DAMAGE = 12;
const PUNCHER_BASE_COOLDOWN = 60; // 1 second roughly
const PUNCHER_HEALTH = 120;
const FORCEFIELD_COST = 3;
const FORCEFIELD_HEALTH = 400;
const LANDMINE_COST = 2;
const LANDMINE_DAMAGE = 150;
const LANDMINE_RANGE = 120;
const CANNON_COST = 6;
const CANNON_DAMAGE = 25;
const CANNON_COOLDOWN = 90;
const CANNON_RANGE = 250;
const CANNON_SPLASH_RADIUS = 80;
const ENEMY_SPAWN_INTERVAL = 3000; // ms
const BASE_HEALTH = 10;
const TOWER_MAX_HEALTH = 20;

// --- Perks Constants ---
const MEGABARRIER_HEALTH = 2500;
const MEGABARRIER_COST_PP = 9;
const SINGULARITY_HEALTH = 500;
const SINGULARITY_RANGE = 160;
const SINGULARITY_DWA_TICK_DAMAGE = 5; // 50 DPS area damage while alive
const SINGULARITY_COST_PP = 12;
const SHOCKWAVE_COST_PP = 15;

export type DifficultyMode = 'easy' | 'medium' | 'hard' | 'impossible';

export interface DifficultyConfig {
  id: DifficultyMode;
  nameKey: string;
  badgeKey: string;
  descKey: string;
  color: string;
  badgeClass: string;
  activeBorderClass: string;
  activeBgClass: string;
  textClass: string;
  borderClass: string;
  bgClass: string;
  baseHealth: number;
  startingEnergy: number;
  energyRechargeMs: number;
  enemyHealthMult: number;
  enemySpeedMult: number;
  spawnIntervalMs: number;
  scoreMult: number;
}

export const DIFFICULTY_CONFIGS: Record<DifficultyMode, DifficultyConfig> = {
  easy: {
    id: 'easy',
    nameKey: 'easy',
    badgeKey: 'easyBadge',
    descKey: 'easyDesc',
    color: '#10b981',
    badgeClass: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    activeBorderClass: 'border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.35)]',
    activeBgClass: 'bg-emerald-500/15',
    textClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/30',
    bgClass: 'bg-emerald-500/10',
    baseHealth: 15,
    startingEnergy: 6,
    energyRechargeMs: 750,
    enemyHealthMult: 0.75,
    enemySpeedMult: 0.85,
    spawnIntervalMs: 3800,
    scoreMult: 1.25,
  },
  medium: {
    id: 'medium',
    nameKey: 'medium',
    badgeKey: 'mediumBadge',
    descKey: 'mediumDesc',
    color: '#00f2ff',
    badgeClass: 'bg-cyan-500/20 text-sleek-accent border-cyan-500/40',
    activeBorderClass: 'border-sleek-accent shadow-[0_0_15px_rgba(0,242,255,0.35)]',
    activeBgClass: 'bg-sleek-accent/15',
    textClass: 'text-sleek-accent',
    borderClass: 'border-sleek-accent/30',
    bgClass: 'bg-sleek-accent/10',
    baseHealth: 10,
    startingEnergy: 4,
    energyRechargeMs: 1000,
    enemyHealthMult: 1.0,
    enemySpeedMult: 1.0,
    spawnIntervalMs: 3000,
    scoreMult: 1.0,
  },
  hard: {
    id: 'hard',
    nameKey: 'hard',
    badgeKey: 'hardBadge',
    descKey: 'hardDesc',
    color: '#f59e0b',
    badgeClass: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    activeBorderClass: 'border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.35)]',
    activeBgClass: 'bg-amber-500/15',
    textClass: 'text-amber-400',
    borderClass: 'border-amber-500/30',
    bgClass: 'bg-amber-500/10',
    baseHealth: 7,
    startingEnergy: 3,
    energyRechargeMs: 1150,
    enemyHealthMult: 1.4,
    enemySpeedMult: 1.15,
    spawnIntervalMs: 2300,
    scoreMult: 1.5,
  },
  impossible: {
    id: 'impossible',
    nameKey: 'impossible',
    badgeKey: 'impossibleBadge',
    descKey: 'impossibleDesc',
    color: '#ef4444',
    badgeClass: 'bg-red-500/20 text-red-500 border-red-500/40',
    activeBorderClass: 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.45)]',
    activeBgClass: 'bg-red-500/15',
    textClass: 'text-red-500',
    borderClass: 'border-red-500/40',
    bgClass: 'bg-red-500/10',
    baseHealth: 5,
    startingEnergy: 2,
    energyRechargeMs: 1350,
    enemyHealthMult: 2.0,
    enemySpeedMult: 1.35,
    spawnIntervalMs: 1600,
    scoreMult: 2.5,
  },
};

export function getDifficultyConfig(mode?: string | null): DifficultyConfig {
  if (mode && mode in DIFFICULTY_CONFIGS) {
    return DIFFICULTY_CONFIGS[mode as DifficultyMode];
  }
  return DIFFICULTY_CONFIGS.medium;
}

// --- Types ---
export type MegaBossPhase = 'wall' | 'active';

interface Enemy {
  id: string;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  speed: number;
  type: 'swarmer' | 'tank' | 'assassin' | 'boss' | 'rat' | 'ranged' | 'manbearpig' | 'witchdoctor' | 'stan' | 'dragonslayer' | 'cow' | 'inuitkenny' | 'dougie' | 'barrel_dougie' | 'powerfist_dougie' | 'prophet_dougie' | 'cockroach' | 'gizmoike' | 'towelie' | 'randy' | 'vacuum' | 'dogpoo' | 'cyborgkenny' | 'masterninjew' | 'grandwizardcartman' | 'maozedong' | 'communist' | 'pocahontas_randy' | 'brave' | 'megaboss';
  value: number;
  fireCooldown?: number;
  damageBoost?: number;
  hitCooldown?: number;
  cloneCooldown?: number;
  lastHitBy?: string;
  hasHit?: boolean;
  isMegaBoss?: boolean;
  megaBossPhase?: MegaBossPhase;
  megaBossName?: string;
  wallWidth?: number;
  wallHeight?: number;
}

interface Tower {
  id: string;
  x: number;
  y: number;
  targetId: string | null;
  rampSpeed: number; // Current firing interval (decreases)
  fireCooldown: number;
  health: number;
  maxHealth: number;
  type: 'cyborg' | 'puncher' | 'forcefield' | 'landmine' | 'cannon' | 'megabarrier' | 'singularity';
  stunnedUntil?: number;
}

interface Particle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

// --- Sound Manager ---
class SoundManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isMuted: boolean = false;
  private musicAudio: HTMLAudioElement | null = null;
  private musicSource: MediaElementAudioSourceNode | null = null;
  private isMusicPlaying: boolean = false;
  private currentSourceIndex: number = 0;
  private musicSources: string[] = [
    '/the_traveler.mp3'
  ];

  constructor() {}

  public init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.musicGain.gain.value = 0.4;
      this.sfxGain.gain.value = 0.4;
      this.setMuted(this.isMuted);

      console.log("AudioContext initialized");
      this.setupMusic(true);
    } catch (err) {
      console.error("Audio init failed:", err);
    }
  }

  private setupMusic(useCors: boolean) {
    if (this.musicAudio) {
      this.musicAudio.pause();
      this.musicAudio.onerror = null;
      this.musicAudio.oncanplay = null;
      this.musicAudio.onended = null;
    }

    const src = this.musicSources[this.currentSourceIndex];
    console.log(`Setting up source #${this.currentSourceIndex}: ${src} (CORS: ${useCors})`);
    
    this.musicAudio = new Audio(src);
    this.musicAudio.loop = true;
    if (useCors) this.musicAudio.crossOrigin = "anonymous";
    this.musicAudio.preload = "auto";

    this.musicAudio.onerror = () => {
      console.error(`Source failed: ${src}. Switch request.`);
      if (useCors) {
        // Try same source without CORS
        this.setupMusic(false);
      } else if (this.currentSourceIndex < this.musicSources.length - 1) {
        this.currentSourceIndex++;
        this.setupMusic(true);
      }
    };

    this.musicAudio.oncanplay = () => {
      console.log("Source ready:", src);
      if (this.isMusicPlaying) {
        this.musicAudio?.play().catch(e => console.warn("Deferred play failed", e));
      }
    };

    // Only use WebAudio if CORS is on, otherwise volume must be handled manually
    if (useCors && this.ctx && this.musicAudio) {
      try {
        if (this.musicSource) {
          // It's hard to reconnect a MediaElementSource to a new Audio element
          // Often better to just play directly if it's already used
        }
        this.musicSource = this.ctx.createMediaElementSource(this.musicAudio);
        this.musicSource.connect(this.musicGain!);
      } catch (e) {
        console.warn("WebAudio link failed, direct play enabled", e);
        this.musicAudio.volume = this.isMuted ? 0 : 0.4;
      }
    } else if (this.musicAudio) {
      this.musicAudio.volume = this.isMuted ? 0 : 0.4;
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain) this.masterGain.gain.value = muted ? 0 : 1;
    if (this.musicAudio) {
      this.musicAudio.muted = muted;
      if (!this.musicSource) {
        this.musicAudio.volume = muted ? 0 : 0.4;
      }
    }
  }

  public startMusic() {
    console.log("startMusic() initiated");
    this.init();
    this.isMusicPlaying = true;
    
    if (this.ctx && this.ctx.state !== 'running') {
      this.ctx.resume().catch(e => console.error("Ctx resume failed", e));
    }

    if (this.musicAudio) {
      console.log("Current target audio src:", this.musicAudio.src);
      this.musicAudio.play().then(() => {
        console.log("Playback started successfully");
      }).catch(e => {
        console.error("Playback start failed:", e);
        // Check if actually playing
        if (this.musicAudio && this.musicAudio.paused) {
           console.log("Attempting next fallback due to play failure...");
           if (this.currentSourceIndex < this.musicSources.length - 1) {
             this.currentSourceIndex++;
             this.setupMusic(true);
           }
        }
      });
    }
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicAudio) this.musicAudio.pause();
  }

  public getMediaStreamDestination(): MediaStreamAudioDestinationNode | null {
    this.init();
    if (!this.ctx) return null;
    try {
      const dest = this.ctx.createMediaStreamDestination();
      if (this.masterGain) {
        this.masterGain.connect(dest);
      }
      return dest;
    } catch (e) {
      console.warn("Could not create MediaStreamDestination", e);
      return null;
    }
  }

  public playLaser(freq: number = 440, duration: number = 0.1) {
    this.init();
    if (!this.ctx || this.ctx.state === 'closed') return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 2, this.ctx.currentTime + duration);
    g.gain.setValueAtTime(0.1, this.ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
    osc.connect(g);
    if (this.sfxGain) g.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  public playExplosion() {
    this.init();
    if (!this.ctx || this.ctx.state === 'closed') return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const g = this.ctx.createGain();
    const noise = this.ctx.createBufferSource();
    const bufferSize = this.ctx.sampleRate * 0.2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, this.ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.2);
    g.gain.setValueAtTime(0.2, this.ctx.currentTime);
    g.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.2);
    noise.connect(filter);
    filter.connect(g);
    if (this.sfxGain) g.connect(this.sfxGain);
    noise.start();
    noise.stop(this.ctx.currentTime + 0.2);
  }

  public playHurt() {
    this.init();
    if (!this.ctx || this.ctx.state === 'closed') return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(40, this.ctx.currentTime + 0.1);
    g.gain.setValueAtTime(0.1, this.ctx.currentTime);
    g.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.1);
    osc.connect(g);
    if (this.sfxGain) g.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  public playVictory() {
    this.init();
    if (!this.ctx || this.ctx.state === 'closed') return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    [440, 554, 659, 880].forEach((f, i) => {
      const osc = this.ctx!.createOscillator();
      const g = this.ctx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, this.ctx!.currentTime + i * 0.1);
      g.gain.setValueAtTime(0, this.ctx!.currentTime + i * 0.1);
      g.gain.linearRampToValueAtTime(0.1, this.ctx!.currentTime + i * 0.1 + 0.05);
      g.gain.linearRampToValueAtTime(0, this.ctx!.currentTime + i * 0.1 + 0.3);
      osc.connect(g);
      if (this.sfxGain) g.connect(this.sfxGain);
      osc.start(this.ctx!.currentTime + i * 0.1);
      osc.stop(this.ctx!.currentTime + i * 0.1 + 0.3);
    });
  }

  public playStart() {
    this.init();
    if (!this.ctx || this.ctx.state === 'closed') return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.5);
    g.gain.setValueAtTime(0.1, this.ctx.currentTime);
    g.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.5);
    osc.connect(g);
    if (this.sfxGain) g.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }

  public playShockwave() {
    this.init();
    if (!this.ctx || this.ctx.state === 'closed') return;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(360, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.6);
    g.gain.setValueAtTime(0.3, this.ctx.currentTime);
    g.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.6);
    osc.connect(g);
    if (this.sfxGain) g.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.6);
    this.playExplosion();
  }
}


const soundManager = new SoundManager();

export default function App() {
  // --- State ---
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [difficulty, setDifficulty] = useState<DifficultyMode>('medium');
  const [energy, setEnergy] = useState(DIFFICULTY_CONFIGS.medium.startingEnergy);
  const [isEnergyPaused, setIsEnergyPaused] = useState(false);
  const [baseHealth, setBaseHealth] = useState(DIFFICULTY_CONFIGS.medium.baseHealth);
  const [score, setScore] = useState(0);
  const [wave, setWave] = useState(1);
  const [sector, setSector] = useState(1);
  const [waveProgress, setWaveProgress] = useState(0);
  const [isBossFight, setIsBossFight] = useState(false);
  const [bossMessage, setBossMessage] = useState("");
  const [showSectorSuccess, setShowSectorSuccess] = useState(false);
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [towers, setTowers] = useState<Tower[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [showGallery, setShowGallery] = useState(false);
  const [showShop, setShowShop] = useState(false);
  const [showTutorial, setShowTutorial] = useState(true);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [perkPoints, setPerkPoints] = useState<number>(9);
  const [showPerksModal, setShowPerksModal] = useState<boolean>(false);
  const [shockwaveVisual, setShockwaveVisual] = useState<{ active: boolean; timestamp: number } | null>(null);
  const [selectedTower, setSelectedTower] = useState<'cyborg' | 'puncher' | 'forcefield' | 'landmine' | 'cannon' | 'megabarrier' | 'singularity'>('cyborg');
  const [language, setLanguage] = useState<Language>('en');
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    soundManager.setMuted(isMuted);
  }, [isMuted]);

  // Global click to ensure AudioContext is primed
  useEffect(() => {
    const handleGesture = () => {
      soundManager.init();
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
    window.addEventListener('click', handleGesture);
    window.addEventListener('keydown', handleGesture);
    return () => {
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, []);

  const t = (key: string) => {
    return TRANSLATIONS[language][key] || key;
  };
  
  // Per-session upgrades
  const [upgrades, setUpgrades] = useState({
    dps: 0,
    towerHp: 0,
    energyCap: 0
  });

  const TOWER_HP_BUFF = upgrades.towerHp * 5;
  const ACTUAL_TOWER_MAX_HEALTH = TOWER_MAX_HEALTH + TOWER_HP_BUFF;
  const ACTUAL_ENERGY_MAX = ENERGY_MAX + upgrades.energyCap;

  const currentDifficultyConfig = getDifficultyConfig(difficulty);
  const currentMaxBaseHealth = currentDifficultyConfig.baseHealth;

  const handleSelectDifficulty = (newMode: DifficultyMode | any) => {
    const cfg = getDifficultyConfig(newMode);
    const validMode = cfg.id;
    setDifficulty(validMode);
    stateRef.current.difficulty = validMode;
    if (!isPlaying || gameOver) {
      setBaseHealth(cfg.baseHealth);
      setEnergy(cfg.startingEnergy);
    } else {
      setBaseHealth(prev => Math.min(prev, cfg.baseHealth));
    }
    soundManager.playLaser(900, 0.04);
  };
  
  // --- Helpers ---
  const generateNewEnemy = useCallback((t: Enemy['type'], xOffset = 0, yOffset = 0, customX?: number, customY?: number) => {
    const s = stateRef.current.sector;
    const w = stateRef.current.wave;
    let health = (10 + (w * 5)) * (1 + (s - 1) * 0.5);
    let speed = (1 + (w * 0.1)) * (1 + (s - 1) * 0.1);
    let value = 10 * s;
    let fireCooldown = undefined;
    let cloneCooldown = undefined;

    if (t === 'stan') {
      health = (800 + (w * 100)) * (1 + (s - 1) * 0.5);
      speed = 1.0;
      value = 500 * s;
      fireCooldown = 300; // Long charge for AOE
    } else if (t === 'dragonslayer') {
      health = (600 + (w * 80)) * (1 + (s - 1) * 0.5);
      speed = 0.9;
      value = 400;
    } else if (t === 'cow') {
      health = (250 + (w * 40)) * (1 + (s - 1) * 0.5);
      speed = 1.2 * (1 + (s - 1) * 0.1);
      value = 100 * s;
    } else if (t === 'manbearpig') {
      health = (2200 + (w * 300)) * (1 + (s - 1) * 0.5);
      speed = 0.4 * (1 + (s - 1) * 0.05);
      value = 2500 * s;
    } else if (t === 'boss') {
      health = (1500 + (w * 200)) * (1 + (s - 1) * 0.5);
      speed = 0.3 * (1 + (s - 1) * 0.05);
      value = 1000 * s;
    } else if (t === 'witchdoctor') {
      health = (400 + (w * 50)) * (1 + (s - 1) * 0.5);
      speed = 0.6;
      value = 150 * s;
      fireCooldown = 180; // Heal/Attack cycle
    } else if (t === 'tank') {
      health *= 3;
      speed *= 0.5;
      value = 25 * s;
    } else if (t === 'assassin') {
      health *= 0.5;
      speed *= 2;
      value = 30 * s;
    } else if (t === 'rat') {
      health = 4 * (1 + (s - 1) * 0.5);
      speed = 1.8;
      value = 5 * s;
    } else if (t === 'ranged') {
      health = (20 + (w * 5)) * (1 + (s - 1) * 0.5);
      speed = 0.8;
      value = 40 * s;
      fireCooldown = 120; // Frames between shots
    } else if (t === 'inuitkenny') {
      health = 5 * (1 + (s - 1) * 0.5);
      speed = 1.4;
      value = 100 * s;
    } else if (t === 'dougie') {
      health = (25 + (w * 10)) * (1 + (s - 1) * 0.5);
      speed = 1.8;
      value = 150 * s;
    } else if (t === 'barrel_dougie') {
      health = (45 + (w * 12)) * (1 + (s - 1) * 0.5);
      speed = 1.6;
      value = 220 * s;
    } else if (t === 'powerfist_dougie') {
      health = (35 + (w * 11)) * (1 + (s - 1) * 0.5);
      speed = 1.7;
      value = 250 * s;
    } else if (t === 'prophet_dougie') {
      health = (32 + (w * 10)) * (1 + (s - 1) * 0.5);
      speed = 1.65;
      value = 240 * s;
    } else if (t === 'cockroach') {
      health = 1 * (1 + (s - 1) * 0.2);
      speed = 1.2;
      value = 2 * s;
    } else if (t === 'gizmoike') {
      health = (50 + (w * 10)) * (1 + (s - 1) * 0.5);
      speed = 1.1;
      value = 200 * s;
      cloneCooldown = 480; // ~8 seconds
    } else if (t === 'towelie') {
      health = (300 + (w * 50)) * (1 + (s - 1) * 0.5);
      speed = 0.5;
      value = 300 * s;
    } else if (t === 'randy') {
      health = (500 + (w * 80)) * (1 + (s - 1) * 0.5);
      speed = 0.8;
      value = 400 * s;
    } else if (t === 'pocahontas_randy') {
      health = (450 + (w * 70)) * (1 + (s - 1) * 0.5);
      speed = 0.8;
      value = 450 * s;
    } else if (t === 'vacuum') {
      health = (200 + (w * 30)) * (1 + (s - 1) * 0.5);
      speed = 0.6;
      value = 80 * s;
    } else if (t === 'brave') {
      health = (100 + (w * 15)) * (1 + (s - 1) * 0.5);
      speed = 0.8;
      value = 40 * s;
    } else if (t === 'dogpoo') {
      health = (1200 + (w * 150)) * (1 + (s - 1) * 0.5);
      speed = 0.7;
      value = 600 * s;
    } else if (t === 'masterninjew') {
      health = (2000 + (w * 250)) * (1 + (s - 1) * 0.5);
      speed = 0.4;
      value = 1500 * s;
    } else if (t === 'grandwizardcartman') {
      health = (2800 + (w * 400)) * (1 + (s - 1) * 0.5);
      speed = 0.35;
      value = 3000 * s;
      fireCooldown = 360; // Ability cooldown
    } else if (t === 'maozedong') {
      // Slightly lower HP than Grand Wizard Cartman, but 2nd highest HP of all standard bosses
      health = (2600 + (w * 370)) * (1 + (s - 1) * 0.5);
      speed = 0.32;
      value = 2800 * s;
      fireCooldown = 300; // Ability cooldown to summon Communist vanguard
    } else if (t === 'communist') {
      // Summoned by Mao Zedong: high HP, high damage, slow enemy (cannot spawn naturally)
      health = (1400 + (w * 200)) * (1 + (s - 1) * 0.5);
      speed = 0.45;
      value = 500 * s;
    } else if (t === 'megaboss') {
      const normalBossHealth = (1000 + (s * 500)) * (s * 2);
      health = normalBossHealth * 7;
      speed = 0;
      value = 5000 * s;
      fireCooldown = 240;
    }

    // Apply difficulty modifiers to hostile parameters
    const diffCfg = getDifficultyConfig(stateRef.current.difficulty);
    health = Math.max(1, Math.round(health * diffCfg.enemyHealthMult));
    speed = Number((speed * diffCfg.enemySpeedMult).toFixed(2));
    value = Math.max(1, Math.round(value * diffCfg.scoreMult));

    return {
      id: Math.random().toString(36).substr(2, 9),
      x: customX !== undefined ? customX : CANVAS_WIDTH + (t === 'boss' ? 80 : 50) + xOffset,
      y: customY !== undefined ? customY : (t === 'boss' ? CANVAS_HEIGHT / 2 : 100 + Math.random() * (CANVAS_HEIGHT - 200)) + yOffset,
      health,
      maxHealth: health,
      speed,
      type: t,
      value,
      fireCooldown,
      damageBoost: 0,
      hitCooldown: 0,
      cloneCooldown,
      hasHit: false
    };
  }, []);

  // --- Refs for continuous values (to avoid stale closures in game loop) ---
  const pendingTowerModsRef = useRef<{ id: string; damage: number; stunDuration: number }[]>([]);
  const pendingExplosionsRef = useRef<{ x: number; y: number; color: string; count?: number; velocity?: number }[]>([]);
  const pendingScoreRef = useRef<number>(0);

  const stateRef = useRef({
    energy: DIFFICULTY_CONFIGS.medium.startingEnergy,
    enemies: [] as Enemy[],
    towers: [] as Tower[],
    score: 0,
    baseHealth: DIFFICULTY_CONFIGS.medium.baseHealth,
    wave: 1,
    sector: 1,
    isBossFight: false,
    frameCount: 0,
    waveFrame: 0,
    energyPausedUntil: 0,
    difficulty: 'medium' as DifficultyMode,
  });

  useEffect(() => {
    stateRef.current = { 
      energy, 
      enemies, 
      towers, 
      score, 
      baseHealth, 
      wave, 
      sector,
      isBossFight,
      frameCount: stateRef.current.frameCount,
      waveFrame: stateRef.current.waveFrame,
      energyPausedUntil: stateRef.current.energyPausedUntil,
      difficulty,
    };
  }, [energy, enemies, towers, score, baseHealth, wave, sector, isBossFight, difficulty]);

  // --- Recording System (MediaRecorder -> MP4) ---
  const recordCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const recordingStartTimeRef = useRef<number>(0);
  const isRecordingRef = useRef<boolean>(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordDuration, setRecordDuration] = useState(0);
  const [recordingToast, setRecordingToast] = useState<{ message: string; type: 'info' | 'success' | 'warning' } | null>(null);
  const [lastDownloadUrl, setLastDownloadUrl] = useState<string | null>(null);
  const [lastDownloadName, setLastDownloadName] = useState<string | null>(null);
  const [isDownloadingOst, setIsDownloadingOst] = useState(false);
  const [ostDownloadPercent, setOstDownloadPercent] = useState<number | null>(null);

  const particlesRef = useRef<Particle[]>([]);
  const waveProgressRef = useRef<number>(0);
  const bossMessageRef = useRef<string>("");
  const showSectorSuccessRef = useRef<boolean>(false);
  const gameOverRef = useRef<boolean>(false);
  const perkPointsRef = useRef<number>(9);

  useEffect(() => { particlesRef.current = particles; }, [particles]);
  useEffect(() => { waveProgressRef.current = waveProgress; }, [waveProgress]);
  useEffect(() => { bossMessageRef.current = bossMessage; }, [bossMessage]);
  useEffect(() => { showSectorSuccessRef.current = showSectorSuccess; }, [showSectorSuccess]);
  useEffect(() => { gameOverRef.current = gameOver; }, [gameOver]);
  useEffect(() => { perkPointsRef.current = perkPoints; }, [perkPoints]);

  const showToast = useCallback((message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    setRecordingToast({ message, type });
    setTimeout(() => {
      setRecordingToast(prev => (prev?.message === message ? null : prev));
    }, 4000);
  }, []);

  const downloadOST = useCallback(async () => {
    if (isDownloadingOst) return;
    setIsDownloadingOst(true);
    setOstDownloadPercent(0);
    showToast(t('downloadingOst'), 'info');

    const ostUrl = '/the_traveler.mp3';
    const filename = 'Cyborg_Tower_OST_The_Traveler.mp3';

    try {
      const res = await fetch(ostUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const contentLength = res.headers.get('content-length');
      const totalBytes = contentLength ? parseInt(contentLength, 10) : 8945229;

      let blob: Blob;
      if (res.body && window.ReadableStream) {
        const reader = res.body.getReader();
        let received = 0;
        const chunks: Uint8Array[] = [];

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            chunks.push(value);
            received += value.length;
            const pct = Math.min(99, Math.round((received / totalBytes) * 100));
            setOstDownloadPercent(pct);
          }
        }
        blob = new Blob(chunks, { type: 'audio/mpeg' });
      } else {
        blob = await res.blob();
      }

      setOstDownloadPercent(100);
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();

      setTimeout(() => {
        window.URL.revokeObjectURL(blobUrl);
        if (link.parentNode) link.parentNode.removeChild(link);
      }, 4000);

      showToast(t('ostDownloaded'), 'success');
    } catch (err) {
      console.warn('OST stream/blob fetch error, falling back to direct anchor download:', err);
      const fallbackLink = document.createElement('a');
      fallbackLink.href = ostUrl;
      fallbackLink.download = filename;
      fallbackLink.setAttribute('download', filename);
      fallbackLink.target = '_blank';
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      setTimeout(() => {
        if (fallbackLink.parentNode) fallbackLink.parentNode.removeChild(fallbackLink);
      }, 2000);
      showToast(t('ostDownloaded'), 'success');
    } finally {
      setIsDownloadingOst(false);
      setOstDownloadPercent(null);
    }
  }, [isDownloadingOst, showToast, t]);

  const formatDuration = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleRecordingStopped = useCallback((mimeType: string) => {
    const chunks = recordedChunksRef.current;
    if (!chunks || chunks.length === 0) {
      showToast("No gameplay frames recorded.", "warning");
      return;
    }

    const actualMime = mimeType || 'video/mp4';
    const blob = new Blob(chunks, { type: actualMime });
    const url = URL.createObjectURL(blob);
    
    const now = new Date();
    const timeStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}${String(now.getSeconds()).padStart(2, '0')}`;
    const diffMode = stateRef.current.difficulty || 'medium';
    const waveNum = stateRef.current.wave || 1;
    const fileName = `cyborg-defense-wave${waveNum}-${diffMode}-${timeStr}.mp4`;

    setLastDownloadUrl(url);
    setLastDownloadName(fileName);

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    showToast(t('recordingSaved'), 'success');
  }, [t, showToast]);

  const stopRecording = useCallback(() => {
    if (!isRecordingRef.current && !isRecording) return;
    isRecordingRef.current = false;
    setIsRecording(false);
    
    try {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    } catch (e) {
      console.error("Error stopping recorder", e);
    }
    soundManager.playLaser(600, 0.08);
  }, [isRecording]);

  const startRecording = useCallback(() => {
    if (isRecordingRef.current || isRecording) return;
    const canvas = recordCanvasRef.current;
    if (!canvas) {
      showToast("Recording canvas not initialized", "warning");
      return;
    }

    recordedChunksRef.current = [];
    try {
      const candidates = [
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/mp4;codecs=avc1',
        'video/mp4;codecs=h264',
        'video/mp4',
        'video/webm;codecs=h264',
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm',
      ];

      let selectedMime = '';
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported) {
        for (const mime of candidates) {
          if (MediaRecorder.isTypeSupported(mime)) {
            selectedMime = mime;
            break;
          }
        }
      }

      const canvasStream = canvas.captureStream(30);
      const combinedStream = new MediaStream();

      canvasStream.getVideoTracks().forEach(track => combinedStream.addTrack(track));

      try {
        const dest = soundManager.getMediaStreamDestination();
        if (dest) {
          dest.stream.getAudioTracks().forEach(track => combinedStream.addTrack(track));
        }
      } catch (audioErr) {
        console.warn("Audio stream attach failed, continuing video only", audioErr);
      }

      const options: MediaRecorderOptions = {
        videoBitsPerSecond: 3500000,
      };
      if (selectedMime) {
        options.mimeType = selectedMime;
      }

      const recorder = new MediaRecorder(combinedStream, options);

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        handleRecordingStopped(selectedMime);
      };

      recorder.start(1000);
      mediaRecorderRef.current = recorder;
      isRecordingRef.current = true;
      setIsRecording(true);
      recordingStartTimeRef.current = Date.now();
      setRecordDuration(0);
      showToast(t('recordingStarted'), 'info');
      soundManager.playLaser(1400, 0.08);
    } catch (err) {
      console.error("Failed to start MediaRecorder", err);
      showToast("Recording not supported by your browser.", "warning");
    }
  }, [isRecording, t, showToast, handleRecordingStopped]);

  useEffect(() => {
    if (!isRecording) return;
    const timer = setInterval(() => {
      setRecordDuration(Math.floor((Date.now() - recordingStartTimeRef.current) / 1000));
    }, 500);
    return () => clearInterval(timer);
  }, [isRecording]);

  // Dedicated Render Loop for Recording Canvas
  useEffect(() => {
    if (!isRecording) return;

    let animId: number;
    const canvas = recordCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const renderLoop = () => {
      if (!isRecordingRef.current) return;

      const currentState: RenderGameState = {
        CANVAS_WIDTH,
        CANVAS_HEIGHT,
        towers: stateRef.current.towers,
        enemies: stateRef.current.enemies,
        particles: particlesRef.current || [],
        baseHealth: stateRef.current.baseHealth,
        maxBaseHealth: getDifficultyConfig(stateRef.current.difficulty).baseHealth,
        energy: stateRef.current.energy,
        maxEnergy: ACTUAL_ENERGY_MAX,
        score: stateRef.current.score,
        wave: stateRef.current.wave,
        sector: stateRef.current.sector,
        waveProgress: waveProgressRef.current,
        difficulty: stateRef.current.difficulty || 'medium',
        difficultyConfig: getDifficultyConfig(stateRef.current.difficulty),
        frameCount: stateRef.current.frameCount,
        isBossFight: stateRef.current.isBossFight,
        bossMessage: bossMessageRef.current,
        showSectorSuccess: showSectorSuccessRef.current,
        gameOver: gameOverRef.current,
        recordDurationSec: Math.floor((Date.now() - recordingStartTimeRef.current) / 1000),
        perkPoints: perkPointsRef.current,
      };

      renderGameToCanvas(ctx, 1200, 750, currentState);
      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isRecording, ACTUAL_ENERGY_MAX]);

  // --- Helpers ---
  const spawnEnemy = useCallback(() => {
    if (stateRef.current.isBossFight) return;
    const types: Enemy['type'][] = ['swarmer', 'tank', 'assassin', 'dougie', 'cockroach'];
    
    // Rebalanced for Sector Proression (Bosses removed from standard pool)
    const r = Math.random();
    let type: Enemy['type'];
    if (r < 0.90) {
      type = 'cockroach';
    } else if (r < 0.91) {
      type = 'swarmer';
    } else if (r < 0.92) {
      type = 'tank';
    } else if (r < 0.93) {
      type = 'assassin';
    } else if (r < 0.935) {
      type = 'dragonslayer';
    } else if (r < 0.939) {
      type = 'dougie';
    } else if (r < 0.941) {
      type = 'barrel_dougie';
    } else if (r < 0.943) {
      type = 'powerfist_dougie';
    } else if (r < 0.945) {
      type = 'prophet_dougie';
    } else if (r < 0.950) {
      type = 'cow';
    } else if (r < 0.958) {
      type = 'witchdoctor';
    } else if (r < 0.970) {
      type = 'inuitkenny';
    } else if (r < 0.985) {
      type = 'rat';
    } else if (r < 0.992) {
      type = 'ranged';
    } else if (r < 0.994) {
      type = 'towelie';
    } else if (r < 0.997) {
      type = 'randy';
    } else if (r < 0.999) {
      type = 'pocahontas_randy';
    } else if (r < 0.9995) {
      type = 'dogpoo';
    } else {
      type = 'gizmoike';
    }

    if (type === 'rat') {
      // Spawn a swarm of 4
      const rats = Array.from({ length: 4 }).map((_, i) => 
        generateNewEnemy('rat', i * 15, (i % 2 === 0 ? 1 : -1) * 15)
      );
      setEnemies(prev => [...prev, ...rats]);
    } else if (type === 'cow') {
      // Spawn a stampede of 3
      const cows = Array.from({ length: 3 }).map((_, i) => 
        generateNewEnemy('cow', i * 25, (i - 1) * 30)
      );
      setEnemies(prev => [...prev, ...cows]);
    } else if (type === 'randy') {
      const mainRandy = generateNewEnemy('randy');
      const vacuums = [
        generateNewEnemy('vacuum', 20, 20, mainRandy.x + 30, mainRandy.y + 30),
        generateNewEnemy('vacuum', 20, -20, mainRandy.x + 30, mainRandy.y - 30)
      ];
      setEnemies(prev => [...prev, mainRandy, ...vacuums]);
    } else if (type === 'pocahontas_randy') {
      const mainRandy = generateNewEnemy('pocahontas_randy');
      const braves = [
        generateNewEnemy('brave', 20, 20, mainRandy.x + 30, mainRandy.y + 30),
        generateNewEnemy('brave', 20, -20, mainRandy.x + 30, mainRandy.y - 30)
      ];
      setEnemies(prev => [...prev, mainRandy, ...braves]);
    } else if (type === 'gizmoike') {
      const ike = generateNewEnemy('gizmoike');
      setEnemies(prev => [...prev, ike]);
    } else {
      const normalEnemy = generateNewEnemy(type);
      setEnemies(prev => [...prev, normalEnemy]);
    }
  }, [generateNewEnemy]);

  const createExplosion = useCallback((x: number, y: number, color: string, count: number = 12, velocity: number = 6) => {
    pendingExplosionsRef.current.push({ x, y, color, count, velocity });
  }, []);

  const spawnScuzzlebutt = useCallback(() => {
    const diffCfg = getDifficultyConfig(stateRef.current.difficulty);
    const health = Math.round((1500 + (stateRef.current.wave * 200)) * diffCfg.enemyHealthMult);
    const speed = Number((0.3 * diffCfg.enemySpeedMult).toFixed(2));
    const value = Math.round(1000 * diffCfg.scoreMult);

    const newEnemy: Enemy = {
      id: Math.random().toString(36).substr(2, 9),
      x: CANVAS_WIDTH + 80,
      y: CANVAS_HEIGHT / 2,
      health,
      maxHealth: health,
      speed,
      type: 'boss',
      value
    };

    setEnemies(prev => [...prev, newEnemy]);
    createExplosion(CANVAS_WIDTH, CANVAS_HEIGHT / 2, '#ff4757');
  }, [createExplosion]);

  const spawnMegaBoss = useCallback((overrideSector?: number) => {
    const s = overrideSector !== undefined ? overrideSector : stateRef.current.sector;
    setIsBossFight(true);
    
    const diffCfg = getDifficultyConfig(stateRef.current.difficulty);
    
    // Normal boss base health at sector s is (1000 + (s * 500)) * (s * 2).
    // Mega Bosses spawn every 10 sectors and have significantly way much higher HP than normal bosses at same sector and difficulty!
    // We apply an 7x HP multiplier compared to normal bosses.
    const normalBossBaseHealth = (1000 + (s * 500)) * (s * 2);
    const megaBossMultiplier = 7;
    const baseHealth = Math.round(normalBossBaseHealth * megaBossMultiplier);
    const health = Math.round(baseHealth * diffCfg.enemyHealthMult);
    const value = Math.round(5000 * s * diffCfg.scoreMult);

    const megaBossTitles = [
      "OMEGA CYBER-WALL TITAN",
      "COLOSSAL BASTION PRIME",
      "APOCALYPSE FORTRESS DREADNOUGHT",
      "SECTOR GUARDIAN MECHA-WALL"
    ];
    const titleIndex = Math.max(0, Math.floor(s / 10) - 1) % megaBossTitles.length;
    const chosenTitle = megaBossTitles[titleIndex] || megaBossTitles[0];

    setBossMessage(`SECTOR ${s} MEGA BOSS: ${chosenTitle} // IDLE FORTRESS WALL`);

    const megaBossEnemy: Enemy = {
      id: "boss-mega-" + Math.random().toString(36).substr(2, 9),
      // Positioned at the side where enemies spawn (arena width = 800; spawn side x = 620)
      x: 620,
      y: CANVAS_HEIGHT / 2, // 250
      health,
      maxHealth: health,
      speed: 0, // Starts off as an idle wall!
      type: 'megaboss',
      value,
      isMegaBoss: true,
      megaBossPhase: 'wall',
      megaBossName: chosenTitle,
      wallWidth: 74,
      wallHeight: 380,
      fireCooldown: 240, // Pulse interval
      damageBoost: 0,
      hitCooldown: 0,
    };

    setEnemies(prev => [...prev.filter(e => !e.isMegaBoss), megaBossEnemy]);

    // Massive screen shake / deployment burst
    for (let i = 0; i < 9; i++) {
      setTimeout(() => {
        createExplosion(620, 70 + i * 42, '#00f2ff', 22, 8);
        createExplosion(620, 70 + i * 42, '#ff4757', 16, 6);
      }, i * 50);
    }
    soundManager.playExplosion();
    soundManager.playLaser(120, 0.4);

    setTimeout(() => setBossMessage(""), 5500);
  }, [createExplosion]);

  const triggerSectorVictory = useCallback((sectorNum: number, isMegaSector: boolean = false) => {
    setShowSectorSuccess(true);
    setBossMessage(isMegaSector ? `SECTOR ${sectorNum} MEGA BOSS OBLITERATED!` : `SECTOR ${sectorNum} CLEARED`);
    soundManager.playVictory();
    
    // Award Perk Points for clearing a sector!
    const earnedPP = isMegaSector ? 10 : 3;
    setPerkPoints(prev => prev + earnedPP);
    if (isMegaSector) {
      pendingScoreRef.current += 50000 * sectorNum;
      showToast(`💥 SECTOR ${sectorNum} MEGA BOSS CLEARED! +${earnedPP} PERK POINTS (PP) & +${(50000 * sectorNum).toLocaleString()} CR BONUS!`, 'success');
    } else {
      showToast(`SECTOR ${sectorNum} CLEARED! +${earnedPP} PERK POINTS (PP) EARNED!`, 'success');
    }

    // Massive firework sequence
    const colors = isMegaSector
      ? ['#00f2ff', '#ff4757', '#f59e0b', '#a855f7', '#ffffff', '#10b981']
      : ['#00f2ff', '#ff4757', '#f59e0b', '#a855f7', '#ffffff'];
    const burstCount = isMegaSector ? 25 : 15;
    for (let i = 0; i < burstCount; i++) {
      setTimeout(() => {
        const x = 80 + Math.random() * (CANVAS_WIDTH - 160);
        const y = 80 + Math.random() * (CANVAS_HEIGHT - 160);
        const color = colors[Math.floor(Math.random() * colors.length)];
        createExplosion(x, y, color, isMegaSector ? 50 : 40, isMegaSector ? 12 : 10);
      }, i * (isMegaSector ? 150 : 200));
    }

    setTimeout(() => {
      setShowSectorSuccess(false);
      setBossMessage("");
    }, isMegaSector ? 5000 : 4000);
  }, [createExplosion, showToast]);

  const triggerShockwavePerk = useCallback(() => {
    if (perkPoints < SHOCKWAVE_COST_PP) {
      showToast(t('notEnoughPP'), 'warning');
      return;
    }

    setPerkPoints(prev => prev - SHOCKWAVE_COST_PP);
    soundManager.playShockwave();

    // Trigger visual full-canvas shockwave animation
    setShockwaveVisual({ active: true, timestamp: Date.now() });
    setTimeout(() => setShockwaveVisual(null), 1400);

    let roachesKilled = 0;
    let tanksImpacted = 0;
    let bossesChipped = 0;

    setEnemies(prevEnemies => {
      return prevEnemies.map(e => {
        const isBoss = e.id.toString().startsWith("boss-") || e.type === 'boss' || e.isMegaBoss || e.type === 'megaboss';
        const isTank = (e.type === 'tank' || e.type === 'cow' || e.type === 'vacuum' || e.type === 'dogpoo' || e.type === 'manbearpig') && !isBoss;
        const isCockroach = e.type === 'cockroach';

        if (isCockroach) {
          // Instantly kills all cockroaches
          roachesKilled++;
          createExplosion(e.x, e.y, '#f59e0b', 24, 7);
          pendingScoreRef.current += e.value * 2;
          return { ...e, health: 0 };
        } else if (isTank) {
          // Heavily impacts non-boss tanks: 75% max HP damage + 5 second (300 frames) heavy stun
          tanksImpacted++;
          const heavyDamage = Math.max(250, Math.floor(e.maxHealth * 0.75));
          const newHealth = e.health - heavyDamage;
          createExplosion(e.x, e.y, '#00f2ff', 35, 9);
          if (newHealth <= 0) {
            pendingScoreRef.current += e.value;
          }
          return {
            ...e,
            health: newHealth,
            hitCooldown: (e.hitCooldown || 0) + 300 // Heavy stun
          };
        } else if (isBoss) {
          // Deals chip damage to Bosses (or proportional for mega bosses)
          bossesChipped++;
          createExplosion(e.x, e.y, '#ffffff', 28, 8);
          const chipDamage = e.isMegaBoss ? Math.max(2500, Math.floor(e.maxHealth * 0.05)) : 120;
          return { ...e, health: Math.max(1, e.health - chipDamage) };
        } else {
          // General splash to other units
          createExplosion(e.x, e.y, '#38bdf8', 14, 5);
          const splashDamage = 45;
          const newHealth = e.health - splashDamage;
          if (newHealth <= 0) {
            pendingScoreRef.current += e.value;
          }
          return { ...e, health: newHealth };
        }
      }).filter(e => e.health > 0);
    });

    // Screen-wide particle shockwave bursts
    for (let i = 0; i < 16; i++) {
      setTimeout(() => {
        const rx = 100 + Math.random() * (CANVAS_WIDTH - 200);
        const ry = 80 + Math.random() * (CANVAS_HEIGHT - 160);
        createExplosion(rx, ry, i % 2 === 0 ? '#00f2ff' : '#a855f7', 16, 6);
      }, i * 35);
    }

    showToast(
      `💥 EMP SHOCKWAVE DETONATED! (${roachesKilled} Roaches killed, ${tanksImpacted} Tanks crushed, Boss chipped)`,
      'success'
    );
  }, [perkPoints, showToast, createExplosion, t]);

  const triggerKennyRevenge = useCallback((killerId: string, currentTowers: Tower[]) => {
    const killer = currentTowers.find(t => t.id === killerId);
    if (!killer) return;

    currentTowers.forEach(t => {
      const dist = Math.sqrt(Math.pow(t.x - killer.x, 2) + Math.pow(t.y - killer.y, 2));
      const shouldDie = dist <= 150; // Kill killer + neighbors
      if (shouldDie) {
        createExplosion(t.x, t.y, '#ffffff'); // Soul discharge
        pendingTowerModsRef.current.push({ id: t.id, damage: t.maxHealth, stunDuration: 0 });
      }
    });

    setBossMessage("CYBORG REVENGE: UNIT SHUTDOWN!");
    setTimeout(() => setBossMessage(""), 3000);
  }, [createExplosion]);

  const spawnRandomBoss = useCallback((forcedBoss?: Enemy['type']) => {
    const s = stateRef.current.sector;
    const bossPool: Enemy['type'][] = ['boss', 'manbearpig', 'stan', 'gizmoike', 'cyborgkenny', 'masterninjew', 'grandwizardcartman', 'maozedong'];
    const chosenBoss = forcedBoss || bossPool[Math.floor(Math.random() * bossPool.length)];
    
    setIsBossFight(true);
    let bossName = "";
    let healthMultiplier = s * 2;
    
    let speed = 0.3;
    let value = 1000 * s;
    let fireCooldown: number | undefined = undefined;
    let cloneCooldown: number | undefined = undefined;

    if (chosenBoss === 'boss') bossName = "SCUZZLEBUTT";
    else if (chosenBoss === 'manbearpig') bossName = "MANBEARPIG";
    else if (chosenBoss === 'stan') {
       bossName = "STAN OF MANY MOONS";
       fireCooldown = 150;
       healthMultiplier *= 1.5;
    }
    else if (chosenBoss === 'gizmoike') {
       bossName = "GIZMO IKE PRIME";
       cloneCooldown = 240; 
       healthMultiplier *= 1.2;
    }
    else if (chosenBoss === 'cyborgkenny') {
       bossName = "CYBORG KENNY";
       healthMultiplier *= 0.8; // Lower health because he is meant to die and punish
       speed = 0.5;
    }
    else if (chosenBoss === 'masterninjew') {
       bossName = "MASTER NINJEW";
       healthMultiplier *= 1.3;
       speed = 0.4;
    }
    else if (chosenBoss === 'grandwizardcartman') {
       bossName = "GRAND WIZARD CARTMAN";
       healthMultiplier *= 1.4;
       speed = 0.35;
       fireCooldown = 360;
    }
    else if (chosenBoss === 'maozedong') {
       bossName = "CHAIRMAN MAO ZEDONG";
       // Grand Wizard Cartman is 1.4x, Master Ninjew is 1.3x.
       // Mao Zedong has slightly lower HP than Grand Wizard Cartman (1.37x), making him 2nd highest HP!
       healthMultiplier *= 1.37;
       speed = 0.32;
       fireCooldown = 280; // Summons Communist vanguard
       value = 2800 * s;
    }

    setBossMessage(`SECTOR ${s} BOSS: ${bossName}`);
    
    const diffCfg = getDifficultyConfig(stateRef.current.difficulty);
    const baseBossHealth = (1000 + (s * 500)) * healthMultiplier;
    const health = Math.round(baseBossHealth * diffCfg.enemyHealthMult);
    const finalSpeed = Number(((speed * 1.5) * diffCfg.enemySpeedMult).toFixed(2));
    const finalValue = Math.round(value * diffCfg.scoreMult);
    
    const newEnemy: Enemy = {
      id: "boss-" + Math.random().toString(36).substr(2, 9),
      x: CANVAS_WIDTH + 20, // Spawn much closer
      y: CANVAS_HEIGHT / 2,
      health,
      maxHealth: health,
      speed: finalSpeed,
      type: chosenBoss,
      value: finalValue,
      fireCooldown,
      cloneCooldown,
      damageBoost: 0,
      hitCooldown: 0
    };

    setEnemies(prev => {
      const next = [...prev, newEnemy];
      if (chosenBoss === 'masterninjew') {
        const acolytes = [
          generateNewEnemy('assassin', 20, 30, newEnemy.x + 30, newEnemy.y + 40),
          generateNewEnemy('assassin', 20, -30, newEnemy.x + 30, newEnemy.y - 40),
          generateNewEnemy('assassin', 50, 60, newEnemy.x + 60, newEnemy.y + 80),
          generateNewEnemy('assassin', 50, -60, newEnemy.x + 60, newEnemy.y - 80),
        ];
        return [...next, ...acolytes];
      }
      return next;
    });
    createExplosion(CANVAS_WIDTH, CANVAS_HEIGHT / 2, '#ff4757');
    
    setTimeout(() => setBossMessage(""), 5000);
  }, [generateNewEnemy]);

  // --- Game Loop ---
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    let lastTime = 0;
    let spawnTimer = 0;
    let energyTimer = 0;
    let animId: number;

    const loop = (time: number) => {
      if (!isPlaying || gameOver) return;

      const dt = lastTime === 0 ? 16.67 : time - lastTime;
      lastTime = time;

      // Handle Spawning
      const diffCfg = getDifficultyConfig(stateRef.current.difficulty);
      spawnTimer += dt;
      if (spawnTimer > diffCfg.spawnIntervalMs / (1 + stateRef.current.wave * 0.1)) {
        spawnEnemy();
        spawnTimer = 0;
      }

      // Handle Energy
      const isPaused = stateRef.current.energyPausedUntil && stateRef.current.energyPausedUntil > stateRef.current.frameCount;
      setIsEnergyPaused(!!isPaused);
      if (!isPaused) {
        energyTimer += dt;
        if (energyTimer > diffCfg.energyRechargeMs) {
          setEnergy(prev => Math.min(ACTUAL_ENERGY_MAX, prev + 1));
          energyTimer = 0;
        }
      }

      // Update Enemies
      setEnemies(prev => {
        let clones: Enemy[] = [];
        const next = prev.map(e => {
          let nextX = e.x;
          let nextCooldown = e.fireCooldown;
          let nextCloneCooldown = e.cloneCooldown;

          // Check for Forcefield or Mega-Barrier collision (blocking)
          const isBlocked = stateRef.current.towers.some(t => 
            (t.type === 'forcefield' || t.type === 'megabarrier') && 
            Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2)) < (t.type === 'megabarrier' ? 45 : 35)
          );

          // Gizmo Ike Cloning Logic
          if (e.type === 'gizmoike' && !isBlocked) {
            if (nextCloneCooldown !== undefined) {
              nextCloneCooldown -= 1;
              if (nextCloneCooldown <= 0) {
                 const clone = generateNewEnemy('gizmoike', 0, (Math.random()-0.5)*40, e.x - 20, e.y);
                 clones.push(clone);
                 nextCloneCooldown = 480; // Reset
                 createExplosion(e.x, e.y, '#ffffff');
              }
            }
          }

          // Check for Dougie scaling
          let nextDamageBoost = e.damageBoost || 0;
          let nextHitCooldown = e.hitCooldown || 0;
          let nextHasHit = e.hasHit || false;
          if (e.type === 'dougie' || e.type === 'barrel_dougie' || e.type === 'powerfist_dougie' || e.type === 'prophet_dougie') {
            const nearTower = stateRef.current.towers.some(t => 
              Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2)) < 40
            );
            if (nearTower || isBlocked) {
              nextHitCooldown -= 1;
              if (nextHitCooldown <= 0) {
                nextDamageBoost += 1;
                nextHitCooldown = 60; // Gaining power every 60 frames (1s) of contact
                createExplosion(e.x, e.y, '#f59e0b');
              }
              if (e.type === 'barrel_dougie' && !nextHasHit) {
                nextHasHit = true;
              }
              if (e.type === 'powerfist_dougie' && !nextHasHit) {
                nextHasHit = true;
                stateRef.current.towers.forEach(t => {
                  const dist = Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
                  if (dist < 200) {
                    createExplosion(t.x, t.y, '#00f2ff', 15, 5);
                    pendingTowerModsRef.current.push({ id: t.id, damage: 0, stunDuration: 180 });
                  }
                });
                // Ice blast effect
                createExplosion(e.x, e.y, '#00f2ff', 35, 10);
                soundManager.playExplosion();
              }
              if (e.type === 'prophet_dougie' && !nextHasHit) {
                nextHasHit = true;
                // Pause player's energy generation for 120 frames (2 seconds)
                stateRef.current.energyPausedUntil = stateRef.current.frameCount + 120;
                // Golden prophet glow explosion
                createExplosion(e.x, e.y, '#eab308', 35, 10);
                soundManager.playExplosion();
              }
            }
          }

          if (e.isMegaBoss || e.type === 'megaboss') {
            if (e.megaBossPhase === 'wall') {
              // Idle wall: Stationary at enemy spawn line
              nextX = e.x;

              // Check breach threshold: When health drops to 60% or below, awaken!
              if (e.health <= e.maxHealth * 0.6) {
                setBossMessage("⚠️ WALL BREACH DETECTED! MEGA BOSS AWAKENED - APOCALYPSE PROTOCOL!");
                soundManager.playExplosion();
                soundManager.playLaser(100, 0.4);
                for (let i = 0; i < 14; i++) {
                  createExplosion(e.x + (Math.random() - 0.5) * 50, e.y + (Math.random() - 0.5) * 340, '#ff4757', 25, 9);
                  createExplosion(e.x + (Math.random() - 0.5) * 50, e.y + (Math.random() - 0.5) * 340, '#00f2ff', 20, 8);
                }
                setTimeout(() => setBossMessage(""), 5000);

                return {
                  ...e,
                  x: nextX,
                  megaBossPhase: 'active' as const,
                  speed: Number((0.22 * diffCfg.enemySpeedMult).toFixed(2)),
                };
              }

              // Periodic defensive drone spawn / shock pulse while idle
              if (nextCooldown !== undefined) {
                nextCooldown -= 1;
                if (nextCooldown <= 0) {
                  nextCooldown = 240;
                  createExplosion(e.x - 35, e.y + (Math.random() - 0.5) * 200, '#00f2ff', 12, 5);
                  const droneY1 = Math.max(80, Math.min(CANVAS_HEIGHT - 80, e.y + (Math.random() - 0.5) * 200));
                  const droneY2 = Math.max(80, Math.min(CANVAS_HEIGHT - 80, e.y + (Math.random() - 0.5) * 200));
                  clones.push(generateNewEnemy('swarmer', 0, 0, e.x - 45, droneY1));
                  clones.push(generateNewEnemy('swarmer', 0, 0, e.x - 45, droneY2));
                }
              }
            } else {
              // Active mobile phase: advance slowly towards core
              nextX -= e.speed;
            }
          } else if (!isBlocked) {
            // Ranged, Witch Doctor, Stan, Wizard Cartman and Mao Zedong behavior
            if (e.type === 'ranged' || e.type === 'witchdoctor' || e.type === 'stan' || e.type === 'grandwizardcartman' || e.type === 'maozedong') {
              const stopAt = (e.type === 'stan' || e.type === 'grandwizardcartman' || e.type === 'maozedong') ? 250 : e.type === 'ranged' ? 350 : 150;
              if (e.x > stopAt) {
                nextX -= e.speed;
              } else {
                if (nextCooldown !== undefined) {
                  nextCooldown -= 1;
                  if (nextCooldown <= 0) {
                    if (e.type === 'maozedong') {
                      // Mao Zedong summons a Communist (high HP, high damage, slow Vanguard)
                      const communistSpawnY = Math.max(60, Math.min(CANVAS_HEIGHT - 60, e.y + (Math.random() - 0.5) * 60));
                      const communist = generateNewEnemy('communist', 0, 0, e.x - 30, communistSpawnY);
                      clones.push(communist);
                      createExplosion(e.x - 20, communistSpawnY, '#ef4444', 18, 6);
                      createExplosion(e.x - 20, communistSpawnY, '#f59e0b', 12, 4);
                      soundManager.playLaser(150, 0.25);
                      showToast(t('summonCommunist'), 'warning');
                      nextCooldown = 280; // Ability cooldown
                    } else if (e.type === 'grandwizardcartman') {
                       // Flame of Udûn Charge Ability
                       stateRef.current.towers.forEach(t => {
                          const dist = Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
                          if (dist < 200) {
                             createExplosion(t.x, t.y, '#f59e0b');
                             pendingTowerModsRef.current.push({ id: t.id, damage: 60, stunDuration: 180 });
                          }
                       });
                       createExplosion(e.x, e.y, '#ff4757');
                       soundManager.playExplosion();
                       nextCooldown = 360;
                    } else {
                       const damage = e.type === 'stan' ? 3 : 1;
                       setBaseHealth(h => Math.max(0, h - damage));
                       
                       if (e.type === 'stan') {
                         // Huge AOE visual
                         createExplosion(50, e.y, '#00f2ff');
                         soundManager.playExplosion();
                         createExplosion(100, e.y, '#00f2ff');
                         createExplosion(0, e.y, '#ffffff');
                         nextCooldown = 300; // Long recharge
                       } else {
                         createExplosion(50, e.y, e.type === 'witchdoctor' ? '#a855f7' : '#ff4757');
                         soundManager.playExplosion();
                         
                         // Witch Doctor healing logic
                         let nextHealth = e.health;
                         if (e.type === 'witchdoctor') {
                           nextHealth = Math.min(e.maxHealth, e.health + (e.maxHealth * 0.2));
                         }
                         
                         return { ...e, x: nextX, fireCooldown: 120, health: nextHealth };
                       }
                    }
                  }
                }
              }
            } else {
              nextX -= e.speed;
            }
          }

          return { ...e, x: nextX, fireCooldown: nextCooldown, damageBoost: nextDamageBoost, hitCooldown: nextHitCooldown, cloneCooldown: nextCloneCooldown, hasHit: nextHasHit };
        })
          .filter(e => {
            if (e.x < 50) {
              const ninjaBuff = stateRef.current.enemies.some(mnj => 
                mnj.type === 'masterninjew' && 
                Math.sqrt(Math.pow(e.x - mnj.x, 2) + Math.pow(e.y - mnj.y, 2)) < 250
              ) ? 2 : 1;
              
              let damage = (e.isMegaBoss || e.type === 'megaboss') ? 15 : e.type === 'maozedong' ? 6 : e.type === 'communist' ? 6.5 : e.type === 'dogpoo' ? 7 : e.type === 'manbearpig' ? 5 : e.type === 'pocahontas_randy' ? 5.5 : e.type === 'randy' ? 3 : e.type === 'brave' ? 1.5 : e.type === 'cockroach' ? 0.1 : 1;
              damage *= ninjaBuff;
              
              if (e.type === 'dougie' || e.type === 'barrel_dougie' || e.type === 'powerfist_dougie' || e.type === 'prophet_dougie') {
                damage += (e.damageBoost || 0);
                if (e.type === 'barrel_dougie' && !e.hasHit) {
                  damage += 3;
                }
                if (e.type === 'powerfist_dougie' && !e.hasHit) {
                  e.hasHit = true;
                  stateRef.current.towers.forEach(t => {
                    const dist = Math.sqrt(Math.pow(e.x - t.x, 2) + Math.pow(e.y - t.y, 2));
                    if (dist < 200) {
                      createExplosion(t.x, t.y, '#00f2ff', 15, 5);
                      pendingTowerModsRef.current.push({ id: t.id, damage: 0, stunDuration: 180 });
                    }
                  });
                  createExplosion(e.x, e.y, '#00f2ff', 35, 10);
                  soundManager.playExplosion();
                }
                if (e.type === 'prophet_dougie' && !e.hasHit) {
                  e.hasHit = true;
                  stateRef.current.energyPausedUntil = stateRef.current.frameCount + 120;
                  createExplosion(e.x, e.y, '#eab308', 35, 10);
                  soundManager.playExplosion();
                }
              }
              setBaseHealth(h => Math.max(0, h - damage));
              soundManager.playHurt();
              return false;
            }
            return true;
          });
        return [...next, ...clones];
      });

      // Update Towers & Firing
      setTowers(prev => {
        const currentFrame = stateRef.current.frameCount;
        return prev.map(tower => {
          // Apply pending modifications (from enemies, e.g., stun or damage)
          const mods = pendingTowerModsRef.current.filter(m => m.id === tower.id);
          let extraDamage = 0;
          let nextStunnedUntil = tower.stunnedUntil;
          mods.forEach(m => {
            extraDamage += m.damage;
            if (m.stunDuration > 0) {
              nextStunnedUntil = Math.max(nextStunnedUntil || 0, currentFrame + m.stunDuration);
            }
          });

          // Decrement stun if needed (though we mostly just check the frame)
          if (nextStunnedUntil && nextStunnedUntil < currentFrame) {
             // Stun expired
          }

          // Check for enemy collisions
          let damageReceived = 0;
          stateRef.current.enemies.forEach(e => {
            const dist = Math.sqrt(Math.pow(e.x - tower.x, 2) + Math.pow(e.y - tower.y, 2));
            if (dist < 40) {
              if (tower.type === 'landmine') {
                damageReceived = 1; // Landmine instant death triggers explosion
              } else if (e.type === 'inuitkenny') {
                damageReceived = tower.maxHealth;
                createExplosion(tower.x, tower.y, '#ffffff');
              } else {
                // Damage tower based on enemy type
                const mnjBuff = stateRef.current.enemies.some(mnj => 
                  mnj.type === 'masterninjew' && 
                  Math.sqrt(Math.pow(e.x - mnj.x, 2) + Math.pow(e.y - mnj.y, 2)) < 250
                ) ? 2 : 1;
                
                let dmg = (e.isMegaBoss || e.type === 'megaboss') ? 0.6 : e.type === 'communist' ? 0.55 : e.type === 'dogpoo' ? 0.5 : e.type === 'maozedong' ? 0.25 : e.type === 'manbearpig' ? 0.05 : e.type === 'pocahontas_randy' ? 0.18 : e.type === 'randy' ? 0.1 : e.type === 'brave' ? 0.04 : e.type === 'boss' ? 0.04 : e.type === 'cockroach' ? 0.005 : 0.02;
                dmg *= mnjBuff;
                
                if (e.type === 'dougie' || e.type === 'barrel_dougie' || e.type === 'powerfist_dougie' || e.type === 'prophet_dougie') {
                  dmg = 0.02 + (e.damageBoost || 0) * 0.1; // Gains +0.1 dmg per stack for towers
                  if (e.type === 'barrel_dougie' && !e.hasHit) {
                    dmg += 3;
                    e.hasHit = true; // Mutating ensures we only trigger the first-hit once immediately
                    createExplosion(tower.x, tower.y, '#f59e0b', 30, 8);
                  }
                  if (e.type === 'powerfist_dougie' && !e.hasHit) {
                    e.hasHit = true; // Mutating ensures we only trigger the first-hit once immediately
                  }
                  if (e.type === 'prophet_dougie' && !e.hasHit) {
                    e.hasHit = true;
                    stateRef.current.energyPausedUntil = stateRef.current.frameCount + 120;
                    createExplosion(e.x, e.y, '#eab308', 35, 10);
                    soundManager.playExplosion();
                  }
                }
                damageReceived += dmg;
              }
              
              if (stateRef.current.frameCount % 10 === 0 && tower.type !== 'landmine') {
                 createExplosion(tower.x + (Math.random()-0.5)*20, tower.y - (Math.random()*40), '#ff4757');
              }
            }
          });

          const isDying = tower.health - damageReceived <= 0;
          if (isDying && tower.type === 'landmine') {
            // Trigger Massive AOE
            setEnemies(eps => eps.map(e => {
              const dist = Math.sqrt(Math.pow(e.x - tower.x, 2) + Math.pow(e.y - tower.y, 2));
              if (dist < LANDMINE_RANGE) {
                const splashDmg = LANDMINE_DAMAGE;
                if (e.health - splashDmg <= 0) {
                   createExplosion(e.x, e.y, '#ff4757');
                   pendingScoreRef.current += e.value;
                }
                return { ...e, health: e.health - splashDmg };
              }
              return e;
            }).filter(e => e.health > 0));
            
            createExplosion(tower.x, tower.y, '#f59e0b');
            createExplosion(tower.x + 30, tower.y, '#ff4757');
            createExplosion(tower.x - 30, tower.y, '#ff4757');
            createExplosion(tower.x, tower.y + 30, '#ff4757');
            createExplosion(tower.x, tower.y - 30, '#ff4757');
          }

          if (isDying && tower.type === 'singularity') {
            createExplosion(tower.x, tower.y, '#a855f7', 30, 8);
          }

          if (isDying && tower.type === 'megabarrier') {
            createExplosion(tower.x, tower.y, '#00f2ff', 35, 9);
          }

          // Gravitational Singularity DWA (Damage While Alive)
          // Radiates 50 continuous DWA (5 damage every 6 frames = 50 DPS) to all enemies in 160px range!
          if (tower.type === 'singularity' && !isDying) {
            if (stateRef.current.frameCount % 6 === 0) {
              setEnemies(eps => eps.map(e => {
                const dist = Math.sqrt(Math.pow(e.x - tower.x, 2) + Math.pow(e.y - tower.y, 2));
                if (dist < SINGULARITY_RANGE) {
                  const newHealth = e.health - SINGULARITY_DWA_TICK_DAMAGE;
                  if (newHealth <= 0) {
                    createExplosion(e.x, e.y, '#c084fc', 12, 5);
                    pendingScoreRef.current += e.value;
                    if (e.type === 'cyborgkenny') {
                      triggerKennyRevenge(tower.id, stateRef.current.towers);
                    }
                  }
                  return { ...e, health: newHealth, lastHitBy: tower.id };
                }
                return e;
              }).filter(e => e.health > 0));

              if (Math.random() < 0.25) {
                const angle = Math.random() * Math.PI * 2;
                const r = 20 + Math.random() * 40;
                createExplosion(tower.x + Math.cos(angle) * r, tower.y + Math.sin(angle) * r, '#a855f7', 3, 2);
              }
            }
          }

          let target = (tower.type === 'forcefield' || tower.type === 'megabarrier' || tower.type === 'singularity' || tower.type === 'landmine')
            ? null
            : stateRef.current.enemies.find(e => {
                const range = tower.type === 'puncher' ? PUNCHER_RANGE : 
                              tower.type === 'cannon' ? CANNON_RANGE : TOWER_RANGE;
                if (e.isMegaBoss || e.type === 'megaboss') {
                  const wallW = e.wallWidth || 74;
                  const wallH = e.wallHeight || 380;
                  const nearX = Math.max(e.x - wallW / 2, Math.min(e.x + wallW / 2, tower.x));
                  const nearY = Math.max(e.y - wallH / 2, Math.min(e.y + wallH / 2, tower.y));
                  const dist = Math.sqrt(Math.pow(nearX - tower.x, 2) + Math.pow(nearY - tower.y, 2));
                  const effectiveRange = Math.max(range, 380);
                  return dist < effectiveRange;
                }
                const dist = Math.sqrt(Math.pow(e.x - tower.x, 2) + Math.pow(e.y - tower.y, 2));
                return dist < range;
              }) || null;

          let nextRamp = tower.rampSpeed;
          const towelieSlow = stateRef.current.enemies.some(e => 
            e.type === 'towelie' && 
            Math.sqrt(Math.pow(e.x - tower.x, 2) + Math.pow(e.y - tower.y, 2)) < 200
          );
          
          const isStunned = nextStunnedUntil && nextStunnedUntil > currentFrame;
          
          let nextCooldown = tower.fireCooldown - (towelieSlow ? 0.3 : isStunned ? 0 : 1);

          if (target && !isStunned) {
            // Firing Logic
            if (nextCooldown <= 0) {
              const isSlowed = stateRef.current.enemies.some(e => 
                e.type === 'dragonslayer' && 
                Math.sqrt(Math.pow(e.x - tower.x, 2) + Math.pow(e.y - tower.y, 2)) < 150
              );
              
              if (tower.type === 'cyborg') {
                let damage = isSlowed ? 1 : 2;
                damage += upgrades.dps; // Apply DPS perk

                // Deal Damage
                setEnemies(eps => eps.map(e => {
                  if (e.id === target?.id) {
                    const newHealth = e.health - damage;
                    if (newHealth <= 0) {
                      createExplosion(e.x, e.y, '#00ffff');
                      pendingScoreRef.current += e.value;
                      if (e.type === 'cyborgkenny') {
                        triggerKennyRevenge(tower.id, stateRef.current.towers);
                      }
                    }
                    return { ...e, health: newHealth, lastHitBy: tower.id };
                  }
                  return e;
                }).filter(e => e.health > 0));

                soundManager.playLaser(800, 0.05);
                nextCooldown = Math.max(TOWER_MAX_SPEED, nextRamp);
                // Ramp up
                nextRamp = Math.max(TOWER_MAX_SPEED, nextRamp - RAMP_UP_RATE);
              } else if (tower.type === 'cannon') {
                // Cannon Logic
                let damage = isSlowed ? CANNON_DAMAGE / 2 : CANNON_DAMAGE;
                damage += upgrades.dps * 3; // High scaling for cannon

                const impactX = target!.isMegaBoss && target!.megaBossPhase === 'wall' ? target!.x - 35 : target!.x;
                const impactY = target!.isMegaBoss && target!.megaBossPhase === 'wall' 
                  ? Math.max(target!.y - 170, Math.min(target!.y + 170, tower.y)) 
                  : target!.y;

                setEnemies(eps => eps.map(e => {
                  let inSplash = false;
                  if (e.isMegaBoss || e.type === 'megaboss') {
                    if (e.id === target?.id) {
                      inSplash = true;
                    } else {
                      const wallW = e.wallWidth || 74;
                      const wallH = e.wallHeight || 380;
                      const nearX = Math.max(e.x - wallW / 2, Math.min(e.x + wallW / 2, impactX));
                      const nearY = Math.max(e.y - wallH / 2, Math.min(e.y + wallH / 2, impactY));
                      inSplash = Math.sqrt(Math.pow(nearX - impactX, 2) + Math.pow(nearY - impactY, 2)) < CANNON_SPLASH_RADIUS;
                    }
                  } else {
                    const dist = Math.sqrt(Math.pow(e.x - impactX, 2) + Math.pow(e.y - impactY, 2));
                    inSplash = dist < CANNON_SPLASH_RADIUS;
                  }

                  if (inSplash) {
                    const newHealth = e.health - damage;
                    if (newHealth <= 0) {
                      createExplosion(e.x, e.y, '#f59e0b');
                      pendingScoreRef.current += e.value;
                      if (e.type === 'cyborgkenny') {
                        triggerKennyRevenge(tower.id, stateRef.current.towers);
                      }
                    }
                    return { ...e, health: newHealth, lastHitBy: tower.id };
                  }
                  return e;
                }).filter(e => e.health > 0));

                soundManager.playLaser(200, 0.2);
                soundManager.playExplosion();
                nextCooldown = CANNON_COOLDOWN;
                // Impact particles
                createExplosion(impactX, impactY, '#f59e0b');
              } else {
                // Hydraulic Puncher Logic
                let damage = isSlowed ? PUNCHER_DAMAGE / 2 : PUNCHER_DAMAGE;
                damage += upgrades.dps * 2; // Extra dps for melee

                setEnemies(eps => eps.map(e => {
                  if (e.id === target?.id) {
                    const newHealth = e.health - damage;
                    if (newHealth <= 0) {
                      createExplosion(e.x, e.y, '#ff4757');
                      pendingScoreRef.current += e.value;
                      if (e.type === 'cyborgkenny') {
                        triggerKennyRevenge(tower.id, stateRef.current.towers);
                      }
                    }
                    return { ...e, health: newHealth, lastHitBy: tower.id };
                  }
                  return e;
                }).filter(e => e.health > 0));

                soundManager.playLaser(100, 0.1);
                nextCooldown = PUNCHER_BASE_COOLDOWN;
                // Punch effect (particles)
                createExplosion(target!.x, target!.y, '#ffffff', 5, 8);
              }
            }
          } else {
            // Reset ramp if no target
            if (tower.type === 'cyborg') {
              nextRamp = TOWER_BASE_SPEED;
            }
          }

          return {
            ...tower,
            targetId: target?.id || null,
            rampSpeed: nextRamp,
            fireCooldown: nextCooldown,
            health: tower.health - damageReceived - extraDamage,
            stunnedUntil: nextStunnedUntil
          };
        }).filter(t => t.health > 0);
      });

      // Process Score increment
      if (pendingScoreRef.current > 0) {
        setScore(s => s + pendingScoreRef.current);
        pendingScoreRef.current = 0;
      }

      // Update Particles & Process Queued Explosions
      if (pendingExplosionsRef.current.length > 0) {
        setParticles(prev => {
          let nextP = prev.map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            life: p.life - 0.02
          })).filter(p => p.life > 0);

          pendingExplosionsRef.current.forEach(exp => {
            const count = exp.count ?? 12;
            const velocity = exp.velocity ?? 6;
            const newParticles = Array.from({ length: count }).map(() => ({
              id: Math.random().toString(36).substr(2, 9),
              x: exp.x,
              y: exp.y,
              vx: (Math.random() - 0.5) * velocity,
              vy: (Math.random() - 0.5) * velocity,
              life: 1.0,
              color: exp.color
            }));
            nextP.push(...newParticles);
          });
          return nextP;
        });
        pendingExplosionsRef.current = [];
      } else {
        setParticles(prev => prev.map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          life: p.life - 0.02
        })).filter(p => p.life > 0));
      }

      // Clear pending modifications since they are now processed in setTowers
      pendingTowerModsRef.current = [];

      // Wave Progression
      stateRef.current.frameCount++;
      const fc = stateRef.current.frameCount;
      
      if (!stateRef.current.isBossFight) {
        stateRef.current.waveFrame++;
        if (stateRef.current.waveFrame >= 1800) {
          stateRef.current.waveFrame = 0;
          setWave(prev => {
            const next = prev + 1;
            if (next % 3 === 0) { // Every 3 waves is a sector
              const s = stateRef.current.sector;
              if (s % 10 === 0) {
                spawnMegaBoss();
              } else {
                spawnRandomBoss();
              }
            }
            return next;
          });
        }
        
        if (fc % 10 === 0) {
          setWaveProgress((stateRef.current.waveFrame / 1800) * 100);
        }
      } else {
        if (waveProgress !== 100) setWaveProgress(100);
      }

      // Check Boss Fight Completion
      if (stateRef.current.isBossFight && stateRef.current.enemies.length === 0 && fc % 60 === 0) {
        const currentSector = stateRef.current.sector;
        const wasMegaSector = currentSector % 10 === 0;
        setIsBossFight(false);
        setSector(s => s + 1);
        triggerSectorVictory(currentSector, wasMegaSector);
        setEnergy(e => Math.min(ACTUAL_ENERGY_MAX, e + (wasMegaSector ? 30 : 15)));
      }

      if (stateRef.current.baseHealth <= 0) {
        setGameOver(true);
        soundManager.stopMusic();
        if (isRecordingRef.current) {
          setTimeout(() => {
            if (isRecordingRef.current) {
              stopRecording();
            }
          }, 1800);
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, gameOver, spawnEnemy, spawnRandomBoss, spawnMegaBoss]);

  // --- Interactions ---
  const placeTower = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gameOver) return;

    const isPerkUnit = selectedTower === 'megabarrier' || selectedTower === 'singularity';
    const ppCost = selectedTower === 'megabarrier' ? MEGABARRIER_COST_PP :
                   selectedTower === 'singularity' ? SINGULARITY_COST_PP : 0;

    if (isPerkUnit) {
      if (perkPoints < ppCost) {
        showToast(t('notEnoughPP'), 'warning');
        return;
      }
    } else {
      const cost = selectedTower === 'cyborg' ? TOWER_COST : 
                   selectedTower === 'puncher' ? PUNCHER_COST : 
                   selectedTower === 'landmine' ? LANDMINE_COST : 
                   selectedTower === 'cannon' ? CANNON_COST : FORCEFIELD_COST;
      if (energy < cost) return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if clicking in placement area (left 45% of screen)
    if (x > CANVAS_WIDTH * 0.45) return;

    const baseHp = selectedTower === 'megabarrier' ? MEGABARRIER_HEALTH :
                   selectedTower === 'singularity' ? SINGULARITY_HEALTH :
                   selectedTower === 'cyborg' ? ACTUAL_TOWER_MAX_HEALTH : 
                   selectedTower === 'puncher' ? PUNCHER_HEALTH + TOWER_HP_BUFF : 
                   selectedTower === 'landmine' ? 1 : 
                   selectedTower === 'cannon' ? 80 + TOWER_HP_BUFF : FORCEFIELD_HEALTH + TOWER_HP_BUFF;

    const newTower: Tower = {
      id: Math.random().toString(36).substr(2, 9),
      x,
      y,
      targetId: null,
      rampSpeed: TOWER_BASE_SPEED,
      fireCooldown: 0,
      health: baseHp,
      maxHealth: baseHp,
      type: selectedTower
    };

    setTowers(prev => [...prev, newTower]);

    if (isPerkUnit) {
      setPerkPoints(prev => prev - ppCost);
      if (selectedTower === 'megabarrier') {
        createExplosion(x, y, '#00f2ff', 24, 8);
        soundManager.playLaser(400, 0.2);
        showToast('AEGIS MEGA-BARRIER DEPLOYED (2,500 HP)!', 'success');
      } else {
        createExplosion(x, y, '#a855f7', 30, 8);
        soundManager.playLaser(150, 0.3);
        showToast('GRAVITATIONAL SINGULARITY ACTIVE (50 DWA DPS)!', 'success');
      }
    } else {
      const cost = selectedTower === 'cyborg' ? TOWER_COST : 
                   selectedTower === 'puncher' ? PUNCHER_COST : 
                   selectedTower === 'landmine' ? LANDMINE_COST : 
                   selectedTower === 'cannon' ? CANNON_COST : FORCEFIELD_COST;
      setEnergy(prev => prev - cost);
      soundManager.playLaser(1200, 0.05);
    }
  };

  const resetGame = (modeToUse?: DifficultyMode | any) => {
    const cfg = getDifficultyConfig(typeof modeToUse === 'string' ? modeToUse : difficulty);
    const mode = cfg.id;
    setDifficulty(mode);
    setEnergy(cfg.startingEnergy);
    setEnemies([]);
    setTowers([]);
    setBaseHealth(cfg.baseHealth);
    setScore(0);
    setWave(1);
    setSector(1);
    setWaveProgress(0);
    setIsBossFight(false);
    setBossMessage("");
    setGameOver(false);
    setSelectedTower('cyborg');
    setPerkPoints(9);
    setIsPlaying(true);
    soundManager.playStart();
    soundManager.startMusic();
    stateRef.current.frameCount = 0;
    stateRef.current.waveFrame = 0;
    stateRef.current.difficulty = mode;
  };

  const frameCount = stateRef.current.frameCount;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-sleek-bg text-sleek-text-primary selection:bg-sleek-accent/30">
      {/* --- Tutorial Overlay --- */}
      <AnimatePresence>
        {showTutorial && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="max-w-md w-full bg-sleek-card border border-sleek-accent/30 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(0,242,255,0.15)]">
              <div className="p-6 border-b border-sleek-border flex items-center gap-4 bg-sleek-accent/5">
                <div className="w-10 h-10 rounded-full bg-sleek-accent/20 flex items-center justify-center text-sleek-accent shrink-0 border border-sleek-accent/30">
                  {tutorialStep === 0 ? <Cpu size={24} /> : 
                   tutorialStep === 1 ? <Zap size={24} /> :
                   tutorialStep === 2 ? <Target size={24} /> :
                   tutorialStep === 3 ? <HardDrive size={24} /> :
                   tutorialStep === 4 ? <ShoppingCart size={24} /> : <ShieldCheck size={24} />}
                </div>
                <div>
                   <h2 className="text-white font-bold uppercase tracking-tight">
                     {tutorialStep === 0 ? t('tutorialWelcome') : 
                      tutorialStep === 1 ? t('tutorialEnergy') :
                      tutorialStep === 2 ? t('tutorialPlacement') :
                      tutorialStep === 3 ? t('tutorialTowers') :
                      tutorialStep === 4 ? t('tutorialShop') : t('tutorialFinish')}
                   </h2>
                   <div className="flex gap-1 mt-1">
                      {[0, 1, 2, 3, 4, 5].map(step => (
                        <div key={step} className={`h-1 rounded-full transition-all duration-300 ${step === tutorialStep ? 'w-4 bg-sleek-accent' : 'w-1 bg-sleek-border'}`} />
                      ))}
                   </div>
                </div>
              </div>

              <div className="p-8">
                <p className="text-sleek-text-secondary leading-relaxed">
                  {tutorialStep === 0 ? t('tutorialWelcomeDesc') : 
                   tutorialStep === 1 ? t('tutorialEnergyDesc') :
                   tutorialStep === 2 ? t('tutorialPlacementDesc') :
                   tutorialStep === 3 ? t('tutorialTowersDesc') :
                   tutorialStep === 4 ? t('tutorialShopDesc') : t('tutorialFinishDesc')}
                </p>
              </div>

              <div className="p-4 bg-sleek-bg/50 border-t border-sleek-border flex justify-end gap-3">
                 {tutorialStep < 5 ? (
                   <button 
                     onClick={() => setTutorialStep(s => s + 1)}
                     className="px-6 py-2 bg-sleek-accent text-sleek-bg font-bold rounded text-xs uppercase tracking-widest hover:brightness-110">
                     {t('nextStep')}
                   </button>
                 ) : (
                   <button 
                     onClick={() => {
                       setShowTutorial(false);
                       setTutorialStep(0);
                     }}
                     className="px-6 py-2 bg-sleek-accent text-sleek-bg font-bold rounded text-xs uppercase tracking-widest hover:brightness-110">
                     {t('closeTutorial')}
                   </button>
                 )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Enemy Gallery Modal --- */}
      <AnimatePresence>
        {showGallery && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-sleek-bg/95 backdrop-blur-md p-10 flex items-center justify-center">
            <div className="max-w-4xl w-full h-[80vh] bg-sleek-card border border-sleek-border rounded-xl shadow-2xl flex flex-col overflow-hidden">
               <div className="p-6 border-b border-sleek-border flex justify-between items-center bg-sleek-bg/50">
                  <div className="flex items-center gap-3">
                    <Skull className="text-sleek-accent" size={24} />
                    <div>
                      <h2 className="text-xl font-bold uppercase tracking-tight text-white">{t('threatDatabase')}</h2>
                      <p className="text-[10px] text-sleek-text-secondary uppercase tracking-[0.2em] font-semibold">{t('enemyIntel')}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider border flex items-center gap-1.5 ${currentDifficultyConfig.badgeClass}`}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: currentDifficultyConfig.color }} />
                      <span>{t('modeActive')}: {t(currentDifficultyConfig.nameKey)}</span>
                    </div>
                    <button 
                      onClick={() => setShowGallery(false)}
                      className="p-2 hover:bg-sleek-border rounded-full transition-colors text-sleek-text-secondary hover:text-white cursor-pointer">
                      <RotateCcw size={20} />
                    </button>
                  </div>
               </div>
               
               <div className="flex-1 overflow-y-auto p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 custom-scrollbar">
                  <GalleryItem 
                    title="Mega Boss: Fortress Wall" icon={<ShieldAlert size={24} />} iconColor="text-amber-400"
                    desc="New supreme class of enemies. Spawns every 10 sectors (10, 20, 30...). Begins as an idle, fortified wall at the hostile spawn line with significantly higher HP than normal bosses. Normal towers can bombard it from across the grid. When breached at 60% HP, awakens into an Apocalypse Titan."
                    stats={{ hp: '7x BOSS HP', speed: 'IDLE -> TITAN', threat: 'MEGA BOSS' }}
                    chance="SECTOR 10+"
                    t={t}
                  />
                  <GalleryItem 
                    title="Swarmer" icon={<Target size={24} />} iconColor="text-sleek-red"
                    desc="Fast, low-health scout. Relies on numbers to overwhelm perimeter defenses."
                    stats={{ hp: 'LOW', speed: 'FAST', threat: 'MINIMAL' }}
                    chance="0.9%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Tank" icon={<ShieldAlert size={24} />} iconColor="text-sleek-red"
                    desc="Heavily armored unit designed to absorb laser fire and create openings for others."
                    stats={{ hp: 'HIGH', speed: 'SLOW', threat: 'MODERATE' }}
                    chance="0.9%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Assassin" icon={<Target size={24} />} iconColor="text-sleek-red"
                    desc="Infiltration unit equipped with hyper-speed drives. Extremely fragile but deadly if ignored."
                    stats={{ hp: 'V. LOW', speed: 'EXTREME', threat: 'CRITICAL' }}
                    chance="0.9%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Cockroach" icon={<Bug size={24} />} iconColor="text-orange-900"
                    desc="The most common pest in the simulator. Pathetic health and negligible damage, but spawns in massive swarms."
                    stats={{ hp: 'INFESTATION', speed: 'MED', threat: 'PATHETIC' }}
                    chance="90.9%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Rat Swarm" icon={<div className="w-3 h-3 bg-sleek-red rounded-full" />} iconColor=""
                    desc="Deploys in pods of 4. Weak individually but can rapidly slip through firing gaps."
                    stats={{ hp: 'WEAK', speed: 'FAST', threat: 'NUISANCE' }}
                    chance="0.6%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Sharpshooter" icon={<Activity size={24} />} iconColor="text-sleek-red"
                    desc="Ranged sniper. Holds position at x=350 to fire precision shots at the base integrity."
                    stats={{ hp: 'MED', speed: 'STATIONARY', threat: 'STRATEGIC' }}
                    chance="0.2%"
                    t={t}
                  />
                   <GalleryItem 
                    title="Witch Doctor" icon={<Skull size={24} />} iconColor="text-purple-400"
                    desc="Eldritch necromancer. Leaches core integrity to heal 20% of its maximum HP per pulse."
                    stats={{ hp: 'HIGH', speed: 'SLOW', threat: 'PRIORITY' }}
                    chance="0.7%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Many Moons" icon={<Moon size={24} />} iconColor="text-sleek-accent"
                    desc="Legendary Stan variant. Charges a massive long-range AOE blast. Exclusive to Sector End encounters."
                    stats={{ hp: 'ELITE', speed: 'SLOW', threat: 'SECTOR BOSS' }}
                    chance="BOSS"
                    t={t}
                  />
                  <GalleryItem 
                    title="Cow Stampede" icon={<Beef size={24} />} iconColor="text-orange-200"
                    desc="Beefy herd units that spawn in triplets. Fast-moving and durable frontline shock troops."
                    stats={{ hp: 'BEEFY', speed: 'FAST', threat: 'STAMPEDE' }}
                    chance="0.6%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Dragonslayer Red" icon={<Sword size={24} />} iconColor="text-red-500"
                    desc="Elite anti-cyborg specialist. Emits a 150px nullification aura that halves tower damage output."
                    stats={{ hp: 'HIGH', speed: 'MED', threat: 'SUPPRESSIVE' }}
                    chance="0.3%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Scuzzlebutt" icon={<Mountain size={24} />} iconColor="text-sleek-red"
                    desc="Ancient Sector Guardian. Possesses colossal armor. Exclusive to Sector End encounters."
                    stats={{ hp: 'COLOSSAL', speed: 'V. SLOW', threat: 'SECTOR BOSS' }}
                    chance="BOSS"
                    t={t}
                  />
                  <GalleryItem 
                    title="ManBearPig" icon={<PawPrint size={24} />} iconColor="text-sleek-red"
                    desc="The ultimate 'Super-Cereal' threat. Deals extreme damage. Exclusive to Sector End encounters."
                    stats={{ hp: 'EXTREME', speed: 'SLOW', threat: 'SECTOR BOSS' }}
                    chance="BOSS"
                    t={t}
                  />
                  <GalleryItem 
                    title="Cyborg Kenny" icon={<Cpu size={24} />} iconColor="text-orange-400"
                    desc="Revenge-driven machine. Upon death, he unleashes a digital soul-discharge that instantly incinerates his killer and all towers within 150px."
                    stats={{ hp: 'ELITE', speed: 'FAST', threat: 'SECTOR BOSS' }}
                    chance="BOSS"
                    t={t}
                  />
                  <GalleryItem 
                    title="Master Ninjew" icon={<Star size={24} />} iconColor="text-yellow-400"
                    desc="The chosen master. Emits a 250px Holy Aura that doubles the damage of all nearby enemy troops. Always moves with a squad of highly trained assassins."
                    stats={{ hp: 'COLOSSAL', speed: 'SLOW', threat: 'SECTOR BOSS' }}
                    chance="BOSS"
                    t={t}
                  />
                  <GalleryItem 
                    title="Grand Wizard Cartman" icon={<Crown size={24} />} iconColor="text-red-500"
                    desc="A monarch of unmatched durability. Every 6s, cycles his 'Flame of Udûn' charge that deals massive AOE damage and paralyses all towers within 200px for 3s."
                    stats={{ hp: 'MAXIMUM', speed: 'SLOW', threat: 'SECTOR BOSS' }}
                    chance="BOSS"
                    t={t}
                  />
                  <GalleryItem 
                    title="Mao Zedong" icon={<Star size={24} className="fill-yellow-400" />} iconColor="text-yellow-400"
                    desc="Supreme revolutionary leader. Possesses the 2nd highest HP of all bosses (slightly below Grand Wizard Cartman). Every ~4.6s, summons an armored Communist vanguard to march alongside him."
                    stats={{ hp: '2ND HIGHEST HP', speed: 'SLOW', threat: 'SECTOR BOSS' }}
                    chance="BOSS"
                    t={t}
                  />
                  <GalleryItem 
                    title="Communist (Vanguard)" icon={<ShieldAlert size={24} />} iconColor="text-red-500"
                    desc="Special elite vanguard. High health, heavy damage, slow movement. Cannot spawn naturally; only summoned through Mao Zedong's revolutionary call."
                    stats={{ hp: 'HIGH HP', speed: 'SLOW', threat: 'HEAVY VANGUARD' }}
                    chance="SUMMON ONLY"
                    t={t}
                  />
                  <GalleryItem 
                    title="Inuit Kenny" icon={<Fish size={24} />} iconColor="text-orange-300"
                    desc="Master of the frozen north. Extremely fragile, but contact results in the instant destruction of any tower."
                    stats={{ hp: 'FRAGILE', speed: 'FAST', threat: 'INSTA-KILL' }}
                    chance="1.6%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Dwarf Engineer Dougie" icon={<Wrench size={24} />} iconColor="text-yellow-500"
                    desc="Aggressive headhunter unit. Mechanically scales his attack power by +1 per second of continuous contact with defenses."
                    stats={{ hp: 'MED', speed: 'FAST', threat: 'SCALING' }}
                    chance="1.3%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Barrel Dougie" icon={<Shield size={24} />} iconColor="text-orange-500"
                    desc="Sealed in high durability armored casing. Highly aggressive runner that launches contact impacts dealing +3 massive extra damage on his first strike."
                    stats={{ hp: 'HIGH-MED', speed: 'FAST', threat: 'BURST_ATTACK' }}
                    chance="1.3%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Powerfist Dougie" icon={<Snowflake size={24} />} iconColor="text-cyan-400"
                    desc="Frozen fist of the icy peaks. Upon landing his first hit on defenses or the base, he releases a cryogenic shockwave freezing all surrounding towers inside a 200px radius for 3 seconds."
                    stats={{ hp: 'MED', speed: 'FAST', threat: 'AOE_FREEZE' }}
                    chance="1.2%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Prophet Dougie" icon={<Sparkles size={24} />} iconColor="text-yellow-400"
                    desc="A prophet of the coming storms. Upon landing his first hit on defenses or the base, he blocks player energy generation completely for 2 seconds."
                    stats={{ hp: 'MED-LOW', speed: 'FAST', threat: 'ENERGY_BLOCK' }}
                    chance="1.1%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Towelie" icon={<Square size={24} />} iconColor="text-blue-400"
                    desc="Don't forget to bring a towel! Emits a 200px aura that gets towers high, slowing their firing rate by 70%."
                    stats={{ hp: 'HIGH', speed: 'SLOW', threat: 'DEBUFF' }}
                    chance="0.4%"
                    t={t}
                  />
                  <GalleryItem 
                    title="6th Element Randy" icon={<Music size={24} />} iconColor="text-sleek-accent"
                    desc="Lord of the beat. Deals extremely high damage to core integrity and towers. Always protected by his personal security vacuums."
                    stats={{ hp: 'HIGH', speed: 'FAST', threat: 'LETHAL' }}
                    chance="0.5%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Robot Vacuum" icon={<Disc size={24} />} iconColor="text-gray-400"
                    desc="High-capacity janitorial units. Used as shields by Randy. possess significant durability for their size."
                    stats={{ hp: 'BEEFY', speed: 'SLOW', threat: 'TANK' }}
                    chance="ESCORT"
                    t={t}
                  />
                  <GalleryItem 
                    title="Pocahontas Randy" icon={<Sword size={24} />} iconColor="text-orange-400"
                    desc="Earthy chieftain. Deals even higher devastating damage to defenses and core integrity than 6th Element Randy. Escorted by courageous tribal allies."
                    stats={{ hp: 'HIGH', speed: 'FAST', threat: 'CRITICAL' }}
                    chance="0.2%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Indian Brave" icon={<Flame size={24} />} iconColor="text-amber-500"
                    desc="Tribal escorts summoned by Pocahontas Randy. They possess lower health than Robot Vacuums but strike with significantly higher offensive power."
                    stats={{ hp: 'FRAGILE', speed: 'MED', threat: 'STRIKER' }}
                    chance="ESCORT"
                    t={t}
                  />
                  <GalleryItem 
                    title="Dogpoo" icon={<Dog size={24} />} iconColor="text-amber-900"
                    desc="A dirty, messy powerhouse. Possesses extreme durability and the second highest close-quarters damage in the simulation."
                    stats={{ hp: 'BEEFY+', speed: 'MED-SLOW', threat: 'DESTRUCTIVE' }}
                    chance="0.05%"
                    t={t}
                  />
                  <GalleryItem 
                    title="Gizmo Ike" icon={<Bot size={24} />} iconColor="text-white"
                    desc="Technological prodigy. Charges an ability to create a perfect digital clone of himself every 8 seconds. Clones possess the same replication ability."
                    stats={{ hp: 'SHIELDED', speed: 'MED', threat: 'EXPONENTIAL' }}
                    chance="1.1%"
                    t={t}
                  />
               </div>
               
               <div className="p-4 bg-sleek-accent/10 border-t border-sleek-accent/20 text-center">
                  <span className="text-[10px] text-sleek-accent font-bold uppercase tracking-[0.3em]">{t('authorizedOnly')}</span>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* --- Tactical Perks Terminal Modal --- */}
      <AnimatePresence>
        {showPerksModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] bg-slate-950/90 backdrop-blur-md p-6 flex items-center justify-center pointer-events-auto"
          >
            <div className="max-w-2xl w-full bg-slate-900 border border-cyan-500/40 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.25)] flex flex-col overflow-hidden pointer-events-auto">
               <div className="p-6 border-b border-cyan-500/30 flex justify-between items-center bg-gradient-to-r from-cyan-950/80 via-slate-900 to-purple-950/80">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                      <Sparkles size={24} className="animate-pulse" />
                    </div>
                    <div>
                      <h2 className="text-xl font-black uppercase tracking-tight text-white flex items-center gap-2">
                        {t('perksTerminal')}
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                          SECTOR ADVANCED TECH
                        </span>
                      </h2>
                      <p className="text-[11px] text-cyan-300/80 font-semibold tracking-wide">
                        {t('perkPoints')}: <span className="text-white font-mono text-sm font-bold bg-cyan-950 px-2 py-0.5 rounded border border-cyan-400/40">{perkPoints} PP</span>
                        <span className="text-slate-400 ml-2 font-normal">(+3 PP earned each time you clear a Sector)</span>
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowPerksModal(false)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white cursor-pointer"
                  >
                    <RotateCcw size={18} />
                  </button>
               </div>
               
               <div className="p-6 flex flex-col gap-4 overflow-y-auto custom-scrollbar max-h-[65vh]">
                  {/* Perk 1: Aegis Quantum Mega-Barrier */}
                  <div className="p-4 rounded-xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 to-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg hover:border-cyan-400/60 transition-all">
                     <div className="flex items-start gap-3.5">
                       <div className="p-3 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 shrink-0">
                         <ShieldCheck size={26} />
                       </div>
                       <div>
                         <div className="flex items-center gap-2">
                           <h3 className="text-sm font-black text-white uppercase tracking-wider">{t('aegisMegaBarrier')}</h3>
                           <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-cyan-400 text-black uppercase">
                             2,500 HP
                           </span>
                           <span className="text-[9px] font-mono text-cyan-300 border border-cyan-500/30 px-1.5 py-0.5 rounded">
                             Over 6x Shield HP
                           </span>
                         </div>
                         <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                           {t('aegisMegaBarrierDesc')}
                         </p>
                         <div className="text-[10px] text-cyan-400 font-mono mt-1.5 flex items-center gap-2">
                           <span>• Physical collision block (45px)</span>
                           <span>• Absorbs extreme boss & swarmer damage</span>
                         </div>
                       </div>
                     </div>
                     <button
                       onClick={() => {
                         setSelectedTower('megabarrier');
                         setShowPerksModal(false);
                         showToast('Aegis Mega-Barrier selected! Click blue defensive grid to place (Costs 9 PP).', 'info');
                       }}
                       disabled={perkPoints < MEGABARRIER_COST_PP}
                       className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all shrink-0 flex items-center gap-2 cursor-pointer ${
                         perkPoints >= MEGABARRIER_COST_PP
                           ? 'bg-cyan-400 text-slate-950 hover:bg-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.5)]'
                           : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                       }`}
                     >
                       <span>{t('deployPerk')}</span>
                       <span className="font-mono bg-black/20 px-1.5 py-0.5 rounded text-[10px]">9 PP</span>
                     </button>
                  </div>

                  {/* Perk 2: Gravitational Singularity */}
                  <div className="p-4 rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-950/40 to-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg hover:border-purple-400/60 transition-all">
                     <div className="flex items-start gap-3.5">
                       <div className="p-3 rounded-lg bg-purple-500/20 border border-purple-400/40 text-purple-300 shrink-0">
                         <Disc size={26} className="animate-spin" />
                       </div>
                       <div>
                         <div className="flex items-center gap-2">
                           <h3 className="text-sm font-black text-white uppercase tracking-wider">{t('gravitationalSingularity')}</h3>
                           <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-purple-500 text-white uppercase">
                             50 DWA DPS
                           </span>
                           <span className="text-[9px] font-mono text-purple-300 border border-purple-500/30 px-1.5 py-0.5 rounded">
                             &gt; Puncher DWA
                           </span>
                         </div>
                         <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                           {t('gravitationalSingularityDesc')}
                         </p>
                         <div className="text-[10px] text-purple-300 font-mono mt-1.5 flex items-center gap-2">
                           <span>• Continuously radiates 50 DWA to all enemies within 160px</span>
                           <span>• Puncher: 12 dmg/s single-target</span>
                         </div>
                       </div>
                     </div>
                     <button
                       onClick={() => {
                         setSelectedTower('singularity');
                         setShowPerksModal(false);
                         showToast('Gravitational Singularity selected! Click blue defensive grid to place (Costs 12 PP).', 'info');
                       }}
                       disabled={perkPoints < SINGULARITY_COST_PP}
                       className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all shrink-0 flex items-center gap-2 cursor-pointer ${
                         perkPoints >= SINGULARITY_COST_PP
                           ? 'bg-purple-500 text-white hover:bg-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                           : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                       }`}
                     >
                       <span>{t('deployPerk')}</span>
                       <span className="font-mono bg-black/20 px-1.5 py-0.5 rounded text-[10px]">12 PP</span>
                     </button>
                  </div>

                  {/* Perk 3: Sub-Atomic EMP Shockwave */}
                  <div className="p-4 rounded-xl border border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-slate-900 to-rose-950/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg hover:border-amber-400/60 transition-all">
                     <div className="flex items-start gap-3.5">
                       <div className="p-3 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 shrink-0">
                         <Zap size={26} className="animate-bounce" />
                       </div>
                       <div>
                         <div className="flex items-center gap-2">
                           <h3 className="text-sm font-black text-white uppercase tracking-wider">{t('subatomicShockwave')}</h3>
                           <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500 text-black uppercase">
                             HIGHEST PP
                           </span>
                           <span className="text-[9px] font-mono text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded">
                             Field-Wide EMP
                           </span>
                         </div>
                         <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                           {t('subatomicShockwaveDesc')}
                         </p>
                         <div className="text-[10px] text-amber-300 font-mono mt-1.5 flex flex-col gap-0.5">
                           <span>⚡ Instant kill on ALL Cockroaches</span>
                           <span>💥 Heavy Tank impact: 75% max HP damage + 5-second stun</span>
                           <span>🛡️ Boss chip: 120 direct health damage</span>
                         </div>
                       </div>
                     </div>
                     <button
                       onClick={() => {
                         setShowPerksModal(false);
                         triggerShockwavePerk();
                       }}
                       disabled={perkPoints < SHOCKWAVE_COST_PP}
                       className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all shrink-0 flex items-center gap-2 cursor-pointer ${
                         perkPoints >= SHOCKWAVE_COST_PP
                           ? 'bg-gradient-to-r from-amber-400 to-rose-500 text-black font-black hover:brightness-110 shadow-[0_0_20px_rgba(245,158,11,0.6)]'
                           : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                       }`}
                     >
                       <Zap size={14} />
                       <span>{t('detonateShockwave')}</span>
                       <span className="font-mono bg-black/20 px-1.5 py-0.5 rounded text-[10px]">15 PP</span>
                     </button>
                  </div>
               </div>
               
               <div className="p-4 bg-slate-950/80 border-t border-cyan-500/20 text-center flex items-center justify-between px-6">
                  <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-[0.2em]">
                    Cleared Sectors award +3 PP each
                  </span>
                  <button
                    onClick={() => {
                      setPerkPoints(p => p + 3);
                      showToast('+3 Perk Points added!', 'success');
                    }}
                    className="text-[10px] text-slate-400 hover:text-cyan-300 underline cursor-pointer"
                  >
                    +3 PP (Test/Cheat)
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* --- Upgrade Shop Modal --- */}
      <AnimatePresence>
        {showShop && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-sleek-bg/95 backdrop-blur-md p-10 flex items-center justify-center pointer-events-auto">
            <div className="max-w-xl w-full bg-sleek-card border border-sleek-border rounded-xl shadow-2xl flex flex-col overflow-hidden pointer-events-auto">
               <div className="p-6 border-b border-sleek-border flex justify-between items-center bg-sleek-bg/50">
                  <div className="flex items-center gap-3">
                    <ShoppingCart className="text-sleek-accent" size={24} />
                    <div>
                      <h2 className="text-xl font-bold uppercase tracking-tight text-white">{t('tacticalShop')}</h2>
                      <p className="text-[10px] text-sleek-text-secondary uppercase tracking-[0.2em] font-semibold text-sleek-accent">{t('availableData')}: {score.toLocaleString()}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowShop(false)}
                    className="p-2 hover:bg-sleek-border rounded-full transition-colors text-sleek-text-secondary hover:text-white cursor-pointer">
                    <RotateCcw size={20} />
                  </button>
               </div>
               
               <div className="p-6 flex flex-col gap-4 overflow-y-auto custom-scrollbar max-h-[60vh]">
                  <ShopItem 
                    title={t('weaponOverclock')}
                    desc={t('weaponOverclockDesc')}
                    cost={2000 * (upgrades.dps + 1)}
                    icon={<TrendingUp size={20} />}
                    current={`${t('level')} ${upgrades.dps}`}
                    onBuy={() => {
                      const cost = 2000 * (upgrades.dps + 1);
                      if (score >= cost) {
                        setScore(s => s - cost);
                        setUpgrades(u => ({ ...u, dps: u.dps + 1 }));
                        soundManager.playVictory();
                      }
                    }}
                    canAfford={score >= 2000 * (upgrades.dps + 1)}
                  />
                  <ShopItem 
                    title={t('reinforcedChassis')}
                    desc={t('reinforcedChassisDesc')}
                    cost={1500 * (upgrades.towerHp + 1)}
                    icon={<ShieldAlert size={20} />}
                    current={`+${upgrades.towerHp * 5} HP`}
                    onBuy={() => {
                      const cost = 1500 * (upgrades.towerHp + 1);
                      if (score >= cost) {
                        setScore(s => s - cost);
                        setUpgrades(u => ({ ...u, towerHp: u.towerHp + 1 }));
                        soundManager.playVictory();
                      }
                    }}
                    canAfford={score >= 1500 * (upgrades.towerHp + 1)}
                  />
                  <ShopItem 
                    title={t('energyMatrix')}
                    desc={t('energyMatrixDesc')}
                    cost={3000 * (upgrades.energyCap + 1)}
                    icon={<Zap size={20} />}
                    current={`${ACTUAL_ENERGY_MAX} ${t('max')}`}
                    onBuy={() => {
                      const cost = 3000 * (upgrades.energyCap + 1);
                      if (score >= cost) {
                        setScore(s => s - cost);
                        setUpgrades(u => ({ ...u, energyCap: u.energyCap + 1 }));
                        soundManager.playVictory();
                      }
                    }}
                    canAfford={score >= 3000 * (upgrades.energyCap + 1)}
                  />
               </div>
               
               <div className="p-4 bg-sleek-accent/5 border-t border-sleek-border flex justify-between items-center">
                  <span className="text-[10px] text-sleek-text-secondary font-bold uppercase tracking-widest leading-none">{t('selectEnhancement')}</span>
                  <button 
                    onClick={() => setShowShop(false)}
                    className="text-xs font-bold text-sleek-accent hover:underline uppercase cursor-pointer">{t('returnToArena')}</button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Header --- */}
      <header className="h-[60px] px-8 bg-sleek-card border-b border-sleek-border flex items-center justify-between z-50">
        <div className="flex items-center gap-3 font-extrabold tracking-wider text-sleek-accent uppercase">
          <Cpu size={24} strokeWidth={2.5} />
          <span>{t('title')}</span>
        </div>
        <div className="flex gap-3 items-center">
          {/* Difficulty Selector in Header */}
          <div className="hidden sm:flex bg-sleek-bg items-center rounded-md border border-sleek-border p-1 gap-1">
            {(['easy', 'medium', 'hard', 'impossible'] as DifficultyMode[]).map((mode) => {
              const cfg = DIFFICULTY_CONFIGS[mode];
              const isActive = difficulty === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleSelectDifficulty(mode)}
                  className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive 
                      ? `${cfg.activeBgClass} ${cfg.textClass} border ${cfg.activeBorderClass}` 
                      : 'text-sleek-text-secondary hover:text-white hover:bg-sleek-card border border-transparent'
                  }`}
                  title={t(cfg.descKey)}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cfg.color }} />
                  {t(cfg.nameKey)}
                </button>
              );
            })}
          </div>

          <div className="flex bg-sleek-bg items-center rounded-md border border-sleek-border p-1">
             <Languages size={14} className="mx-2 text-sleek-text-secondary" />
             <select 
               value={language}
               onChange={(e) => setLanguage(e.target.value as Language)}
               className="bg-transparent text-[10px] font-bold text-white outline-none cursor-pointer uppercase pr-2"
             >
               <option value="en">English</option>
               <option value="es">Español</option>
               <option value="fr">Français</option>
               <option value="de">Deutsch</option>
               <option value="zh">中文</option>
             </select>
          </div>
          <button 
            onClick={() => setIsMuted(prev => !prev)}
            className="flex items-center gap-2 bg-sleek-bg p-2 rounded-md border border-sleek-border text-sleek-text-secondary hover:text-white transition-colors"
            title={isMuted ? t('unmute') : t('mute')}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <button
            onClick={downloadOST}
            disabled={isDownloadingOst}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 hover:text-white hover:bg-cyan-900/60 hover:border-cyan-400 transition-all text-xs font-bold cursor-pointer shadow-[0_0_12px_rgba(6,182,212,0.15)] disabled:opacity-50"
            title={t('downloadOstTooltip')}
          >
            {isDownloadingOst ? (
              <>
                <Disc size={13} className="animate-spin text-cyan-300" />
                <span className="font-mono text-[10px] tracking-wider uppercase">
                  {ostDownloadPercent !== null ? `${ostDownloadPercent}%` : t('downloadingOst')}
                </span>
              </>
            ) : (
              <>
                <Music size={13} className="text-cyan-400" />
                <Download size={12} className="text-cyan-300" />
                <span className="text-[10px] tracking-wider uppercase font-bold">
                  {t('downloadOst')}
                </span>
              </>
            )}
          </button>
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-bold transition-all cursor-pointer ${
              isRecording
                ? 'bg-red-600 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse'
                : 'bg-sleek-bg border-sleek-border text-sleek-text-secondary hover:text-white hover:border-red-500/50'
            }`}
            title={isRecording ? t('stopAndDownload') : t('recordGameplay')}
          >
            {isRecording ? (
              <>
                <Square size={12} fill="currentColor" />
                <span className="font-mono text-[11px]">{formatDuration(recordDuration)}</span>
              </>
            ) : (
              <>
                <Video size={13} className="text-red-400" />
                <span className="text-[10px] tracking-wider uppercase">{t('recordRun')}</span>
              </>
            )}
          </button>
          <div className="bg-sleek-accent-dim text-sleek-accent px-2 py-1 rounded border border-sleek-accent/20 text-xs font-bold uppercase tracking-wider">
            {t('sector')} {sector}
          </div>
          <div className="bg-sleek-accent-dim text-sleek-accent px-2 py-1 rounded border border-sleek-accent/20 text-xs font-bold uppercase tracking-wider">
            {t('wave')} {wave}
          </div>
          <div className="bg-sleek-accent-dim text-sleek-accent px-2 py-1 rounded border border-sleek-accent/20 text-xs font-bold uppercase tracking-wider">
            {t('sciFiTheme')}
          </div>
        </div>
      </header>

      {/* --- Main Contents --- */}
      <main className="flex-1 grid grid-cols-[280px_1fr_280px] bg-sleek-border gap-[1px] overflow-hidden">
        {/* Left Panel: Metrics */}
        <aside className="bg-sleek-bg p-5 flex flex-col gap-6 h-full overflow-y-auto custom-scrollbar">
          <section className="flex flex-col gap-4">
            <h2 className="text-[11px] uppercase tracking-[2px] text-sleek-text-secondary">{t('coreMetrics')}</h2>
            
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-sleek-text-secondary">{t('integrity')}</span>
                <span className="font-semibold tabular-nums" style={{ color: currentDifficultyConfig.color }}>
                  {baseHealth} / {currentMaxBaseHealth}
                </span>
              </div>
              <div className="w-full h-[6px] bg-[#334155] rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: '100%' }}
                  animate={{ width: `${Math.max(0, Math.min(100, (baseHealth / currentMaxBaseHealth) * 100))}%` }}
                  className="h-full transition-all duration-300"
                  style={{ backgroundColor: currentDifficultyConfig.color }}
                />
              </div>
            </div>

            <div className="flex justify-between py-2 border-b border-sleek-border text-xs">
              <span className="text-sleek-text-secondary">{t('dataCorrupted')}</span>
              <span className="text-sleek-accent font-semibold tabular-nums">{score.toLocaleString()}</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-sleek-border text-xs">
              <span className="text-sleek-text-secondary">{t('energyCost')} (Cyborg)</span>
              <span className="text-sleek-accent font-semibold font-mono">{TOWER_COST}</span>
            </div>
            
            <div className="flex justify-between py-2 border-b border-sleek-border text-xs">
              <span className="text-sleek-text-secondary">{t('rampUpRate')}</span>
              <span className="text-sleek-accent font-semibold">+{RAMP_UP_RATE * 60}/sec</span>
            </div>

            <div className="flex justify-between py-2 border-b border-sleek-border text-xs">
              <span className="text-sleek-text-secondary flex items-center gap-1">
                <Sparkles size={12} className="text-cyan-400" /> {t('perkPoints')}
              </span>
              <span className="text-cyan-300 font-bold font-mono">{perkPoints} PP</span>
            </div>

            {/* Combat Protocol Card */}
            <div className={`p-3 rounded-lg border ${currentDifficultyConfig.borderClass} ${currentDifficultyConfig.bgClass} flex flex-col gap-2 mt-1`}>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-sleek-text-secondary">{t('combatMode')}</span>
                <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded border ${currentDifficultyConfig.badgeClass}`}>
                  {t(currentDifficultyConfig.badgeKey)}
                </span>
              </div>
              <div className="text-xs font-black uppercase tracking-tight text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: currentDifficultyConfig.color }} />
                {t(currentDifficultyConfig.nameKey)}
              </div>
              <p className="text-[10px] text-sleek-text-secondary leading-relaxed">
                {t(currentDifficultyConfig.descKey)}
              </p>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-1.5 border-t border-white/10 text-[9px] font-mono">
                <div className="flex justify-between">
                  <span className="text-sleek-text-secondary">{t('hostileHp')}:</span>
                  <span className="font-bold text-white">{currentDifficultyConfig.enemyHealthMult}x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sleek-text-secondary">{t('hostileSpeed')}:</span>
                  <span className="font-bold text-white">{currentDifficultyConfig.enemySpeedMult}x</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sleek-text-secondary">{t('energyRate')}:</span>
                  <span className="font-bold text-white">{(currentDifficultyConfig.energyRechargeMs / 1000).toFixed(2)}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sleek-text-secondary">{t('scoreMultiplier')}:</span>
                  <span className="font-bold text-white">{currentDifficultyConfig.scoreMult}x</span>
                </div>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-2.5 pt-4 border-t border-sleek-border/60">
            <div className="flex items-center justify-between">
              <h2 className="text-[11px] uppercase tracking-[2px] text-sleek-text-secondary flex items-center gap-1.5 font-bold">
                <Sliders size={12} className="text-cyan-400" />
                {t('simulationUtility')}
              </h2>
              <span className="text-[9px] font-mono text-cyan-400/80 uppercase bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-400/30">
                SCROLLABLE
              </span>
            </div>
            <button 
              onClick={downloadOST}
              disabled={isDownloadingOst}
              className="w-full p-2.5 bg-sleek-card border border-cyan-500/40 text-cyan-400 hover:text-white hover:bg-cyan-950/50 hover:border-cyan-400 rounded-md text-xs font-bold transition-all flex items-center justify-between gap-2 uppercase tracking-wider shadow-[0_0_12px_rgba(6,182,212,0.15)] group cursor-pointer disabled:opacity-50"
              title={t('downloadOstTooltip')}
            >
              <div className="flex items-center gap-2">
                {isDownloadingOst ? (
                  <Disc size={14} className="animate-spin text-cyan-300" />
                ) : (
                  <Music size={14} className="group-hover:scale-110 transition-transform text-cyan-400" />
                )}
                <span>
                  {isDownloadingOst 
                    ? (ostDownloadPercent !== null ? `DOWNLOADING ${ostDownloadPercent}%` : t('downloadingOst')) 
                    : t('downloadOst')}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-500/30 text-cyan-300 font-bold">
                  MP3
                </span>
                <Download size={13} className="group-hover:translate-y-0.5 transition-transform" />
              </div>
            </button>
            <button 
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-full p-3 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-2 uppercase tracking-wider cursor-pointer ${
                isRecording 
                  ? 'bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.5)] animate-pulse' 
                  : 'bg-sleek-card border border-red-500/40 text-red-400 hover:bg-red-500/10 hover:border-red-500'
              }`}
            >
              {isRecording ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  <Square size={14} fill="currentColor" /> 
                  <span>{t('stopAndDownload')} ({formatDuration(recordDuration)})</span>
                </>
              ) : (
                <>
                  <Video size={14} className="text-red-400" />
                  <span>{t('recordGameplay')}</span>
                </>
              )}
            </button>
            <button 
              onClick={() => setShowPerksModal(true)}
              className="w-full p-3 bg-gradient-to-r from-cyan-950 via-slate-900 to-purple-950 border border-cyan-400/50 text-cyan-300 rounded-md text-xs font-bold hover:brightness-125 transition-all flex items-center justify-between gap-2 uppercase tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.2)] cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-cyan-400 group-hover:rotate-12 transition-transform" />
                <span>{t('perksTerminal')}</span>
              </div>
              <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-mono font-black px-2 py-0.5 rounded border border-cyan-400/40">
                {perkPoints} PP
              </span>
            </button>
            <button 
              onClick={() => setShowShop(true)}
              className="w-full p-3 bg-sleek-accent text-sleek-bg rounded-md text-xs font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2 uppercase tracking-wider shadow-[0_0_15px_rgba(0,242,255,0.2)]">
              <ShoppingCart size={14} /> {t('tacticalShop')}
            </button>
            <button 
              onClick={() => setShowTutorial(true)}
              className="w-full p-3 bg-sleek-card border border-sleek-accent/30 text-sleek-accent rounded-md text-xs font-bold hover:bg-sleek-accent/10 transition-all flex items-center justify-center gap-2 uppercase tracking-wider">
              <Zap size={14} /> Tutorial
            </button>
            <button 
              onClick={() => setShowGallery(true)}
              className="w-full p-3 bg-sleek-accent text-sleek-bg rounded-md text-xs font-bold hover:brightness-110 transition-all flex items-center justify-center gap-2 uppercase tracking-wider">
              <Skull size={14} /> {t('intelligenceDatabase')}
            </button>
            <button 
              onClick={() => resetGame()}
              className="w-full p-3 bg-sleek-card border border-sleek-border text-white rounded-md text-xs font-semibold hover:bg-sleek-border transition-colors flex items-center justify-center gap-2">
              <RotateCcw size={14} /> {t('resetArena')}
            </button>
          </section>
        </aside>

        {/* Center: Simulation Area */}
        <section className="relative simulation-gradient overflow-hidden cursor-crosshair group" onClick={placeTower}>
          <div className="absolute inset-0 grid-overlay opacity-20 pointer-events-none" />
          
          {/* Active Recording Arena Overlay */}
          {isRecording && (
            <div className="absolute top-4 right-4 z-40 flex items-center gap-2 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-red-500/50 shadow-lg pointer-events-none">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
              </span>
              <span className="text-[11px] font-mono font-bold text-red-400 uppercase tracking-widest">
                REC {formatDuration(recordDuration)}
              </span>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-red-500/20 text-red-300 font-black">
                MP4
              </span>
            </div>
          )}
          
          {/* Wave Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/5 z-50 overflow-hidden pointer-events-none">
             <motion.div 
               className="h-full bg-sleek-accent shadow-[0_0_10px_#00f2ff]"
               animate={{ width: `${waveProgress}%` }}
               transition={{ type: 'spring', damping: 30, stiffness: 200 }}
             />
          </div>

          {/* Boss / Event Overlay */}
          <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none flex flex-col items-center z-40">
              <AnimatePresence>
                {bossMessage && !showSectorSuccess && (
                   <motion.div 
                     initial={{ y: -50, scale: 0.8, opacity: 0 }}
                     animate={{ y: 0, scale: 1, opacity: 1 }}
                     exit={{ y: -20, opacity: 0 }}
                     className="bg-red-600/90 text-white px-8 py-3 rounded-full border-2 border-white shadow-[0_0_30px_rgba(255,0,0,0.5)] font-black text-2xl italic tracking-tighter animate-pulse mb-6">
                     {bossMessage}
                   </motion.div>
                )}
              </AnimatePresence>

              {/* Sector Success Overlay */}
              <AnimatePresence>
                {showSectorSuccess && (
                  <motion.div 
                    initial={{ scale: 0, opacity: 0, rotate: -10 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 2, opacity: 0 }}
                    className="flex flex-col items-center gap-4 py-20 pointer-events-none"
                  >
                    <motion.div 
                      className="text-7xl font-black text-white italic tracking-tighter drop-shadow-[0_0_20px_#00f2ff] select-none"
                      animate={{ 
                        textShadow: [
                          '0 0 20px #00f2ff',
                          '0 0 40px #00f2ff',
                          '0 0 20px #00f2ff'
                        ]
                      }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      {t('sectorClear')}
                    </motion.div>
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="bg-sleek-accent text-sleek-bg px-6 py-2 rounded-md font-black uppercase text-sm tracking-widest shadow-lg"
                    >
                      {t('protocolsUnlocked')}
                    </motion.div>
                    <div className="flex gap-4 mt-4">
                       <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
                          <Star className="text-yellow-400" size={32} />
                       </motion.div>
                       <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
                          <Trophy className="text-sleek-accent" size={32} />
                       </motion.div>
                       <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }}>
                          <Star className="text-yellow-400" size={32} />
                       </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
             
             {isBossFight && enemies.some(e => e.id.toString().startsWith("boss-")) && (
               <div className="w-1/2 flex flex-col gap-2 bg-black/75 p-4 rounded-xl border border-red-500/40 backdrop-blur-md shadow-2xl">
                  {enemies.filter(e => e.id.toString().startsWith("boss-")).map(boss => (
                    <div key={boss.id} className="flex flex-col gap-1">
                       <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em]">
                          <span className={`flex items-center gap-1.5 ${boss.isMegaBoss ? 'text-amber-400 font-extrabold' : 'text-red-500'}`}>
                            {boss.isMegaBoss ? <ShieldAlert size={13} className="text-amber-400 animate-pulse" /> : <Skull size={10} />}
                            {boss.isMegaBoss ? (
                              <span>
                                [MEGA BOSS] {boss.megaBossName} ({boss.megaBossPhase === 'wall' ? 'IDLE FORTRESS WALL' : 'AWAKENED TITAN'})
                              </span>
                            ) : (
                              <span>{t('bossIntegrity')}</span>
                            )}
                          </span>
                          <span className={`tabular-nums font-mono ${boss.isMegaBoss ? 'text-amber-300 font-bold' : 'text-red-400'}`}>
                            {Math.round(boss.health).toLocaleString()} / {boss.maxHealth.toLocaleString()} HP
                          </span>
                       </div>
                       <div className={`w-full h-3.5 rounded-full overflow-hidden border ${boss.isMegaBoss ? 'bg-amber-950/60 border-amber-500/50 shadow-[0_0_15px_rgba(245,158,11,0.4)]' : 'bg-red-950/50 border-red-500/30'}`}>
                          <motion.div 
                            initial={{ width: '100%' }}
                            animate={{ width: `${Math.max(0, Math.min(100, (boss.health / boss.maxHealth) * 100))}%` }}
                            transition={{ type: 'spring', damping: 20 }}
                            className={`h-full ${boss.isMegaBoss ? 'bg-gradient-to-r from-amber-600 via-rose-500 to-amber-300 shadow-[0_0_20px_#f59e0b]' : 'bg-gradient-to-r from-red-600 via-red-500 to-red-400 shadow-[0_0_15px_#ef4444]'}`}
                          />
                       </div>
                    </div>
                  ))}
               </div>
             )}
          </div>
          
          <DefenseAreaIndicator type={selectedTower} />

          {!isPlaying && !gameOver && (
            <div className="absolute inset-0 z-30 backdrop-blur-md flex items-center justify-center bg-black/60 p-6 pointer-events-auto">
              <motion.div 
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="max-w-2xl w-full bg-sleek-card/95 border border-sleek-border rounded-xl p-6 shadow-2xl backdrop-blur-lg flex flex-col items-center gap-5 text-center"
              >
                <div>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full animate-ping bg-sleek-accent" />
                    <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-sleek-accent">
                      {t('combatMode')}
                    </span>
                  </div>
                  <h2 className="text-2xl font-black italic uppercase tracking-wider text-white">
                    {t('selectProtocolPrompt')}
                  </h2>
                  <p className="text-xs text-sleek-text-secondary mt-1 max-w-md mx-auto">
                    {t('protocolDesc')}
                  </p>
                </div>

                {/* 4 Mode Selection Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full text-left">
                  {(['easy', 'medium', 'hard', 'impossible'] as DifficultyMode[]).map((mode) => {
                    const cfg = DIFFICULTY_CONFIGS[mode];
                    const isSelected = difficulty === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => handleSelectDifficulty(mode)}
                        className={`p-3 rounded-lg border transition-all flex flex-col gap-2 relative cursor-pointer text-left ${
                          isSelected
                            ? `${cfg.activeBorderClass} ${cfg.activeBgClass} shadow-lg scale-[1.02]`
                            : 'border-sleek-border/70 bg-sleek-bg/60 hover:border-sleek-border hover:bg-sleek-card/80 opacity-80 hover:opacity-100'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute -top-2.5 right-2 px-1.5 py-0.5 rounded text-[8px] font-black uppercase tracking-wider bg-white text-black">
                            ACTIVE
                          </div>
                        )}
                        <div className="flex items-center justify-between">
                          <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded border ${cfg.badgeClass}`}>
                            {t(cfg.badgeKey)}
                          </span>
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cfg.color }} />
                        </div>
                        <div>
                          <div className="text-sm font-black uppercase text-white tracking-wide">
                            {t(cfg.nameKey)}
                          </div>
                          <div className="text-[9px] text-sleek-text-secondary leading-tight mt-0.5 line-clamp-2">
                            {t(cfg.descKey)}
                          </div>
                        </div>
                        <div className="pt-2 border-t border-white/5 flex flex-col gap-0.5 text-[8.5px] font-mono mt-auto">
                          <div className="flex justify-between text-sleek-text-secondary">
                            <span>Base HP:</span>
                            <span className="text-white font-bold">{cfg.baseHealth}</span>
                          </div>
                          <div className="flex justify-between text-sleek-text-secondary">
                            <span>Hostile HP:</span>
                            <span className="text-white font-bold">{cfg.enemyHealthMult}x</span>
                          </div>
                          <div className="flex justify-between text-sleek-text-secondary">
                            <span>Recharge:</span>
                            <span className="text-white font-bold">{(cfg.energyRechargeMs / 1000).toFixed(2)}s</span>
                          </div>
                          <div className="flex justify-between text-sleek-text-secondary">
                            <span>Score:</span>
                            <span className="text-white font-bold">{cfg.scoreMult}x</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto justify-center">
                  <motion.button 
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setIsPlaying(true);
                      soundManager.playStart();
                      soundManager.startMusic();
                    }}
                    className="w-full sm:w-auto px-10 py-3 rounded-lg font-bold uppercase text-xs tracking-widest transition-all text-sleek-bg flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    style={{ 
                      backgroundColor: currentDifficultyConfig.color,
                      boxShadow: `0 0 25px ${currentDifficultyConfig.color}66`
                    }}
                  >
                    <Play size={16} fill="currentColor" />
                    {t('initiateSequence')} ({t(currentDifficultyConfig.nameKey)})
                  </motion.button>

                  <button
                    type="button"
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`w-full sm:w-auto px-5 py-3 rounded-lg font-bold uppercase text-xs tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border ${
                      isRecording
                        ? 'bg-red-600 text-white border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                        : 'bg-sleek-bg border-sleek-border text-sleek-text-secondary hover:text-white hover:border-red-500/50'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                        <Square size={14} fill="currentColor" />
                        <span>{t('stopAndDownload')} ({formatDuration(recordDuration)})</span>
                      </>
                    ) : (
                      <>
                        <Video size={14} className="text-red-400" />
                        <span>{t('recordRun')} (MP4)</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={downloadOST}
                    disabled={isDownloadingOst}
                    className="w-full sm:w-auto px-5 py-3 rounded-lg font-bold uppercase text-xs tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer border border-cyan-500/40 bg-cyan-950/40 text-cyan-300 hover:text-white hover:bg-cyan-900/60 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.15)] disabled:opacity-50"
                    title={t('downloadOstTooltip')}
                  >
                    {isDownloadingOst ? (
                      <>
                        <Disc size={14} className="animate-spin text-cyan-300" />
                        <span>{ostDownloadPercent !== null ? `DOWNLOADING ${ostDownloadPercent}%` : t('downloadingOst')}</span>
                      </>
                    ) : (
                      <>
                        <Music size={14} className="text-cyan-400" />
                        <Download size={14} />
                        <span>{t('downloadOst')}</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {/* Gameplay Rendering */}
          <div className="absolute inset-0 pointer-events-none">
            {particles.map(p => (
              <div key={p.id} className="absolute w-[2px] h-[2px] rounded-full"
                   style={{ left: p.x, top: p.y, backgroundColor: p.color, opacity: p.life }} />
            ))}

            <svg className="absolute inset-0 w-full h-full">
              {towers.map(t => {
                if (t.type === 'landmine') return null;
                const target = enemies.find(e => e.id === t.targetId);
                if (!target) return null;

                const txTargetX = target.isMegaBoss && target.megaBossPhase === 'wall' ? target.x - 35 : target.x;
                const txTargetY = target.isMegaBoss && target.megaBossPhase === 'wall' 
                  ? Math.max(target.y - 170, Math.min(target.y + 170, t.y - 15)) 
                  : target.y;
                
                if (t.type === 'cannon') {
                  const intensity = Math.max(0, 1 - t.fireCooldown / CANNON_COOLDOWN);
                  if (t.fireCooldown > CANNON_COOLDOWN - 5) {
                    return (
                      <g key={`shot-${t.id}`}>
                        <line 
                          x1={t.x} y1={t.y - 15} x2={txTargetX} y2={txTargetY}
                          stroke="#f59e0b" strokeWidth={4}
                          strokeDasharray="10,5" />
                        <circle cx={txTargetX} cy={txTargetY} r={CANNON_SPLASH_RADIUS} fill="#f59e0b" fillOpacity={0.2} />
                      </g>
                    );
                  }
                  return null;
                }

                const intensity = (TOWER_BASE_SPEED - t.rampSpeed) / (TOWER_BASE_SPEED - TOWER_MAX_SPEED);
                return (
                  <g key={`laser-${t.id}`}>
                    <line 
                      x1={t.x} y1={t.y - 15} x2={txTargetX} y2={txTargetY}
                      stroke="white" strokeWidth={1 + intensity * 2}
                      className="animate-pulse"
                      style={{ filter: `drop-shadow(0 0 ${4 + intensity * 6}px ${intensity > 0.5 ? '#ff4757' : '#00f2ff'})` }} />
                    <circle cx={t.x} cy={t.y - 15} r={2 + intensity * 4} fill="white" />
                  </g>
                );
              })}
            </svg>

            {towers.map(tower => (
              <div key={tower.id} className="absolute flex flex-col items-center" style={{ 
                left: tower.x - (tower.type === 'megabarrier' ? 32 : tower.type === 'singularity' ? 32 : tower.type === 'forcefield' ? 30 : 20), 
                top: tower.y - (tower.type === 'puncher' ? 45 : tower.type === 'megabarrier' ? 34 : tower.type === 'singularity' ? 34 : tower.type === 'forcefield' ? 30 : tower.type === 'landmine' ? 16 : 35) 
              }}>
                {tower.stunnedUntil && tower.stunnedUntil > frameCount && (
                  <div className="absolute -top-6 z-20 flex flex-col items-center pointer-events-none">
                     <Zap size={24} className="text-yellow-500 animate-pulse fill-yellow-500/20" />
                     <span className="text-[8px] font-black text-yellow-500 uppercase bg-black/80 px-1 rounded border border-yellow-500/50">{t('stunned')}</span>
                  </div>
                )}
                {tower.type === 'cyborg' ? (
                  <div className="w-10 h-14 bg-sleek-accent rounded-sm border-2 border-white shadow-[0_0_20px_rgba(0,242,255,0.2)] p-1 flex flex-col items-center justify-between">
                     <div className="w-full h-2 bg-white/20 rounded-sm" />
                     <div className="w-6 h-6 rounded-full bg-sleek-bg border border-white flex items-center justify-center">
                        <Zap size={10} className="text-white" />
                     </div>
                     <div className="w-full h-1 bg-white/40 rounded-full overflow-hidden">
                        <div className="h-full bg-sleek-bg" style={{ width: `${(tower.rampSpeed / TOWER_BASE_SPEED) * 100}%` }} />
                     </div>
                     <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden mt-0.5">
                        <div className="h-full bg-sleek-red" style={{ width: `${(tower.health / tower.maxHealth) * 100}%` }} />
                     </div>
                  </div>
                ) : tower.type === 'puncher' ? (
                  <div className="w-12 h-16 bg-sleek-red rounded-md border-2 border-white shadow-[0_0_20px_rgba(255,71,87,0.3)] p-1 flex flex-col items-center justify-between">
                     <div className="w-full h-2 bg-white/30 rounded-full animate-pulse" />
                     <div className="w-8 h-8 rounded-md bg-sleek-bg border-2 border-sleek-red flex items-center justify-center">
                        <Hammer size={16} className="text-sleek-red" />
                     </div>
                     <div className="flex flex-col gap-0.5 w-full">
                       <span className="text-[6px] font-black text-white uppercase text-center tracking-tighter">Hydraulic</span>
                       <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                          <div className="h-full bg-sleek-accent" style={{ width: `${(tower.health / tower.maxHealth) * 100}%` }} />
                       </div>
                     </div>
                  </div>
                ) : tower.type === 'cannon' ? (
                  <div className="w-12 h-14 bg-sleek-border rounded-sm border-2 border-white shadow-[0_0_20px_rgba(245,158,11,0.2)] p-1 flex flex-col items-center justify-between">
                     <div className="w-full h-4 bg-sleek-card rounded-sm flex items-center justify-center">
                        <Crosshair size={12} className="text-yellow-500" />
                     </div>
                     <div className="relative w-8 h-4 bg-sleek-bg mt-1 rounded-sm border border-white/20">
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-yellow-600/50 -translate-y-1/2" />
                     </div>
                     <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden mt-2">
                        <div className="h-full bg-yellow-500" style={{ width: `${(Math.max(0, 1 - tower.fireCooldown / CANNON_COOLDOWN)) * 100}%` }} />
                     </div>
                     <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-0.5">
                        <div className="h-full bg-sleek-red" style={{ width: `${(tower.health / tower.maxHealth) * 100}%` }} />
                     </div>
                  </div>
                ) : tower.type === 'landmine' ? (
                   <div className="w-8 h-8 relative flex items-center justify-center translate-y-4">
                      <div className="absolute inset-0 bg-sleek-card border-2 border-yellow-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.4)]" />
                      <Bomb size={14} className="text-yellow-500 z-10" />
                      <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-600 rounded-full animate-ping" />
                   </div>
                ) : tower.type === 'megabarrier' ? (
                   <div className="w-16 h-16 relative flex flex-col items-center justify-center">
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.75, 0.4], rotate: [0, 90, 180, 270, 360] }}
                        transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                        className="absolute inset-0 bg-cyan-500/20 rounded-2xl border-2 border-cyan-300 shadow-[0_0_25px_rgba(6,182,212,0.9)]" 
                      />
                      <motion.div 
                        animate={{ scale: [1.06, 0.94, 1.06] }}
                        transition={{ repeat: Infinity, duration: 1.6 }}
                        className="absolute inset-2 rounded-xl bg-cyan-950/70 border border-white/90 backdrop-blur-sm"
                      />
                      <ShieldCheck size={22} className="text-cyan-200 z-10 drop-shadow-[0_0_12px_rgba(0,242,255,1)]" />
                      <span className="text-[7px] font-black tracking-widest text-cyan-200 z-10 uppercase bg-black/70 px-1 rounded mt-0.5 border border-cyan-400/40">
                        2.5K HP
                      </span>
                      <div className="absolute -bottom-4 w-14 h-1.5 bg-black/70 border border-cyan-400/40 rounded-full overflow-hidden">
                         <div className="h-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,1)]" style={{ width: `${(tower.health / tower.maxHealth) * 100}%` }} />
                      </div>
                   </div>
                ) : tower.type === 'singularity' ? (
                   <div className="w-16 h-16 relative flex flex-col items-center justify-center">
                      <motion.div 
                        animate={{ scale: [0.85, 1.25, 0.85], opacity: [0.2, 0.5, 0.2] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                        className="absolute -inset-4 rounded-full bg-purple-600/20 border border-purple-400/40 pointer-events-none" 
                      />
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                        className="absolute inset-0 rounded-full border-2 border-dashed border-purple-400 shadow-[0_0_25px_rgba(168,85,247,0.9)]" 
                      />
                      <div className="w-8 h-8 rounded-full bg-black border-2 border-white flex items-center justify-center z-10 shadow-[inset_0_0_10px_rgba(168,85,247,1)]">
                        <Disc size={16} className="text-purple-300 animate-spin" />
                      </div>
                      <span className="text-[6px] font-black tracking-tight text-purple-200 z-10 uppercase bg-black/80 px-1 rounded mt-1 border border-purple-500/50">
                        50 DWA
                      </span>
                      <div className="absolute -bottom-4 w-12 h-1.5 bg-black/70 border border-purple-400/40 rounded-full overflow-hidden">
                         <div className="h-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,1)]" style={{ width: `${(tower.health / tower.maxHealth) * 100}%` }} />
                      </div>
                   </div>
                ) : (
                   <div className="w-14 h-14 relative flex items-center justify-center">
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 bg-sleek-accent rounded-full border border-white/40 shadow-[0_0_15px_rgba(0,242,255,0.4)]" />
                      <Shield size={20} className="text-white z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                      <div className="absolute -bottom-4 w-10 h-1 bg-white/20 rounded-full overflow-hidden">
                         <div className="h-full bg-sleek-accent" style={{ width: `${(tower.health / tower.maxHealth) * 100}%` }} />
                      </div>
                   </div>
                )}
              </div>
            ))}

            {shockwaveVisual && (
              <div className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center overflow-hidden">
                <motion.div 
                  initial={{ scale: 0.1, opacity: 1 }}
                  animate={{ scale: 4.8, opacity: 0 }}
                  transition={{ duration: 1.1, ease: "easeOut" }}
                  className="w-96 h-96 rounded-full border-8 border-cyan-400 bg-cyan-500/20 shadow-[0_0_90px_rgba(0,242,255,1)]"
                />
                <motion.div 
                  initial={{ scale: 0.2, opacity: 0.9 }}
                  animate={{ scale: 3.8, opacity: 0 }}
                  transition={{ duration: 0.95, ease: "easeOut" }}
                  className="w-80 h-80 rounded-full border-4 border-amber-300 shadow-[0_0_70px_rgba(245,158,11,1)]"
                />
                <motion.div
                  initial={{ opacity: 0.6 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 bg-white/20 backdrop-invert"
                />
              </div>
            )}

            {enemies.map(e => {
              if (e.isMegaBoss || e.type === 'megaboss') {
                if (e.megaBossPhase === 'wall') {
                  const wallW = e.wallWidth || 74;
                  const wallH = e.wallHeight || 380;
                  const hpPct = Math.max(0, Math.min(1, e.health / e.maxHealth));
                  return (
                    <div 
                      key={e.id}
                      className="absolute pointer-events-auto"
                      style={{
                        left: e.x - wallW / 2,
                        top: e.y - wallH / 2,
                        width: wallW,
                        height: wallH,
                      }}
                    >
                      {/* Wall Bunker Shell */}
                      <div className="relative w-full h-full rounded-lg bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950 border-2 border-red-500/80 shadow-[0_0_30px_rgba(239,68,68,0.5)] flex flex-col items-center justify-between overflow-hidden">
                        {/* Top Hazard Warning Stripes */}
                        <div className="w-full h-5 bg-[repeating-linear-gradient(45deg,#000,#000_6px,#eab308_6px,#eab308_12px)] border-b border-red-500/50 flex items-center justify-center">
                          <span className="text-[7px] font-black tracking-widest text-black bg-yellow-400/90 px-1 rounded uppercase font-mono">
                            MEGA WALL
                          </span>
                        </div>

                        {/* Upper Turret / Sensor Emplacement */}
                        <div className="flex items-center gap-1.5 mt-2 px-1">
                          <ShieldAlert size={14} className="text-red-400 animate-pulse" />
                          <span className="text-[8px] font-black text-red-300 uppercase tracking-tighter">
                            IDLE BASTION
                          </span>
                          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                        </div>

                        {/* Upper Reinforced Blast Gate */}
                        <div className="w-[85%] h-14 bg-black/60 rounded border border-red-500/40 flex flex-col items-center justify-center relative p-1 shadow-inner">
                          <div className="w-full h-1 bg-red-500/30 rounded-full mb-1" />
                          <span className="text-[7px] font-mono text-slate-300 font-bold uppercase">GATE 01</span>
                          <div className="text-[6px] text-cyan-400 font-mono tracking-widest mt-0.5">ARMORED</div>
                        </div>

                        {/* Central Reactor Power Core */}
                        <div className="relative w-14 h-14 rounded-full bg-black/80 border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_20px_rgba(0,242,255,0.7)] my-1">
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                            className="absolute inset-1 border border-dashed border-cyan-300/60 rounded-full"
                          />
                          <Cpu size={22} className="text-cyan-300 animate-pulse z-10" />
                          <div className="absolute inset-0 rounded-full bg-cyan-500/20 animate-ping pointer-events-none" />
                        </div>

                        {/* Integrated Vertical HP indicator */}
                        <div className="w-[85%] flex flex-col items-center gap-0.5 px-1">
                          <div className="flex justify-between w-full text-[8px] font-mono font-bold text-amber-300">
                            <span>INTEGRITY</span>
                            <span>{Math.round(hpPct * 100)}%</span>
                          </div>
                          <div className="w-full h-2.5 bg-black/80 rounded-full overflow-hidden border border-red-500/40">
                            <div 
                              className="h-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-400 shadow-[0_0_10px_#ef4444] transition-all duration-200"
                              style={{ width: `${hpPct * 100}%` }}
                            />
                          </div>
                          <span className="text-[7px] font-mono text-slate-300 tracking-tighter">
                            {Math.round(e.health).toLocaleString()} HP
                          </span>
                        </div>

                        {/* Lower Reinforced Blast Gate */}
                        <div className="w-[85%] h-14 bg-black/60 rounded border border-red-500/40 flex flex-col items-center justify-center relative p-1 shadow-inner mb-2">
                          <div className="w-full h-1 bg-red-500/30 rounded-full mb-1" />
                          <span className="text-[7px] font-mono text-slate-300 font-bold uppercase">GATE 02</span>
                          <div className="text-[6px] text-amber-400 font-mono tracking-widest mt-0.5">DEPLOY ZONE</div>
                        </div>

                        {/* Bottom Hazard Warning Stripes */}
                        <div className="w-full h-5 bg-[repeating-linear-gradient(45deg,#000,#000_6px,#eab308_6px,#eab308_12px)] border-t border-red-500/50 flex items-center justify-center">
                          <span className="text-[7px] font-black tracking-widest text-black bg-yellow-400/90 px-1 rounded uppercase font-mono">
                            SECTOR WALL
                          </span>
                        </div>

                        {/* Floating Neon Header Badge above the Wall */}
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/90 border border-amber-400/80 px-2 py-0.5 rounded shadow-[0_0_15px_rgba(245,158,11,0.5)] flex items-center gap-1 z-20">
                          <ShieldAlert size={10} className="text-amber-400 animate-pulse" />
                          <span className="text-[8px] font-black text-amber-300 uppercase tracking-widest font-mono">
                            [MEGA BOSS] FORTRESS WALL
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                } else {
                  // Active mobile phase: Apocalypse Titan
                  return (
                    <div 
                      key={e.id}
                      className="absolute flex flex-col items-center pointer-events-auto"
                      style={{ left: e.x - 50, top: e.y - 50 }}
                    >
                      <div className="w-24 h-24 rounded-2xl border-4 border-amber-400 bg-gradient-to-b from-red-950 via-slate-900 to-black flex items-center justify-center relative shadow-[0_0_50px_rgba(245,158,11,0.9)]">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                          className="absolute -inset-3 rounded-full border-2 border-dashed border-amber-300/40 pointer-events-none"
                        />
                        <Crown size={32} className="text-amber-400 absolute -top-5 animate-bounce" />
                        <Bot size={44} className="text-white drop-shadow-[0_0_15px_#f59e0b]" />
                        <Flame size={24} className="text-red-500 absolute -bottom-3 animate-pulse" />
                      </div>
                      <span className="text-[10px] font-black text-amber-200 uppercase bg-black/90 px-2.5 py-0.5 rounded-full mt-1 border border-amber-400 shadow-md font-mono whitespace-nowrap">
                        APOCALYPSE TITAN [MEGA BOSS]
                      </span>
                      <div className="w-28 h-2 bg-black/70 border border-amber-400/50 rounded-full overflow-hidden mt-1">
                        <div 
                          className="h-full bg-gradient-to-r from-red-500 to-amber-400 shadow-[0_0_10px_#f59e0b]"
                          style={{ width: `${(e.health / e.maxHealth) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                }
              }

              const isBoss = e.id.toString().startsWith("boss-");
              const isLarge = e.type === 'boss' || e.type === 'manbearpig' || e.type === 'stan' || e.type === 'dragonslayer' || e.type === 'cyborgkenny' || e.type === 'masterninjew' || e.type === 'grandwizardcartman' || e.type === 'maozedong' || isBoss;

              return (
                <div key={e.id} className="absolute flex flex-col items-center" style={{ 
                  left: e.x - (isLarge ? 40 : e.type === 'rat' ? 8 : 12), 
                  top: e.y - (isLarge ? 40 : e.type === 'rat' ? 8 : 12) 
                }}>
                  <div className={`rounded-full border-2 border-sleek-red bg-sleek-red/20 shadow-[0_0_10px_rgba(255,71,87,0.3)] flex items-center justify-center ${isLarge ? 'w-20 h-20' : e.type === 'rat' ? 'w-4 h-4 border' : 'w-6 h-6'}`}>
                     {e.type === 'manbearpig' ? (
                       <div className="flex flex-col items-center">
                         <PawPrint size={isBoss ? 48 : 36} className="text-sleek-red" />
                         <Flame size={20} className="text-orange-500 absolute -bottom-2 animate-bounce" />
                         <span className="text-[10px] font-black text-white italic uppercase bg-red-600 px-2 rounded-full absolute -top-5 ring-2 ring-white">ManBearPig</span>
                       </div>
                     ) : e.type === 'dragonslayer' ? (
                        <div className="flex flex-col items-center">
                          <Sword size={32} className="text-white animate-pulse" />
                          <ShieldX size={20} className="text-red-500 absolute -bottom-2" />
                          <motion.div 
                            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="absolute w-[300px] h-[300px] border-2 border-red-500/20 rounded-full pointer-events-none" />
                          <span className="text-[10px] font-bold text-white uppercase bg-red-600 px-2 rounded absolute -top-5 ring-1 ring-white">Dragonslayer Red</span>
                        </div>
                      ) : e.type === 'cow' ? (
                        <div className="flex flex-col items-center">
                          <Beef size={24} className="text-orange-200" />
                          <span className="text-[8px] font-bold text-white uppercase bg-orange-800 px-1 rounded absolute -top-4">Stampede</span>
                        </div>
                      ) : e.type === 'boss' ? (
                       <div className="flex flex-col items-center">
                         <Mountain size={40} className="text-sleek-red" />
                         <span className="text-[8px] font-bold text-white uppercase bg-sleek-red px-1 rounded absolute -top-4">Scuzzlebutt</span>
                       </div>
                     ) : e.type === 'rat' ? (
                       <div className="w-2 h-2 bg-sleek-red rounded-full" />
                     ) : e.type === 'stan' ? (
                       <div className="flex flex-col items-center">
                         <Moon size={32} className="text-sleek-accent" />
                         <span className="text-[10px] font-bold text-white uppercase bg-sleek-accent/60 px-2 rounded absolute -top-5">Stan of Many Moons</span>
                         {e.fireCooldown !== undefined && e.fireCooldown > 0 && e.x <= 250 && (
                           <div className="absolute -bottom-6 w-16 h-1 bg-white/20 rounded-full overflow-hidden">
                             <div className="h-full bg-sleek-accent animate-pulse" style={{ width: `${(1 - e.fireCooldown / 300) * 100}%` }} />
                             <span className="absolute -bottom-4 left-0 w-full text-[6px] text-sleek-accent uppercase font-black tracking-tighter text-center">{t('chargingAoe')}</span>
                           </div>
                         )}
                       </div>
                     ) : e.type === 'witchdoctor' ? (
                       <div className="flex flex-col items-center">
                         <Skull size={14} className="text-purple-400" />
                         <Heart size={10} className="text-red-500 absolute -top-2 animate-pulse" />
                       </div>
                     ) : e.type === 'inuitkenny' ? (
                        <div className="flex flex-col items-center">
                          <Fish size={14} className="text-orange-300" />
                          <span className="text-[6px] font-bold text-white uppercase bg-orange-600 px-1 rounded absolute -top-3">Inuit</span>
                        </div>
                      ) : e.type === 'dougie' ? (
                        <div className="flex flex-col items-center">
                          <Wrench size={14} className="text-yellow-500" />
                          {(e.damageBoost ?? 0) > 0 && (
                            <div className="absolute -right-4 top-0 bg-yellow-500 text-black text-[8px] font-bold px-1 rounded-sm animate-bounce">
                              +{e.damageBoost}
                            </div>
                          )}
                          <span className="text-[6px] font-bold text-white uppercase bg-yellow-600 px-1 rounded absolute -top-3 whitespace-nowrap">Dougie</span>
                        </div>
                      ) : e.type === 'barrel_dougie' ? (
                        <div className="flex flex-col items-center">
                          <Shield size={16} className="text-orange-500 bg-amber-950 rounded-full p-0.5 border border-orange-400 animate-pulse" />
                          {(e.damageBoost ?? 0) > 0 && (
                            <div className="absolute -right-4 top-0 bg-orange-500 text-white text-[8px] font-bold px-1 rounded-sm animate-bounce">
                              +{e.damageBoost}
                            </div>
                          )}
                          <span className="text-[6px] font-bold text-white uppercase bg-orange-600 px-1 rounded absolute -top-3 whitespace-nowrap">Barrel Dougie</span>
                        </div>
                      ) : e.type === 'powerfist_dougie' ? (
                        <div className="flex flex-col items-center">
                          <Snowflake size={16} className="text-cyan-400 bg-cyan-950 rounded-full p-0.5 border border-cyan-300 animate-pulse" />
                          {(e.damageBoost ?? 0) > 0 && (
                            <div className="absolute -right-4 top-0 bg-cyan-500 text-white text-[8px] font-bold px-1 rounded-sm animate-bounce">
                              +{e.damageBoost}
                            </div>
                          )}
                          <span className="text-[6px] font-bold text-white uppercase bg-cyan-600 px-1 rounded absolute -top-3 whitespace-nowrap">Powerfist Dougie</span>
                        </div>
                      ) : e.type === 'prophet_dougie' ? (
                        <div className="flex flex-col items-center">
                          <Sparkles size={16} className="text-yellow-400 bg-yellow-950 rounded-full p-0.5 border border-yellow-300 animate-pulse" />
                          {(e.damageBoost ?? 0) > 0 && (
                            <div className="absolute -right-4 top-0 bg-yellow-500 text-white text-[8px] font-bold px-1 rounded-sm animate-bounce">
                              +{e.damageBoost}
                            </div>
                          )}
                          <span className="text-[6px] font-bold text-white uppercase bg-yellow-600 px-1 rounded absolute -top-3 whitespace-nowrap font-mono">Prophet Dougie</span>
                        </div>
                      ) : e.type === 'cyborgkenny' ? (
                        <div className="flex flex-col items-center">
                          <div className={`rounded-full border-4 border-orange-500 bg-black/40 flex items-center justify-center relative shadow-[0_0_30px_rgba(249,115,22,0.6)] ${isLarge ? 'w-20 h-20' : 'w-12 h-12'}`}>
                             <Cpu size={isLarge ? 48 : 24} className="text-orange-400" />
                             <Skull size={isLarge ? 24 : 14} className="text-white absolute top-0 animate-pulse" />
                             <motion.div 
                               animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
                               transition={{ repeat: Infinity, duration: 1.5 }}
                               className="absolute inset-0 border-2 border-orange-300 rounded-full" />
                          </div>
                          <span className={`${isLarge ? 'text-[12px]' : 'text-[8px]'} font-black text-white italic uppercase bg-orange-600 px-3 rounded-full absolute -top-8 ring-2 ring-white shadow-lg`}>Cyborg Kenny</span>
                        </div>
                      ) : e.type === 'masterninjew' ? (
                        <div className="flex flex-col items-center">
                          <div className={`rounded-xl border-4 border-yellow-500 bg-yellow-900/40 flex items-center justify-center relative shadow-[0_0_40px_rgba(234,179,8,0.7)] ${isLarge ? 'w-24 h-24' : 'w-16 h-16'}`}>
                             <Star size={isLarge ? 64 : 40} className="text-yellow-400 animate-spin-slow" />
                             <Sparkles size={isLarge ? 32 : 20} className="text-white absolute top-0 animate-pulse" />
                             <motion.div 
                               animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.4, 0.1] }}
                               transition={{ repeat: Infinity, duration: 3 }}
                               className="absolute w-[500px] h-[500px] border-[1px] border-yellow-400/20 rounded-full pointer-events-none" />
                             <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-white font-black text-xl select-none">✡</span>
                             </div>
                          </div>
                          <span className="text-[14px] font-black text-white italic uppercase bg-yellow-600 px-4 py-1 rounded-full absolute -top-10 ring-2 ring-white shadow-[0_0_15px_rgba(255,255,255,0.5)]">Master Ninjew</span>
                        </div>
                      ) : e.type === 'grandwizardcartman' ? (
                        <div className="flex flex-col items-center">
                          <div className={`rounded-full border-4 border-red-600 bg-red-900/40 flex items-center justify-center relative shadow-[0_0_50px_rgba(220,38,38,0.8)] ${isLarge ? 'w-28 h-28' : 'w-20 h-20'}`}>
                             <Crown size={isLarge ? 70 : 50} className="text-yellow-400 absolute -top-10" />
                             <Sparkles size={isLarge ? 50 : 36} className="text-white animate-bounce" />
                             <Sparkles size={isLarge ? 32 : 20} className="text-yellow-500 absolute top-5 right-5 animate-pulse" />
                             
                             {e.fireCooldown !== undefined && e.fireCooldown > 0 && e.x <= 250 && (
                               <div className="absolute -bottom-10 w-24 h-2 bg-black/60 border border-white/20 rounded-full overflow-hidden">
                                 <div className="h-full bg-red-500 shadow-[0_0_10px_#ef4444] animate-pulse" style={{ width: `${(1 - e.fireCooldown / 360) * 100}%` }} />
                                 <span className="absolute -bottom-5 left-0 w-full text-[8px] text-white uppercase font-black text-center whitespace-nowrap">{t('flameOfUdun')}</span>
                               </div>
                             )}
                          </div>
                          <span className="text-[16px] font-black text-white italic uppercase bg-red-700 px-6 py-2 rounded-full absolute -top-14 ring-2 ring-white shadow-[0_0_20px_rgba(255,0,0,0.6)]">Grand Wizard Cartman</span>
                        </div>
                      ) : e.type === 'maozedong' ? (
                        <div className="flex flex-col items-center">
                          <div className={`rounded-full border-4 border-red-500 bg-gradient-to-b from-red-950 via-red-900 to-black flex items-center justify-center relative shadow-[0_0_50px_rgba(239,68,68,0.9)] ${isLarge ? 'w-28 h-28' : 'w-20 h-20'}`}>
                             {/* Golden Star Banner & Halo */}
                             <motion.div 
                               animate={{ rotate: 360 }}
                               transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                               className="absolute -inset-2.5 rounded-full border-2 border-dashed border-yellow-400/50 pointer-events-none"
                             />
                             <Star size={isLarge ? 64 : 44} className="text-yellow-400 fill-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]" />
                             <Flame size={isLarge ? 28 : 20} className="text-red-500 absolute -bottom-3 animate-bounce" />
                             
                             {e.fireCooldown !== undefined && e.fireCooldown > 0 && e.x <= 250 && (
                               <div className="absolute -bottom-10 w-24 h-2 bg-black/80 border border-yellow-400/40 rounded-full overflow-hidden">
                                 <div className="h-full bg-gradient-to-r from-red-600 to-yellow-400 shadow-[0_0_10px_#f59e0b] animate-pulse" style={{ width: `${(1 - e.fireCooldown / 280) * 100}%` }} />
                                 <span className="absolute -bottom-5 left-0 w-full text-[7px] text-yellow-300 uppercase font-mono font-black text-center whitespace-nowrap">{t('summonCommunist')}</span>
                               </div>
                             )}
                          </div>
                          <span className="text-[15px] font-black text-white italic uppercase bg-gradient-to-r from-red-700 via-rose-600 to-red-700 px-5 py-1.5 rounded-full absolute -top-13 ring-2 ring-yellow-400 shadow-[0_0_20px_rgba(239,68,68,0.8)] font-mono whitespace-nowrap">
                            ★ Mao Zedong ★
                          </span>
                        </div>
                      ) : e.type === 'communist' ? (
                        <div className="flex flex-col items-center">
                          <div className="w-14 h-14 rounded-xl border-2 border-red-500 bg-gradient-to-b from-red-950 via-slate-900 to-red-950 flex flex-col items-center justify-center relative shadow-[0_0_25px_rgba(239,68,68,0.7)]">
                            <ShieldAlert size={26} className="text-yellow-400 animate-pulse" />
                            <div className="absolute top-0 right-0 p-0.5">
                              <Star size={10} className="text-yellow-400 fill-yellow-400" />
                            </div>
                            <span className="text-[7px] font-black font-mono text-yellow-300 tracking-tighter uppercase mt-0.5">
                              VANGUARD
                            </span>
                          </div>
                          <span className="text-[9px] font-black text-yellow-300 uppercase bg-red-900/90 border border-yellow-400 px-2 py-0.5 rounded-full absolute -top-5 ring-1 ring-white shadow-md font-mono whitespace-nowrap">
                            ☭ Communist
                          </span>
                        </div>
                      ) : e.type === 'towelie' ? (
                        <div className="flex flex-col items-center">
                          <div className="w-8 h-10 bg-blue-300 rounded-sm border border-blue-400 flex flex-col items-center justify-center relative shadow-[0_0_10px_rgba(147,197,253,0.5)]">
                             <div className="flex gap-1 mb-1">
                                <div className="w-1.5 h-1.5 bg-white rounded-full flex items-center justify-center">
                                   <div className="w-0.5 h-0.5 bg-red-500 rounded-full animate-pulse" />
                                </div>
                                <div className="w-1.5 h-1.5 bg-white rounded-full flex items-center justify-center">
                                   <div className="w-0.5 h-0.5 bg-red-500 rounded-full animate-pulse" />
                                </div>
                             </div>
                             <div className="w-4 h-[1px] bg-blue-400" />
                          </div>
                          <motion.div 
                            animate={{ scale: [1, 1.5, 1], opacity: [0, 0.2, 0] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            className="absolute w-[200px] h-[200px] border border-blue-400/30 rounded-full pointer-events-none" />
                          <span className="text-[6px] font-bold text-blue-400 uppercase bg-white/10 px-1 rounded absolute -top-3">Towelie</span>
                        </div>
                      ) : e.type === 'randy' ? (
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 bg-purple-900 rounded-md border-2 border-sleek-accent flex items-center justify-center relative shadow-[0_0_15px_rgba(0,242,255,0.4)]">
                            <Music size={24} className="text-sleek-accent animate-bounce" />
                            <div className="absolute -top-1 -right-1">
                              <DiscAlbum size={14} className="text-white animate-spin" />
                            </div>
                          </div>
                          <span className="text-[8px] font-black text-white uppercase bg-sleek-accent/60 px-2 rounded-full absolute -top-5 ring-1 ring-white">6th Element Randy</span>
                        </div>
                      ) : e.type === 'pocahontas_randy' ? (
                        <div className="flex flex-col items-center">
                          <div className="w-10 h-10 bg-emerald-950 rounded-md border-2 border-orange-500 flex items-center justify-center relative shadow-[0_0_15px_rgba(249,115,22,0.4)]">
                            <Sword size={24} className="text-orange-400 animate-bounce" />
                            <div className="absolute -top-1 -right-1">
                              <Flame size={14} className="text-red-500 animate-pulse" />
                            </div>
                          </div>
                          <span className="text-[8px] font-black text-white uppercase bg-emerald-600/70 px-2 rounded-full absolute -top-5 ring-1 ring-white">Pocahontas Randy</span>
                        </div>
                      ) : e.type === 'vacuum' ? (
                        <div className="flex flex-col items-center">
                          <div className="w-7 h-7 bg-gray-300 rounded-full border border-gray-400 flex items-center justify-center relative shadow-inner">
                            <Disc size={16} className="text-gray-600 animate-spin" />
                            <div className="absolute top-1 w-1 h-1 bg-red-500 rounded-full animate-ping" />
                          </div>
                          <span className="text-[6px] font-bold text-gray-800 uppercase bg-white/80 px-1 rounded absolute -top-3">Robot Vacuum</span>
                        </div>
                      ) : e.type === 'brave' ? (
                        <div className="flex flex-col items-center">
                          <div className="w-7 h-7 bg-amber-900 rounded-md border border-amber-500 flex items-center justify-center relative shadow-md">
                            <Flame size={15} className="text-orange-400 animate-bounce" />
                            <div className="absolute -top-1 -right-1">
                              <span className="text-[8px] text-yellow-300" title="feather">🪶</span>
                            </div>
                          </div>
                          <span className="text-[6px] font-bold text-amber-200 uppercase bg-black/60 px-1 rounded absolute -top-3">Indian Brave</span>
                        </div>
                      ) : e.type === 'dogpoo' ? (
                        <div className="flex flex-col items-center">
                          <div className="w-12 h-12 bg-amber-900 rounded-lg border-2 border-amber-950 flex flex-col items-center justify-center relative shadow-xl overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1/3 bg-amber-800/50" />
                            <Dog size={30} className="text-amber-200" />
                            <div className="flex gap-1 mt-1">
                               <Trash2 size={12} className="text-amber-500 animate-bounce" />
                            </div>
                          </div>
                          <motion.div 
                            animate={{ scale: [1, 1.1, 1], rotate: [-2, 2, -2] }}
                            transition={{ repeat: Infinity, duration: 2.5 }}
                            className="text-[10px] font-black text-amber-100 italic uppercase bg-amber-950 px-2 rounded-full absolute -top-5 ring-2 ring-amber-400">Dogpoo</motion.div>
                        </div>
                      ) : e.type === 'ranged' ? (
                        <Activity size={14} className="text-sleek-red animate-pulse" />
                     ) : e.type === 'tank' ? (
                       <ShieldAlert size={14} className="text-sleek-red" />
                     ) : e.type === 'gizmoike' ? (
                       <div className="flex flex-col items-center">
                         <Bot size={isBoss ? 40 : 14} className="text-white" />
                         <Copy size={isBoss ? 20 : 8} className="text-sleek-accent absolute -top-1 animate-pulse" />
                         {e.cloneCooldown !== undefined && (
                           <div className={`absolute -bottom-6 ${isBoss ? 'w-16' : 'w-8'} h-[2px] bg-white/20 rounded-full overflow-hidden`}>
                              <div className="h-full bg-sleek-accent" style={{ width: `${(1 - e.cloneCooldown / (isBoss ? 240 : 480)) * 100}%` }} />
                           </div>
                         )}
                         <span className={`${isBoss ? 'text-[8px]' : 'text-[5px]'} font-bold text-white uppercase bg-sleek-accent/40 px-1 rounded absolute -top-3`}>{isBoss ? 'Ike Prime' : 'Gizmo'}</span>
                       </div>
                     ) : e.type === 'cockroach' ? (
                       <div className="flex flex-col items-center">
                         <Bug size={10} className="text-orange-900" />
                       </div>
                     ) : (
                       <Target size={12} className="text-sleek-red" />
                     )}
                  </div>
                  {(e.type !== 'rat') && (
                    <div className={`${isLarge ? 'w-24' : 'w-8'} h-[2px] bg-sleek-border mt-1 relative overflow-hidden`}>
                      <div className="h-full bg-sleek-red transition-all duration-300" style={{ width: `${(e.health / e.maxHealth) * 100}%` }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <AnimatePresence>
            {gameOver && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 bg-sleek-bg/95 z-50 flex flex-col items-center justify-center p-12 text-center backdrop-blur-sm">
                <span className="text-[10px] uppercase font-bold tracking-[0.5em] text-sleek-red mb-3">Protocol Fail</span>
                <h2 className="text-5xl font-black italic uppercase tracking-tighter text-white mb-4 leading-tight">
                  Simulator <span className="text-sleek-red">{language === 'zh' ? '已终止' : t('simulationTerminated').split(' ')[1] || t('simulationTerminated')}</span>
                </h2>
                
                <div className="flex items-center gap-2 mb-8">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${currentDifficultyConfig.badgeClass}`}>
                    {t(currentDifficultyConfig.badgeKey)}
                  </span>
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    {t(currentDifficultyConfig.nameKey)} {t('difficulty')}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-12 mb-8">
                   <div>
                     <div className="text-sleek-text-secondary text-[11px] uppercase tracking-widest mb-1">{t('finalScore')}</div>
                     <div className="text-3xl font-mono text-sleek-accent font-bold">{score.toLocaleString()}</div>
                   </div>
                   <div>
                     <div className="text-sleek-text-secondary text-[11px] uppercase tracking-widest mb-1">{t('sectorDepth')}</div>
                     <div className="text-3xl font-mono text-sleek-accent font-bold">{wave}</div>
                   </div>
                </div>

                {/* Retry Difficulty Picker */}
                <div className="flex flex-col items-center gap-2 mb-8">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-sleek-text-secondary">
                    {t('switchDifficulty')}:
                  </span>
                  <div className="flex gap-2">
                    {(['easy', 'medium', 'hard', 'impossible'] as DifficultyMode[]).map((mode) => {
                      const cfg = DIFFICULTY_CONFIGS[mode];
                      const isSel = difficulty === mode;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => handleSelectDifficulty(mode)}
                          className={`px-3 py-1.5 rounded text-xs font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer ${
                            isSel 
                              ? `${cfg.activeBgClass} ${cfg.textClass} border ${cfg.activeBorderClass}` 
                              : 'bg-sleek-card border border-sleek-border text-sleek-text-secondary hover:text-white'
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cfg.color }} />
                          {t(cfg.nameKey)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {lastDownloadUrl && (
                  <div className="flex items-center gap-3 bg-sleek-card/90 border border-sleek-border px-4 py-2.5 rounded-lg text-xs text-sleek-text-secondary mb-6 shadow-md max-w-md mx-auto">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                    <div className="text-left flex-1 min-w-0">
                      <span className="text-white font-bold block">{t('runRecordedNotice')}</span>
                      <span className="text-[10px] text-sleek-text-secondary font-mono truncate block">{lastDownloadName}</span>
                    </div>
                    <a
                      href={lastDownloadUrl}
                      download={lastDownloadName || 'cyborg-defense-gameplay.mp4'}
                      className="ml-auto bg-sleek-accent/15 border border-sleek-accent/40 text-sleek-accent hover:bg-sleek-accent hover:text-black font-bold px-3 py-1.5 rounded flex items-center gap-1.5 transition-all cursor-pointer text-[11px] shrink-0"
                    >
                      <Download size={13} /> {t('downloadAgain')}
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={downloadOST}
                    disabled={isDownloadingOst}
                    className="bg-cyan-950/70 border border-cyan-500/50 text-cyan-300 hover:text-white hover:bg-cyan-900/80 hover:border-cyan-400 px-6 py-3 rounded tracking-wider font-bold uppercase flex items-center gap-2 transition-all cursor-pointer shadow-lg disabled:opacity-50 text-xs"
                    title={t('downloadOstTooltip')}
                  >
                    {isDownloadingOst ? (
                      <>
                        <Disc size={16} className="animate-spin text-cyan-300" />
                        <span>{ostDownloadPercent !== null ? `DOWNLOADING ${ostDownloadPercent}%` : t('downloadingOst')}</span>
                      </>
                    ) : (
                      <>
                        <Music size={16} className="text-cyan-400" />
                        <Download size={15} />
                        <span>{t('downloadOst')}</span>
                      </>
                    )}
                  </button>

                  <button 
                    onClick={() => resetGame()}
                    className="bg-sleek-accent text-sleek-bg px-10 py-3 rounded tracking-wider font-bold uppercase flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer shadow-lg">
                    <RotateCcw size={18} /> {t('reinitialize')}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Right Panel: Mods/Spawn (Static for this sim version) */}
        <aside className="bg-sleek-bg p-5 flex flex-col gap-6 h-full overflow-y-auto custom-scrollbar">
          <section className="flex flex-col gap-4">
            <h2 className="text-[11px] uppercase tracking-[2px] text-sleek-text-secondary">{t('simulationSettings')}</h2>
            
            <UpgradeCard 
              title={t('hyperFrequency')} 
              desc={t('hyperFrequencyDesc')} 
            />
            <UpgradeCard 
              title={t('neuralLink')} 
              desc={t('neuralLinkDesc')} 
            />
            <UpgradeCard 
              title={t('titaniumPlating')} 
              desc={t('titaniumPlatingDesc')} 
              locked
            />
          </section>

          <section className="mt-auto flex flex-col gap-2.5">
            <h2 className="text-[11px] uppercase tracking-[2px] text-sleek-text-secondary">{t('manualOverride')}</h2>
            <button 
              onClick={() => {
                for (let i = 0; i < 4; i++) {
                  setTimeout(() => spawnEnemy(), i * 150);
                }
                showToast('Hostile Swarm Inbound!', 'warning');
              }}
              disabled={!isPlaying || gameOver}
              className="w-full p-2.5 bg-sleek-accent text-sleek-bg font-bold rounded-md text-xs uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer disabled:opacity-50">
              {t('addEnemySwarm')}
            </button>
            <button 
              onClick={spawnScuzzlebutt}
              disabled={!isPlaying || gameOver}
              className="w-full p-2.5 bg-sleek-card border border-sleek-border text-white font-semibold rounded-md text-xs hover:bg-sleek-border disabled:opacity-50 cursor-pointer">
              {t('spawnSectorGuardian')}
            </button>
            <button 
              onClick={() => {
                if (!isPlaying || gameOver) {
                  setIsPlaying(true);
                  soundManager.playStart();
                  soundManager.startMusic();
                }
                spawnRandomBoss('maozedong');
                showToast('🚩 BOSS MAO ZEDONG SUMMONED!', 'warning');
              }}
              className="w-full p-2.5 bg-gradient-to-r from-red-700 via-rose-700 to-red-800 text-yellow-300 border border-yellow-500/50 font-bold rounded-md text-xs uppercase tracking-wider hover:brightness-125 shadow-[0_0_15px_rgba(239,68,68,0.4)] transition-all flex items-center justify-center gap-1.5 cursor-pointer">
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              {t('spawnMaoZedong')}
            </button>
            <button 
              onClick={() => {
                if (!isPlaying || gameOver) {
                  setIsPlaying(true);
                  soundManager.playStart();
                  soundManager.startMusic();
                }
                spawnMegaBoss(10);
                showToast('⚠️ SECTOR 10 MEGA BOSS FORTRESS WALL SPAWNED!', 'warning');
              }}
              className="w-full p-2.5 bg-gradient-to-r from-amber-600 via-rose-600 to-red-600 text-white font-black rounded-md text-xs uppercase tracking-wider hover:brightness-125 shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all flex items-center justify-center gap-1.5 cursor-pointer">
              <ShieldAlert size={14} className="text-amber-200 animate-pulse" />
              {t('spawnMegaBoss')}
            </button>
            <button 
              onClick={() => {
                if (!isPlaying || gameOver) {
                  setIsPlaying(true);
                  soundManager.playStart();
                  soundManager.startMusic();
                }
                setSector(10);
                setWave(29);
                stateRef.current.sector = 10;
                stateRef.current.wave = 29;
                stateRef.current.waveFrame = 1700; // Right before wave 30 sector 10 boss!
                showToast('Jumped to Sector 10 Wave 29! Mega Boss spawns on next wave!', 'info');
              }}
              className="w-full p-2 bg-slate-800/90 border border-slate-700 hover:border-amber-400/50 text-slate-300 hover:text-white font-bold rounded-md text-[10px] uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer">
              <TrendingUp size={12} className="text-amber-400" />
              {t('jumpToSector10')}
            </button>
            <button 
              onClick={() => {
                setPerkPoints(p => p + 3);
                showToast('+3 Perk Points added!', 'success');
              }}
              className="w-full p-2 bg-cyan-950/60 border border-cyan-400/40 text-cyan-300 font-bold rounded-md text-[10px] uppercase tracking-wider hover:bg-cyan-900/60 transition-all flex items-center justify-center gap-1.5 cursor-pointer">
              <Sparkles size={12} className="text-cyan-400" />
              +3 Perk Points (Cheat/Test)
            </button>
          </section>
        </aside>
      </main>

      {/* --- Footer Controls --- */}
      <footer className="h-[80px] bg-sleek-card border-t border-sleek-border flex items-center justify-center gap-8 px-8">
        <div className="flex-1 flex justify-start items-center gap-6">
           <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-sleek-text-secondary uppercase tracking-widest">{t('energyReserves')}</span>
                {isEnergyPaused && (
                  <span className="text-[8px] font-black text-yellow-500 uppercase bg-yellow-950/80 px-1.5 py-0.5 border border-yellow-500/50 rounded animate-pulse">
                    Blocked by Prophet
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1">
                 <div className="flex gap-[2px]">
                    {Array.from({ length: ENERGY_MAX }).map((_, i) => (
                      <div key={i} className={`w-3 h-4 rounded-sm transition-all duration-300 ${i < energy ? (isEnergyPaused ? 'bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.4)]' : 'bg-sleek-accent shadow-[0_0_8px_rgba(0,242,255,0.4)]') : 'bg-sleek-border'}`} />
                    ))}
                 </div>
                 <span className={`text-xl font-bold font-mono ml-2 ${isEnergyPaused ? 'text-yellow-500' : 'text-sleek-accent'}`}>{energy}</span>
              </div>
           </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-sleek-bg p-1 rounded-lg border border-sleek-border gap-1">
            <button 
              onClick={() => setSelectedTower('cyborg')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md font-bold text-[10px] uppercase tracking-wider transition-all ${selectedTower === 'cyborg' ? 'bg-sleek-accent text-sleek-bg shadow-[0_0_15px_rgba(0,242,255,0.3)]' : 'text-sleek-text-secondary hover:bg-sleek-card'}`}>
              <Cpu size={14} /> {t('cyborg')} ({TOWER_COST})
            </button>
            <button 
              onClick={() => setSelectedTower('puncher')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md font-bold text-[10px] uppercase tracking-wider transition-all ${selectedTower === 'puncher' ? 'bg-sleek-red text-white shadow-[0_0_15px_rgba(255,71,87,0.3)]' : 'text-sleek-text-secondary hover:bg-sleek-card'}`}>
              <Hammer size={14} /> {t('puncher')} ({PUNCHER_COST})
            </button>
            <button 
              onClick={() => setSelectedTower('forcefield')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md font-bold text-[10px] uppercase tracking-wider transition-all ${selectedTower === 'forcefield' ? 'bg-sleek-accent text-sleek-bg shadow-[0_0_15px_rgba(0,242,255,0.3)]' : 'text-sleek-text-secondary hover:bg-sleek-card'}`}>
              <Shield size={14} /> {t('shield')} ({FORCEFIELD_COST})
            </button>
            <button 
              onClick={() => setSelectedTower('landmine')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md font-bold text-[10px] uppercase tracking-wider transition-all ${selectedTower === 'landmine' ? 'bg-yellow-500 text-black shadow-[0_0_15px_rgba(245,158,11,0.3)]' : 'text-sleek-text-secondary hover:bg-sleek-card'}`}>
              <Bomb size={14} /> {t('landmine')} ({LANDMINE_COST})
            </button>
            <button 
              onClick={() => setSelectedTower('cannon')}
              className={`flex items-center gap-2 px-3 py-2 rounded-md font-bold text-[10px] uppercase tracking-wider transition-all ${selectedTower === 'cannon' ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' : 'text-sleek-text-secondary hover:bg-sleek-card'}`}>
              <Crosshair size={14} /> {t('cannon')} ({CANNON_COST})
            </button>
          </div>

          {/* Perk Units Quick Dock */}
          <div className="flex bg-slate-900/90 p-1 rounded-lg border border-cyan-500/40 gap-1 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <button 
              onClick={() => setSelectedTower('megabarrier')}
              className={`flex items-center gap-1.5 px-2.5 py-2 rounded-md font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                selectedTower === 'megabarrier' 
                  ? 'bg-cyan-400 text-slate-950 font-black shadow-[0_0_15px_rgba(6,182,212,0.7)]' 
                  : 'text-cyan-300 hover:bg-cyan-950/60'
              }`}
              title="Aegis Quantum Mega-Barrier (2,500 HP - 6x Shield HP) - Costs 9 PP"
            >
              <ShieldCheck size={14} />
              <span>{t('aegisMegaBarrier')} (9 PP)</span>
            </button>
            <button 
              onClick={() => setSelectedTower('singularity')}
              className={`flex items-center gap-1.5 px-2.5 py-2 rounded-md font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                selectedTower === 'singularity' 
                  ? 'bg-purple-500 text-white font-black shadow-[0_0_15px_rgba(168,85,247,0.7)]' 
                  : 'text-purple-300 hover:bg-purple-950/60'
              }`}
              title="Gravitational Singularity (50 DWA area damage while alive - out-damages Puncher) - Costs 12 PP"
            >
              <Disc size={14} />
              <span>{t('gravitationalSingularity')} (12 PP)</span>
            </button>
            <button 
              onClick={triggerShockwavePerk}
              disabled={perkPoints < SHOCKWAVE_COST_PP}
              className="flex items-center gap-1.5 px-3 py-2 rounded-md font-black text-[10px] uppercase tracking-wider transition-all bg-gradient-to-r from-amber-500 to-rose-600 text-white hover:brightness-125 shadow-[0_0_15px_rgba(245,158,11,0.4)] active:scale-95 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              title="Sub-Atomic EMP Shockwave (Insta-kills Roaches, 75% HP + 5s stun to tanks, chips Bosses) - Costs 15 PP"
            >
              <Zap size={14} className="animate-pulse text-yellow-200" />
              <span>{t('subatomicShockwave')} (15 PP)</span>
            </button>
          </div>
          
          <button 
            onClick={() => isPlaying ? setIsPlaying(false) : setIsPlaying(true)}
            className="w-12 h-12 rounded-full bg-sleek-accent flex items-center justify-center text-sleek-bg hover:scale-110 transition-transform shadow-[0_0_20px_rgba(0,242,255,0.2)]">
            {isPlaying ? <Activity size={20} /> : <Play size={20} fill="currentColor" />}
          </button>
        </div>

        <div className="flex-1 flex justify-end items-center gap-4">
          <div className="text-[11px] text-sleek-text-secondary uppercase tracking-widest text-right">
             {t('simulationTime')}: <span className="block text-white font-mono text-lg mt-[-2px]">
               00:{String(Math.floor(stateRef.current.frameCount / 3600)).padStart(2, '0')}:{String(Math.floor((stateRef.current.frameCount % 3600) / 60)).padStart(2, '0')}
             </span>
          </div>
        </div>
      </footer>

      {/* Hidden high-res canvas for recording gameplay to MP4 */}
      <canvas
        ref={recordCanvasRef}
        width={1200}
        height={750}
        className="fixed -left-[9999px] -top-[9999px] pointer-events-none opacity-0"
        aria-hidden="true"
      />

      {/* Recording Notification Toast */}
      <AnimatePresence>
        {recordingToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg border text-xs font-bold flex items-center gap-2.5 shadow-2xl backdrop-blur-md ${
              recordingToast.type === 'success'
                ? 'bg-emerald-950/95 border-emerald-500 text-emerald-300'
                : recordingToast.type === 'warning'
                ? 'bg-amber-950/95 border-amber-500 text-amber-300'
                : 'bg-slate-900/95 border-sleek-accent text-sleek-accent'
            }`}
          >
            {recordingToast.type === 'success' ? (
              <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
            ) : recordingToast.message.includes('OST') || recordingToast.message.includes('BSO') || recordingToast.message.includes('原声') || recordingToast.message.includes('Soundtrack') ? (
              <Music size={16} className="text-cyan-400 shrink-0" />
            ) : (
              <Video size={16} className="text-red-400 shrink-0" />
            )}
            <span>{recordingToast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ShopItem = ({ title, desc, cost, icon, current, onBuy, canAfford }: {
  title: string,
  desc: string,
  cost: number,
  icon: React.ReactNode,
  current: string,
  onBuy: () => void,
  canAfford: boolean
}) => (
  <div className="flex items-center gap-4 bg-sleek-bg/50 border border-sleek-border p-4 rounded-lg hover:border-sleek-accent/30 transition-colors">
    <div className="w-10 h-10 rounded-full bg-sleek-card flex items-center justify-center text-sleek-accent border border-sleek-border shrink-0">
      {icon}
    </div>
    <div className="flex-1">
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-white text-[13px] uppercase tracking-wider">{title}</h3>
        <span className="text-[9px] font-mono text-sleek-accent font-bold bg-sleek-accent/10 px-1.5 rounded">{current}</span>
      </div>
      <p className="text-[11px] text-sleek-text-secondary mt-0.5 leading-snug">{desc}</p>
    </div>
    <button 
      onClick={onBuy}
      disabled={!canAfford}
      className={`px-4 py-2 rounded-md text-[10px] font-black uppercase tracking-widest transition-all shrink-0 ${
        canAfford 
          ? 'bg-sleek-accent text-sleek-bg hover:scale-105 active:scale-95 cursor-pointer' 
          : 'bg-sleek-border text-sleek-text-secondary cursor-not-allowed'
      }`}>
      {cost.toLocaleString()} CR
    </button>
  </div>
);

const DefenseAreaIndicator = ({ type }: { type: 'cyborg' | 'puncher' | 'forcefield' | 'landmine' | 'cannon' | 'megabarrier' | 'singularity' }) => (
  <div className="absolute inset-0 pointer-events-none">
     <div className="absolute left-[45%] top-0 bottom-0 border-l border-dashed border-sleek-accent/20" />
     <div className="absolute left-0 top-0 bottom-0 w-[45%] bg-sleek-accent-dim pointer-events-none" />
     <div className="absolute left-4 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] text-[9px] font-bold text-sleek-accent/40 uppercase tracking-[0.5em]">
        Operational Sector Alpha // {type === 'megabarrier' ? 'AEGIS MEGA-BARRIER (2.5K HP)' : type === 'singularity' ? 'GRAVITATIONAL SINGULARITY (50 DWA)' : type === 'forcefield' ? 'SHIELD' : type.toUpperCase()} UNIT SELECTED
     </div>
  </div>
);

const UpgradeCard = ({ title, desc, locked }: { title: string, desc: string, locked?: boolean }) => (
  <div className={`p-4 bg-sleek-card border border-sleek-border rounded-lg transition-all ${locked ? 'opacity-50' : 'hover:border-sleek-accent/30'}`}>
    <div className="text-sm font-semibold mb-1 flex justify-between">
      {title}
      {locked && <Skull size={14} className="text-sleek-text-secondary" />}
    </div>
    <div className="text-xs text-sleek-text-secondary leading-relaxed">{desc}</div>
  </div>
);

const GalleryItem = ({ title, icon, iconColor, desc, stats, chance, t }: { 
  title: string, 
  icon: React.ReactNode, 
  iconColor: string,
  desc: string,
  stats: { hp: string, speed: string, threat: string },
  chance: string,
  t: (key: string) => string
}) => (
  <div className="bg-sleek-bg/50 border border-sleek-border p-5 rounded-lg hover:border-sleek-accent/40 transition-all flex flex-col gap-4 group">
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-lg bg-sleek-card border border-sleek-border flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform ${iconColor}`}>
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start">
          <h3 className="font-bold text-white uppercase tracking-wider text-sm">{title}</h3>
          <span className="text-[9px] text-sleek-accent font-mono font-bold bg-sleek-accent/10 px-1.5 rounded">{chance}</span>
        </div>
        <div className="flex gap-2 mt-1">
          <span className="text-[8px] bg-sleek-accent-dim text-sleek-accent px-1.5 py-0.5 rounded font-bold uppercase tracking-widest">{stats.threat}</span>
        </div>
      </div>
    </div>
    
    <p className="text-xs text-sleek-text-secondary leading-relaxed h-[40px] overflow-hidden">
      {desc}
    </p>
    
    <div className="grid grid-cols-2 gap-2 pt-4 border-t border-sleek-border/50">
      <div className="flex flex-col">
        <span className="text-[8px] text-sleek-text-secondary uppercase font-bold tracking-tighter">{t('vitalityClass')}</span>
        <span className="text-[11px] text-white font-mono font-bold uppercase tracking-widest">{stats.hp}</span>
      </div>
      <div className="flex flex-col">
        <span className="text-[8px] text-sleek-text-secondary uppercase font-bold tracking-tighter">{t('locomotion')}</span>
        <span className="text-[11px] text-white font-mono font-bold uppercase tracking-widest">{stats.speed}</span>
      </div>
    </div>
  </div>

















































