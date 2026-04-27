const zodiacData = require('../data/zodiacData');

/**
 * Get zodiac sign from month and day
 */
function getZodiacSign(month, day) {
  const m = parseInt(month);
  const d = parseInt(day);

  if ((m === 3 && d >= 21) || (m === 4 && d <= 19)) return 'Aries';
  if ((m === 4 && d >= 20) || (m === 5 && d <= 20)) return 'Taurus';
  if ((m === 5 && d >= 21) || (m === 6 && d <= 20)) return 'Gemini';
  if ((m === 6 && d >= 21) || (m === 7 && d <= 22)) return 'Cancer';
  if ((m === 7 && d >= 23) || (m === 8 && d <= 22)) return 'Leo';
  if ((m === 8 && d >= 23) || (m === 9 && d <= 22)) return 'Virgo';
  if ((m === 9 && d >= 23) || (m === 10 && d <= 22)) return 'Libra';
  if ((m === 10 && d >= 23) || (m === 11 && d <= 21)) return 'Scorpio';
  if ((m === 11 && d >= 22) || (m === 12 && d <= 21)) return 'Sagittarius';
  if ((m === 12 && d >= 22) || (m === 1 && d <= 19)) return 'Capricorn';
  if ((m === 1 && d >= 20) || (m === 2 && d <= 18)) return 'Aquarius';
  if ((m === 2 && d >= 19) || (m === 3 && d <= 20)) return 'Pisces';
  return null;
}

/**
 * GET /api/zodiac?month=&day=
 * Returns full zodiac sign data based on DOB
 */
const getZodiac = (req, res) => {
  try {
    const { month, day, name } = req.query;

    if (!month || !day) {
      return res.status(400).json({ success: false, error: 'Month and day are required.' });
    }

    const m = parseInt(month);
    const d = parseInt(day);

    if (isNaN(m) || isNaN(d) || m < 1 || m > 12 || d < 1 || d > 31) {
      return res.status(400).json({ success: false, error: 'Invalid date values.' });
    }

    const signName = getZodiacSign(m, d);
    if (!signName) {
      return res.status(400).json({ success: false, error: 'Could not determine zodiac sign.' });
    }

    const sign = zodiacData.find(z => z.name === signName);
    if (!sign) {
      return res.status(500).json({ success: false, error: 'Zodiac data not found.' });
    }

    return res.json({
      success: true,
      data: {
        name: name || '',
        ...sign
      }
    });
  } catch (err) {
    console.error('[zodiacController] Error:', err);
    return res.status(500).json({ success: false, error: 'Internal server error.' });
  }
};

/**
 * GET /api/zodiac/all
 * Returns all zodiac signs
 */
const getAllZodiacs = (req, res) => {
  try {
    return res.json({ success: true, data: zodiacData });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Internal server error.' });
  }
};

module.exports = { getZodiac, getAllZodiacs, getZodiacSign };
