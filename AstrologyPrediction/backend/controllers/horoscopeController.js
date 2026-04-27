const { horoscopeTemplates } = require('../data/horoscopeData');

/**
 * Generate a deterministic index so the same sign gets same horoscope on same day
 */
function getDailyIndex(sign) {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
  );
  const templates = horoscopeTemplates[sign];
  if (!templates) return 0;
  return dayOfYear % templates.length;
}

/**
 * GET /api/horoscope/:sign
 * Returns daily & weekly horoscope for a zodiac sign
 */
const getHoroscope = (req, res) => {
  try {
    const { sign } = req.params;
    const normalizedSign = sign.charAt(0).toUpperCase() + sign.slice(1).toLowerCase();

    const templates = horoscopeTemplates[normalizedSign];
    if (!templates) {
      return res.status(404).json({ success: false, error: `No horoscope found for sign: ${sign}` });
    }

    const idx = getDailyIndex(normalizedSign);
    const dailyText = templates[idx];

    // Weekly = combine a few entries cyclically
    const weeklyInsights = Array.from({ length: 7 }, (_, i) => ({
      day: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i],
      insight: templates[(idx + i) % templates.length].substring(0, 120) + '...'
    }));

    // Overall rating 1-5
    const today = new Date();
    const rating = ((today.getDate() + normalizedSign.charCodeAt(0)) % 5) + 1;

    return res.json({
      success: true,
      data: {
        sign: normalizedSign,
        period: 'daily',
        date: today.toISOString().split('T')[0],
        rating,
        daily: dailyText,
        weekly: weeklyInsights,
        luckyNumber: (today.getDate() % 9) + 1,
        luckyColor: ['Violet', 'Cosmic Blue', 'Stardust Gold', 'Mystic Purple', 'Celestial Silver'][today.getDate() % 5],
        mood: ['Inspired', 'Energetic', 'Reflective', 'Creative', 'Adventurous', 'Serene'][today.getDay()]
      }
    });
  } catch (err) {
    console.error('[horoscopeController] Error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error.' });
  }
};

/**
 * GET /api/horoscope
 * Returns today's overview for all signs
 */
const getAllHoroscopes = (req, res) => {
  try {
    const signs = Object.keys(horoscopeTemplates);
    const today = new Date();

    const data = signs.map(sign => {
      const templates = horoscopeTemplates[sign];
      const idx = getDailyIndex(sign);
      return {
        sign,
        preview: templates[idx].substring(0, 100) + '...',
        rating: ((today.getDate() + sign.charCodeAt(0)) % 5) + 1
      };
    });

    return res.json({ success: true, data, date: today.toISOString().split('T')[0] });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Internal server error.' });
  }
};

module.exports = { getHoroscope, getAllHoroscopes };
