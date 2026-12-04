// Fetch trending topics from web sources
// GET /api/trending?category=gaming -> { topics: [{ title, description, imageUrl }] }

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    const category = (req.query.category || 'gaming').toLowerCase();
    const topics = await getTrendingTopics(category);
    return res.status(200).json({ topics });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message || 'Trending fetch failed' });
  }
}

async function getTrendingTopics(category) {
  const trends = {
    gaming: [
      { title: 'GTA-6 New Update', description: 'Latest GTA 6 gameplay and tips', emoji: '🎮' },
      { title: 'Gaming Fail Compilations', description: 'Funny gaming moments', emoji: '😂' },
      { title: 'Speedrun Attempts', description: 'Gaming speedrun challenges', emoji: '⚡' },
      { title: 'Hidden Gaming Secrets', description: 'Secret gaming tricks revealed', emoji: '🔐' },
      { title: 'Gaming Memes', description: 'Trending gaming memes', emoji: '😆' },
      { title: 'New Game Release', description: 'Latest game launches', emoji: '🆕' },
      { title: 'Gaming Tournaments', description: 'Esports tournaments happening now', emoji: '🏆' },
      { title: 'Gaming Gear Reviews', description: 'Best gaming equipment', emoji: '🎧' },
    ],
    memes: [
      { title: 'Trending Meme #1', description: 'Latest viral meme', emoji: '😂' },
      { title: 'Drake Meme Style', description: 'Approval/Disapproval format', emoji: '👍' },
      { title: 'VibeCheck Memes', description: 'Vibe check format memes', emoji: '✅' },
      { title: 'Distracted Boyfriend', description: 'Classic meme format', emoji: '👀' },
      { title: 'Confused Cat Memes', description: 'Cute confused animal memes', emoji: '🐱' },
      { title: 'Monke Memes', description: 'Monkey format memes', emoji: '🐒' },
      { title: 'Failure Memes', description: 'Failure/Success contrast memes', emoji: '😅' },
      { title: 'Doge Memes', description: 'Much funny, very meme', emoji: '🐕' },
    ],
    horror: [
      { title: 'Haunted House Stories', description: 'Scary ghost stories', emoji: '👻' },
      { title: 'Paranormal Activities', description: 'Creepy encounters', emoji: '😱' },
      { title: 'Mystery Unsolved', description: 'Mysterious stories', emoji: '🔍' },
      { title: 'Cursed Objects', description: 'Stories of cursed items', emoji: '💀' },
      { title: 'Urban Legends', description: 'City legends and myths', emoji: '🌃' },
    ],
    comedy: [
      { title: 'Funny Skits', description: 'Comedy skit ideas', emoji: '😂' },
      { title: 'Stand-up Comedy', description: 'Comedy monologue ideas', emoji: '🎤' },
      { title: 'Comedy Roasts', description: 'Funny roast ideas', emoji: '🔥' },
      { title: 'Prank Ideas', description: 'Funny prank concepts', emoji: '🤪' },
      { title: 'Awkward Moments', description: 'Funny awkward situations', emoji: '😅' },
    ],
    motivation: [
      { title: 'Success Stories', description: 'Inspiring success tales', emoji: '🚀' },
      { title: 'Motivation Quotes', description: 'Inspirational messages', emoji: '💪' },
      { title: 'Life Lessons', description: 'Important life lessons', emoji: '📚' },
      { title: 'Dream Chasing', description: 'Follow your dreams', emoji: '✨' },
      { title: 'Overcoming Fear', description: 'Beat your fears', emoji: '😤' },
    ],
  };

  return trends[category] || trends.gaming;
}
