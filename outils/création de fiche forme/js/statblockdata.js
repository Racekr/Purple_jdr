// Static data for the D&D 5e monster stat block generator (replaces js/JSON/statblockdata.json; FR = display labels)
var STATBLOCK_DATA = {
 "statNames": [
  "str",
  "dex",
  "con",
  "int",
  "wis",
  "cha"
 ],
 "types": [
  "aberration",
  "beast",
  "celestial",
  "construct",
  "dragon",
  "elemental",
  "fey",
  "fiend",
  "giant",
  "humanoid",
  "monstrosity",
  "ooze",
  "plant",
  "undead"
 ],
 "sizes": {
  "tiny": {
   "hitDie": 4
  },
  "small": {
   "hitDie": 6
  },
  "medium": {
   "hitDie": 8
  },
  "large": {
   "hitDie": 10
  },
  "huge": {
   "hitDie": 12
  },
  "gargantuan": {
   "hitDie": 20
  }
 },
 "stats": [
  {
   "name": "str",
   "order": 0
  },
  {
   "name": "dex",
   "order": 1
  },
  {
   "name": "con",
   "order": 2
  },
  {
   "name": "int",
   "order": 3
  },
  {
   "name": "wis",
   "order": 4
  },
  {
   "name": "cha",
   "order": 5
  }
 ],
 "allSkills": [
  {
   "name": "Acrobatics",
   "stat": "dex"
  },
  {
   "name": "Animal Handling",
   "stat": "wis"
  },
  {
   "name": "Arcana",
   "stat": "int"
  },
  {
   "name": "Athletics",
   "stat": "str"
  },
  {
   "name": "Deception",
   "stat": "cha"
  },
  {
   "name": "History",
   "stat": "int"
  },
  {
   "name": "Insight",
   "stat": "wis"
  },
  {
   "name": "Intimidation",
   "stat": "cha"
  },
  {
   "name": "Investigation",
   "stat": "int"
  },
  {
   "name": "Medicine",
   "stat": "wis"
  },
  {
   "name": "Nature",
   "stat": "int"
  },
  {
   "name": "Perception",
   "stat": "wis"
  },
  {
   "name": "Performance",
   "stat": "cha"
  },
  {
   "name": "Persuasion",
   "stat": "cha"
  },
  {
   "name": "Religion",
   "stat": "int"
  },
  {
   "name": "Sleight of Hand",
   "stat": "dex"
  },
  {
   "name": "Stealth",
   "stat": "dex"
  },
  {
   "name": "Survival",
   "stat": "wis"
  }
 ],
 "allNormalDamageTypes": [
  "acid",
  "bludgeoning",
  "cold",
  "fire",
  "force",
  "lightning",
  "necrotic",
  "piercing",
  "poison",
  "psychic",
  "radiant",
  "slashing",
  "thunder"
 ],
 "attackTypes": [
  "melee or ranged weapon attack:",
  "melee weapon attack:",
  "ranged weapon attack:",
  "melee or ranged spell attack:",
  "melee spell attack:",
  "ranged spell attack:"
 ],
 "armors": {
  "natural armor": {
   "type": "natural",
   "ac": 10
  },
  "mage armor": {
   "type": "light",
   "ac": 10
  },
  "other": {
   "type": "other",
   "ac": 0
  },
  "padded armor": {
   "type": "light",
   "ac": 11
  },
  "leather armor": {
   "type": "light",
   "ac": 11
  },
  "studded leather": {
   "type": "light",
   "ac": 12
  },
  "hide armor": {
   "type": "medium",
   "ac": 12
  },
  "chain shirt": {
   "type": "medium",
   "ac": 13
  },
  "scale mail": {
   "type": "medium",
   "ac": 14
  },
  "breastplate": {
   "type": "medium",
   "ac": 14
  },
  "half plate": {
   "type": "medium",
   "ac": 15
  },
  "ring mail": {
   "type": "heavy",
   "ac": 14
  },
  "chain mail": {
   "type": "heavy",
   "ac": 16
  },
  "splint": {
   "type": "heavy",
   "ac": 17
  },
  "plate": {
   "type": "heavy",
   "ac": 18
  }
 },
 "crs": {
  "0": {
   "xp": 10,
   "prof": 2
  },
  "1/8": {
   "xp": 25,
   "prof": 2
  },
  "1/4": {
   "xp": 50,
   "prof": 2
  },
  "1/2": {
   "xp": 100,
   "prof": 2
  },
  "1": {
   "xp": 200,
   "prof": 2
  },
  "2": {
   "xp": 450,
   "prof": 2
  },
  "3": {
   "xp": 700,
   "prof": 2
  },
  "4": {
   "xp": 1100,
   "prof": 2
  },
  "5": {
   "xp": 1800,
   "prof": 3
  },
  "6": {
   "xp": 2300,
   "prof": 3
  },
  "7": {
   "xp": 2900,
   "prof": 3
  },
  "8": {
   "xp": 3900,
   "prof": 3
  },
  "9": {
   "xp": 5000,
   "prof": 4
  },
  "10": {
   "xp": 5900,
   "prof": 4
  },
  "11": {
   "xp": 7200,
   "prof": 4
  },
  "12": {
   "xp": 8400,
   "prof": 4
  },
  "13": {
   "xp": 10000,
   "prof": 5
  },
  "14": {
   "xp": 11500,
   "prof": 5
  },
  "15": {
   "xp": 13000,
   "prof": 5
  },
  "16": {
   "xp": 15000,
   "prof": 5
  },
  "17": {
   "xp": 18000,
   "prof": 6
  },
  "18": {
   "xp": 20000,
   "prof": 6
  },
  "19": {
   "xp": 22000,
   "prof": 6
  },
  "20": {
   "xp": 25000,
   "prof": 6
  },
  "21": {
   "xp": 33000,
   "prof": 7
  },
  "22": {
   "xp": 41000,
   "prof": 7
  },
  "23": {
   "xp": 50000,
   "prof": 7
  },
  "24": {
   "xp": 62000,
   "prof": 7
  },
  "25": {
   "xp": 75000,
   "prof": 8
  },
  "26": {
   "xp": 90000,
   "prof": 8
  },
  "27": {
   "xp": 105000,
   "prof": 8
  },
  "28": {
   "xp": 120000,
   "prof": 8
  },
  "29": {
   "xp": 135000,
   "prof": 9
  },
  "30": {
   "xp": 155000,
   "prof": 9
  }
 },
 "commonAbilities": [
  {
   "name": "Capacités courantes (choisir)"
  },
  {
   "name": "Amphibie",
   "desc": "[MON] peut respirer dans l'air et sous l'eau."
  },
  {
   "name": "Armes angéliques",
   "desc": "Les attaques d'arme de [MON] sont magiques. Quand [MON] touche avec une arme, celle-ci inflige 4d8 dégâts radiants supplémentaires (inclus dans l'attaque)."
  },
  {
   "name": "Vulnérabilité à l'antimagie",
   "desc": "[MON] est neutralisé tant qu'il se trouve dans la zone d'un _champ antimagie_. S'il est ciblé par _dissipation de la magie_, il doit réussir un jet de sauvegarde de Constitution contre le DD de sauvegarde du lanceur de sorts, sous peine de tomber inconscient pendant 1 minute."
  },
  {
   "name": "Brutal",
   "desc": "Une arme de corps à corps inflige un dé de dégâts supplémentaire quand [MON] touche avec elle (inclus dans l'attaque)."
  },
  {
   "name": "Charge",
   "desc": "Si [MON] se déplace d'au moins 6 m en ligne droite vers une cible puis la touche avec une attaque de corps à corps au cours du même tour, la cible subit 9 (2d8) dégâts supplémentaires du type de l'attaque. Si la cible est une créature, elle doit réussir un jet de sauvegarde de Force DD [FOR DD] sous peine d'être jetée à terre."
  },
  {
   "name": "Fausse apparence",
   "desc": "Tant que [MON] reste immobile, il est impossible de le distinguer d'{un objet ou d'une créature ordinaire}."
  },
  {
   "name": "Attaque en vol",
   "desc": "[MON] ne provoque pas d'attaque d'opportunité quand il sort en volant de la portée d'un ennemi."
  },
  {
   "name": "Retenir son souffle",
   "desc": "[MON] peut retenir son souffle pendant 15 minutes."
  },
  {
   "name": "Ouïe et odorat aiguisés",
   "desc": "[MON] a un avantage aux tests de Sagesse (Perception) basés sur l'ouïe ou l'odorat."
  },
  {
   "name": "Sens aiguisés",
   "desc": "[MON] a un avantage aux tests de Sagesse (Perception) basés sur la vue, l'ouïe ou l'odorat."
  },
  {
   "name": "Vue aiguisée",
   "desc": "[MON] a un avantage aux tests de Sagesse (Perception) basés sur la vue."
  },
  {
   "name": "Résistance légendaire (3/jour)",
   "realname": "Résistance légendaire (3/jour)",
   "desc": "Si [MON] rate un jet de sauvegarde, il peut choisir de le réussir à la place."
  },
  {
   "name": "Résistance à la magie",
   "desc": "[MON] a un avantage aux jets de sauvegarde contre les sorts et autres effets magiques."
  },
  {
   "name": "Armes magiques",
   "desc": "Les attaques d'arme de [MON] sont magiques."
  },
  {
   "name": "Tactique de meute",
   "desc": "[MON] a un avantage aux jets d'attaque contre une créature si au moins un allié de [MON] se trouve à 1,5 m ou moins de cette créature et n'est pas neutralisé."
  },
  {
   "name": "Régénération",
   "desc": "[MON] récupère 10 points de vie au début de son tour. S'il subit des dégâts d'acide ou de feu, ce trait ne fonctionne pas au début de son prochain tour. [MON] ne meurt que s'il commence son tour à 0 point de vie et ne se régénère pas."
  },
  {
   "name": "Monstre de siège",
   "desc": "[MON] inflige des dégâts doublés aux objets et aux structures."
  },
  {
   "name": "Pattes d'araignée",
   "desc": "[MON] peut escalader les surfaces difficiles, y compris à l'envers au plafond, sans avoir besoin de faire de test de caractéristique."
  },
  {
   "name": "Bond sans élan",
   "desc": "Le saut en longueur de [MON] peut atteindre 6 m et son saut en hauteur 3 m, avec ou sans élan."
  },
  {
   "name": "Sensibilité au soleil",
   "desc": "Lorsqu'il est exposé à la lumière du soleil, [MON] a un désavantage aux jets d'attaque ainsi qu'aux tests de Sagesse (Perception) basés sur la vue."
  },
  {
   "name": "Robustesse des morts-vivants",
   "desc": "Si des dégâts réduisent [MON] à 0 point de vie, il doit faire un jet de sauvegarde de Constitution avec un DD égal à 5 + les dégâts subis, sauf si les dégâts sont radiants ou résultent d'un coup critique. En cas de réussite, [MON] tombe à 1 point de vie à la place."
  },
  {
   "name": "Incantation innée",
   "desc": "La caractéristique d'incantation innée de [MON] est le Charisme (DD de sauvegarde des sorts [CHA DD], [CHA ATQ] au toucher pour les attaques de sort). [MON] peut lancer les sorts suivants de manière innée, sans avoir besoin de composantes matérielles :\n\n\n>À volonté : _détection de la magie_, _main du mage_\n>3/jour chacun : _vol_, _invisibilité_\n>1/jour chacun : _porte dimensionnelle_"
  },
  {
   "name": "Incantation",
   "desc": "[MON] est un lanceur de sorts de niveau 5. Sa caractéristique d'incantation est l'Intelligence (DD de sauvegarde des sorts [INT DD], [INT ATQ] au toucher pour les attaques de sort). [MON] a préparé les sorts de magicien suivants :\n\n\n>Tours de magie (à volonté) : _trait de feu_, _main du mage_, _prestidigitation_\n>Niveau 1 (4 emplacements) : _projectile magique_, _bouclier_, _sommeil_\n>Niveau 2 (3 emplacements) : _pas brumeux_, _toile d'araignée_\n>Niveau 3 (2 emplacements) : _contresort_, _boule de feu_"
  },
  {
   "name": "Attaques multiples",
   "realname": "Attaques multiples",
   "desc": "[MON] effectue deux attaques."
  },
  {
   "name": "Présence terrifiante",
   "desc": "Chaque créature choisie par [MON] qui se trouve à 36 m ou moins de lui et qui est consciente de sa présence doit réussir un jet de sauvegarde de Sagesse DD [CHA DD] sous peine d'être effrayée pendant 1 minute. Une créature peut refaire le jet de sauvegarde à la fin de chacun de ses tours, mettant fin à l'effet sur elle-même en cas de réussite. Si le jet de sauvegarde d'une créature est réussi ou si l'effet prend fin pour elle, elle est immunisée contre la Présence terrifiante de [MON] pendant 24 heures."
  },
  {
   "name": "Morsure (attaque)",
   "realname": "Morsure",
   "desc": "_Attaque d'arme au corps à corps :_ [FOR ATQ] au toucher, allonge 1,5 m, une cible. _Touché :_ [FOR 1D8] dégâts perforants."
  },
  {
   "name": "Griffes (attaque)",
   "realname": "Griffes",
   "desc": "_Attaque d'arme au corps à corps :_ [FOR ATQ] au toucher, allonge 1,5 m, une cible. _Touché :_ [FOR 1D6] dégâts tranchants."
  },
  {
   "name": "Coup (attaque)",
   "realname": "Coup",
   "desc": "_Attaque d'arme au corps à corps :_ [FOR ATQ] au toucher, allonge 1,5 m, une cible. _Touché :_ [FOR 1D8] dégâts contondants."
  },
  {
   "name": "Détection (action légendaire)",
   "realname": "Détection",
   "desc": "[MON] effectue un test de Sagesse (Perception)."
  },
  {
   "name": "Attaque de queue (action légendaire)",
   "realname": "Attaque de queue",
   "desc": "[MON] effectue une attaque de queue."
  }
 ],
 "defaultPreset": {
  "name": "Monstre",
  "size": "Medium",
  "type": "humanoid",
  "subtype": "",
  "alignment": "n'importe quel alignement",
  "armor_class": 10,
  "armor_desc": null,
  "hit_points": 22,
  "hit_dice": "5d8",
  "speed": {
   "walk": 30
  },
  "strength": 10,
  "dexterity": 10,
  "constitution": 10,
  "intelligence": 10,
  "wisdom": 10,
  "charisma": 10,
  "strength_save": null,
  "dexterity_save": null,
  "constitution_save": null,
  "intelligence_save": null,
  "wisdom_save": null,
  "charisma_save": null,
  "skills": {},
  "damage_vulnerabilities": "",
  "damage_resistances": "",
  "damage_immunities": "",
  "condition_immunities": "",
  "senses": "",
  "languages": "",
  "challenge_rating": "1",
  "special_abilities": [
   {
    "name": "Trait d'exemple",
    "desc": "Ceci est un trait d'exemple. Utilisez le formulaire ci-dessous pour ajouter, modifier ou supprimer des capacités."
   }
  ],
  "actions": [
   {
    "name": "Attaques multiples",
    "desc": "[MON] effectue deux attaques."
   },
   {
    "name": "Coup",
    "desc": "_Attaque d'arme au corps à corps :_ [FOR ATQ] au toucher, allonge 1,5 m, une cible. _Touché :_ [FOR 1D8] dégâts contondants."
   }
  ],
  "reactions": [],
  "legendary_desc": "",
  "legendary_actions": null
 },
 "fr": {
  "types": {
   "aberration": "aberration",
   "beast": "bête",
   "celestial": "céleste",
   "construct": "artificiel",
   "dragon": "dragon",
   "elemental": "élémentaire",
   "fey": "fée",
   "fiend": "fiélon",
   "giant": "géant",
   "humanoid": "humanoïde",
   "monstrosity": "monstruosité",
   "ooze": "vase",
   "plant": "plante",
   "undead": "mort-vivant"
  },
  "sizes": {
   "tiny": "de très petite taille",
   "small": "de petite taille",
   "medium": "de taille moyenne",
   "large": "de grande taille",
   "huge": "de très grande taille",
   "gargantuan": "de taille gigantesque"
  },
  "stats": {
   "str": "For",
   "dex": "Dex",
   "con": "Con",
   "int": "Int",
   "wis": "Sag",
   "cha": "Cha"
  },
  "skills": {
   "acrobatics": "Acrobaties",
   "animal handling": "Dressage",
   "arcana": "Arcanes",
   "athletics": "Athlétisme",
   "deception": "Tromperie",
   "history": "Histoire",
   "insight": "Perspicacité",
   "intimidation": "Intimidation",
   "investigation": "Investigation",
   "medicine": "Médecine",
   "nature": "Nature",
   "perception": "Perception",
   "performance": "Représentation",
   "persuasion": "Persuasion",
   "religion": "Religion",
   "sleight of hand": "Escamotage",
   "stealth": "Discrétion",
   "survival": "Survie"
  },
  "conditions": {
   "blinded": "aveuglé",
   "charmed": "charmé",
   "deafened": "assourdi",
   "exhaustion": "épuisement",
   "frightened": "effrayé",
   "grappled": "agrippé",
   "incapacitated": "neutralisé",
   "invisible": "invisible",
   "paralyzed": "paralysé",
   "petrified": "pétrifié",
   "poisoned": "empoisonné",
   "prone": "à terre",
   "restrained": "entravé",
   "stunned": "étourdi",
   "unconscious": "inconscient"
  },
  "damage": {
   "acid": "acide",
   "bludgeoning": "contondant",
   "cold": "froid",
   "fire": "feu",
   "force": "force",
   "lightning": "foudre",
   "necrotic": "nécrotique",
   "piercing": "perforant",
   "poison": "poison",
   "psychic": "psychique",
   "radiant": "radiant",
   "slashing": "tranchant",
   "thunder": "tonnerre",
   "bludgeoning, piercing, and slashing from nonmagical attacks": "contondant, perforant et tranchant d'attaques non magiques",
   "bludgeoning, piercing, and slashing from nonmagical attacks that aren't silvered": "contondant, perforant et tranchant d'attaques non magiques non argentées",
   "bludgeoning, piercing, and slashing from nonmagical attacks that aren't adamantine": "contondant, perforant et tranchant d'attaques non magiques non en adamantine",
   "bludgeoning, piercing and slashing from nonmagical attacks": "contondant, perforant et tranchant d'attaques non magiques",
   "bludgeoning, piercing, and slashing from nonmagical weapons": "contondant, perforant et tranchant d'attaques non magiques"
  },
  "languages": {
   "all": "toutes",
   "abyssal": "Abyssal",
   "aquan": "Aquatique",
   "auran": "Aérien",
   "celestial": "Céleste",
   "common": "Commun",
   "deep speech": "Langue des profondeurs",
   "draconic": "Draconique",
   "dwarvish": "Nain",
   "elvish": "Elfique",
   "giant": "Géant",
   "gnomish": "Gnome",
   "goblin": "Gobelin",
   "halfling": "Halfelin",
   "ignan": "Igné",
   "infernal": "Infernal",
   "orc": "Orque",
   "primordial": "Primordial",
   "sylvan": "Sylvestre",
   "terran": "Terreux",
   "undercommon": "Commun des profondeurs"
  },
  "armors": {
   "natural armor": "armure naturelle",
   "mage armor": "armure du mage",
   "padded armor": "armure matelassée",
   "leather armor": "armure de cuir",
   "studded leather": "cuir clouté",
   "hide armor": "armure de peaux",
   "chain shirt": "chemise de mailles",
   "scale mail": "armure d'écailles",
   "breastplate": "cuirasse",
   "half plate": "demi-plate",
   "ring mail": "broigne",
   "chain mail": "cotte de mailles",
   "splint": "clibanion",
   "plate": "harnois"
  }
 }
};
