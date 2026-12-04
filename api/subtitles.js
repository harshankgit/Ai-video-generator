// Multi-language subtitle generator
// POST { text, language } -> { subtitles: [{ time, text }] }

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    const body = await readBody(req);
    const { text, language = 'en' } = body;
    
    if (!text) return res.status(400).json({ error: 'text required' });

    const subtitles = generateSubtitles(text, language);
    return res.status(200).json({ subtitles, language });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message });
  }
}

function readBody(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  if (typeof req.body === 'string') return Promise.resolve(JSON.parse(req.body || '{}'));
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      try { resolve(JSON.parse(data || '{}')); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

function generateSubtitles(text, language) {
  const sentences = text.split(/(?<=[.!?])\s+/);
  const subtitles = [];
  let timeMs = 0;
  const avgWordsPerSecond = 2.5; // Speech rate

  for (const sentence of sentences) {
    const words = sentence.trim().split(/\s+/).length;
    const durationMs = (words / avgWordsPerSecond) * 1000;
    const endTimeMs = timeMs + durationMs;

    subtitles.push({
      startTime: formatTime(timeMs),
      endTime: formatTime(endTimeMs),
      startMs: timeMs,
      endMs: endTimeMs,
      text: formatSubtitle(sentence.trim(), language),
    });

    timeMs = endTimeMs + 100; // Small gap between subtitles
  }

  return subtitles;
}

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = Math.floor(ms % 1000);

  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)},${padMs(milliseconds)}`;
}

function pad(num) {
  return String(num).padStart(2, '0');
}

function padMs(num) {
  return String(num).padStart(3, '0');
}

function formatSubtitle(text, language) {
  const translations = {
    en: (t) => t,
    hi: (t) => translateToHindi(t),
    hinglish: (t) => text, // Keep as-is for Hinglish
  };

  return translations[language]?.(text) || text;
}

function translateToHindi(text) {
  // Simple phonetic Hindi mapping (in real app, use Google Translate API)
  const hindiMap = {
    'hello': 'नमस्ते',
    'goodbye': 'अलविदा',
    'thank you': 'धन्यवाद',
    'yes': 'हाँ',
    'no': 'नहीं',
    'please': 'कृपया',
    'sorry': 'क्षमा करें',
    'friend': 'दोस्त',
    'love': 'प्यार',
    'game': 'खेल',
    'video': 'वीडियो',
    'story': 'कहानी',
    'adventure': 'रोमांच',
  };

  let translated = text;
  for (const [eng, hin] of Object.entries(hindiMap)) {
    const regex = new RegExp(`\\b${eng}\\b`, 'gi');
    translated = translated.replace(regex, hin);
  }

  return translated;
}

// SRT format generator
export function generateSRT(subtitles, index = 1) {
  return subtitles
    .map((sub, i) => {
      return `${index + i}\n${sub.startTime} --> ${sub.endTime}\n${sub.text}\n`;
    })
    .join('\n');
}

// VTT format generator
export function generateVTT(subtitles) {
  let vtt = 'WEBVTT\n\n';
  for (const sub of subtitles) {
    vtt += `${sub.startTime.replace(',', '.')} --> ${sub.endTime.replace(',', '.')}\n${sub.text}\n\n`;
  }
  return vtt;
}

// JSON format for web playback
export function generateJSON(subtitles) {
  return JSON.stringify({
    format: 'json',
    subtitles: subtitles.map(s => ({
      startMs: s.startMs,
      endMs: s.endMs,
      text: s.text,
    })),
  }, null, 2);
}
