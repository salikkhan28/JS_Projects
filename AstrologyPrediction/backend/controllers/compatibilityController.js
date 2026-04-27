const { compatibilityMatrix } = require('../data/horoscopeData');

/**
 * Build consistent key regardless of sign order
 */
function buildKey(sign1, sign2) {
  const signs = [sign1, sign2].sort();
  return `${signs[0]}-${signs[1]}`;
}

/**
 * GET /api/compatibility?sign1=&sign2=
 * Returns compatibility data for two zodiac signs
 */
const getCompatibility = (req, res) => {
  try {
    const { sign1, sign2 } = req.query;

    if (!sign1 || !sign2) {
      return res.status(400).json({ success: false, error: 'Both sign1 and sign2 are required.' });
    }

    const s1 = sign1.charAt(0).toUpperCase() + sign1.slice(1).toLowerCase();
    const s2 = sign2.charAt(0).toUpperCase() + sign2.slice(1).toLowerCase();

    const key = buildKey(s1, s2);
    const result = compatibilityMatrix[key];

    if (!result) {
      return res.status(404).json({ success: false, error: `Compatibility data not found for ${s1} and ${s2}.` });
    }

    // Breakdown scores for radar-chart-style data
    const breakdown = {
      love: Math.round(result.score * (0.8 + Math.random() * 0.4)),
      communication: Math.round(result.score * (0.8 + Math.random() * 0.4)),
      trust: Math.round(result.score * (0.8 + Math.random() * 0.4)),
      values: Math.round(result.score * (0.8 + Math.random() * 0.4)),
      intellect: Math.round(result.score * (0.8 + Math.random() * 0.4))
    };

    // Cap all at 100
    Object.keys(breakdown).forEach(k => {
      breakdown[k] = Math.min(breakdown[k], 100);
    });

    return res.json({
      success: true,
      data: {
        sign1: s1,
        sign2: s2,
        score: result.score,
        level: result.level,
        message: result.message,
        breakdown
      }
    });
  } catch (err) {
    console.error('[compatibilityController] Error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error.' });
  }
};

module.exports = { getCompatibility };
