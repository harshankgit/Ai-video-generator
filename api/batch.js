// Batch processing - create multiple videos in queue
// POST { videos: [{ topic, duration, parts }] } -> { queueId, videos: [{ id, status }] }

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'POST') {
      return handleBatchCreate(req, res);
    } else if (req.method === 'GET') {
      return handleBatchStatus(req, res);
    }
    return res.status(405).json({ error: 'Method not allowed' });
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

async function handleBatchCreate(req, res) {
  const body = await readBody(req);
  const videos = Array.isArray(body.videos) ? body.videos : [];
  
  if (!videos.length) {
    return res.status(400).json({ error: 'videos array required' });
  }

  // Generate queue ID
  const queueId = 'batch_' + Date.now();

  // Create batch job list
  const jobs = videos.map((v, i) => ({
    id: queueId + '_' + i,
    topic: v.topic || 'GTA Gaming Story',
    duration: v.duration || 4,
    parts: v.parts || 1,
    status: 'queued',
    progress: 0,
    createdAt: new Date(),
  }));

  // Store in memory/cache (in production: use database)
  global.batchQueues = global.batchQueues || {};
  global.batchQueues[queueId] = {
    id: queueId,
    createdAt: new Date(),
    totalVideos: videos.length,
    jobs: jobs,
    status: 'processing',
  };

  return res.status(200).json({
    queueId,
    totalVideos: videos.length,
    jobs: jobs.map(j => ({ id: j.id, topic: j.topic, status: j.status })),
  });
}

async function handleBatchStatus(req, res) {
  const queueId = req.query.queueId;
  
  if (!queueId || !global.batchQueues || !global.batchQueues[queueId]) {
    return res.status(404).json({ error: 'Queue not found' });
  }

  const queue = global.batchQueues[queueId];
  
  // Calculate overall progress
  const completedCount = queue.jobs.filter(j => j.status === 'completed').length;
  const overallProgress = Math.round((completedCount / queue.jobs.length) * 100);

  return res.status(200).json({
    queueId: queue.id,
    totalVideos: queue.totalVideos,
    completedVideos: completedCount,
    progress: overallProgress,
    status: overallProgress === 100 ? 'completed' : 'processing',
    jobs: queue.jobs.map(j => ({
      id: j.id,
      topic: j.topic,
      status: j.status,
      progress: j.progress,
    })),
  });
}
