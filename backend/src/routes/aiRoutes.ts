import { Router } from 'express';
import { getBattleVersions, getTrendRadar, getViralStrategy } from '../services/aiService.js';

const router = Router();

router.post('/strategy', async (req, res) => {
  try {
    const { topic, niche } = req.body;
    const data = await getViralStrategy(topic ?? 'AI creator growth', niche);
    return res.json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, error: (error as Error).message });
  }
});

router.get('/trends', async (req, res) => {
  try {
    const topic = typeof req.query.topic === 'string' ? req.query.topic : 'creator economy';
    const data = await getTrendRadar(topic);
    return res.json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, error: (error as Error).message });
  }
});

router.post('/battle', async (req, res) => {
  try {
    const { topic } = req.body;
    const data = await getBattleVersions(topic ?? 'AI creator marketing');
    return res.json({ success: true, data });
  } catch (error) {
    return res.status(500).json({ success: false, error: (error as Error).message });
  }
});

export default router;
