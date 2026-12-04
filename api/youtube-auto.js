// YouTube Auto-Upload - upload video to YouTube channel automatically
// POST { videoBlob, title, description, tags, schedule } -> { videoId, url, status }

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    const youtubeToken = req.headers.authorization?.replace('Bearer ', '') || process.env.YOUTUBE_TOKEN;
    
    if (!youtubeToken) {
      return res.status(401).json({ 
        error: 'YouTube token required',
        hint: 'Settings → Connect YouTube Channel or add YOUTUBE_TOKEN env var'
      });
    }

    return handleYouTubeUpload(req, res, youtubeToken);
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message || 'Upload failed' });
  }
}

async function handleYouTubeUpload(req, res, token) {
  const body = await readBody(req);
  
  const {
    videoBase64,
    title = 'AI Generated Video',
    description = 'Created with AI Story Video Studio - Free AI video maker',
    tags = ['ai-generated', 'gaming', 'shorts'],
    privacyStatus = 'public',
    scheduleTime = null,
  } = body;

  if (!videoBase64) {
    return res.status(400).json({ error: 'videoBase64 required' });
  }

  try {
    // Convert base64 to buffer
    const videoBuffer = Buffer.from(videoBase64, 'base64');

    // Create YouTube upload request
    const response = await fetch('https://www.googleapis.com/youtube/v3/videos?part=snippet,status', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        snippet: {
          title: title.slice(0, 100),
          description: description.slice(0, 5000),
          tags: tags.slice(0, 500),
          categoryId: '20', // Gaming category
          defaultLanguage: 'en-US',
          defaultAudioLanguage: 'en-US',
        },
        status: {
          privacyStatus: privacyStatus,
          publishAt: scheduleTime || new Date().toISOString(),
        },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`YouTube API: ${response.status} - ${error}`);
    }

    const data = await response.json();
    const videoId = data.id;

    // Upload video file
    const uploadResponse = await fetch(
      `https://www.googleapis.com/upload/youtube/v3/videos?uploadType=media&part=snippet,status`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'video/mp4',
        },
        body: videoBuffer,
      }
    );

    if (!uploadResponse.ok) {
      throw new Error(`Video upload failed: ${uploadResponse.status}`);
    }

    return res.status(200).json({
      success: true,
      videoId: videoId,
      url: `https://youtube.com/watch?v=${videoId}`,
      status: scheduleTime ? 'scheduled' : 'published',
      uploadedAt: new Date(),
    });
  } catch (e) {
    console.error('YouTube upload error:', e);
    return res.status(500).json({ 
      error: e.message,
      hint: 'Make sure YouTube token has upload permission'
    });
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
