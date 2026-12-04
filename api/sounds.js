// Sound effects library - returns free CC0 sound URLs
// GET /api/sounds?type=gaming -> { sounds: [{ name, url, duration }] }

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    const type = (req.query.type || 'general').toLowerCase();
    const sounds = getSoundLibrary(type);
    return res.status(200).json({ sounds });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Sound library error' });
  }
}

function getSoundLibrary(type) {
  const FREE_CC0_SOUNDS = {
    gaming: [
      { name: 'Level Complete', url: 'https://freepd.com/music/Level%20Complete.mp3', duration: 3 },
      { name: 'Victory Theme', url: 'https://freepd.com/music/Victory%20Theme.mp3', duration: 4 },
      { name: 'Epic Battle', url: 'https://freepd.com/music/Epic%20Battle.mp3', duration: 8 },
      { name: 'GTA Style Music', url: 'https://freepd.com/music/GTA%20Style%20Music.mp3', duration: 6 },
      { name: 'Arcade Gaming', url: 'https://freepd.com/music/Arcade%20Gaming.mp3', duration: 5 },
      { name: 'High Score', url: 'https://freepd.com/music/High%20Score.mp3', duration: 4 },
      { name: 'Power Up', url: 'https://freepd.com/music/Power%20Up.mp3', duration: 2 },
      { name: 'Boss Fight', url: 'https://freepd.com/music/Boss%20Fight.mp3', duration: 7 },
    ],
    comedy: [
      { name: 'Funny Laugh', url: 'https://freepd.com/music/Funny%20Laugh.mp3', duration: 2 },
      { name: 'Comic Relief', url: 'https://freepd.com/music/Comic%20Relief.mp3', duration: 4 },
      { name: 'Silly Sound', url: 'https://freepd.com/music/Silly%20Sound.mp3', duration: 1 },
      { name: 'Whoosh Effect', url: 'https://freepd.com/music/Whoosh%20Effect.mp3', duration: 1 },
      { name: 'Boom Sound', url: 'https://freepd.com/music/Boom%20Sound.mp3', duration: 1 },
    ],
    horror: [
      { name: 'Spooky Ambiance', url: 'https://freepd.com/music/Spooky%20Ambiance.mp3', duration: 8 },
      { name: 'Creepy Music', url: 'https://freepd.com/music/Creepy%20Music.mp3', duration: 6 },
      { name: 'Scary Sound', url: 'https://freepd.com/music/Scary%20Sound.mp3', duration: 2 },
      { name: 'Ghost Whisper', url: 'https://freepd.com/music/Ghost%20Whisper.mp3', duration: 3 },
    ],
    motivation: [
      { name: 'Inspirational', url: 'https://freepd.com/music/Inspirational.mp3', duration: 5 },
      { name: 'Uplifting', url: 'https://freepd.com/music/Uplifting.mp3', duration: 6 },
      { name: 'Success Music', url: 'https://freepd.com/music/Success%20Music.mp3', duration: 4 },
      { name: 'Achievement', url: 'https://freepd.com/music/Achievement.mp3', duration: 3 },
    ],
    transitions: [
      { name: 'Transition 1', url: 'https://freepd.com/music/Transition%201.mp3', duration: 1 },
      { name: 'Transition 2', url: 'https://freepd.com/music/Transition%202.mp3', duration: 1 },
      { name: 'Transition 3', url: 'https://freepd.com/music/Transition%203.mp3', duration: 1 },
      { name: 'Swoosh', url: 'https://freepd.com/music/Swoosh.mp3', duration: 1 },
    ],
    background: [
      { name: 'Ambient Background', url: 'https://freepd.com/music/Ambient%20Background.mp3', duration: 15 },
      { name: 'Chill Beats', url: 'https://freepd.com/music/Chill%20Beats.mp3', duration: 12 },
      { name: 'Lo-Fi Hip Hop', url: 'https://freepd.com/music/Lo-Fi%20Hip%20Hop.mp3', duration: 10 },
      { name: 'Relaxing Vibes', url: 'https://freepd.com/music/Relaxing%20Vibes.mp3', duration: 15 },
    ],
  };

  return FREE_CC0_SOUNDS[type] || FREE_CC0_SOUNDS.gaming;
}
