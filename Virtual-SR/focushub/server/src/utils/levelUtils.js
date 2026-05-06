// XP level thresholds and names
const LEVELS = [
  { level: 5, name: 'Legend',   minXP: 1500 },
  { level: 4, name: 'Master',   minXP: 700  },
  { level: 3, name: 'Scholar',  minXP: 300  },
  { level: 2, name: 'Focused',  minXP: 100  },
  { level: 1, name: 'Beginner', minXP: 0    },
];

// Pure function — derives level from XP points
const computeLevel = (xpPoints) => {
  return LEVELS.find((l) => xpPoints >= l.minXP) || LEVELS[LEVELS.length - 1];
};

module.exports = { computeLevel, LEVELS };
