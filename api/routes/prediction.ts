import { Router, type Request, type Response } from 'express';

const router = Router();

interface PredictionHourly {
  time: string;
  power: number;
  irradiance: number;
}

interface PredictionResult {
  date: string;
  totalGeneration: number;
  peakPower: number;
  peakTime: string;
  hourly: PredictionHourly[];
  confidence: number;
  modelVersion: string;
}

const generateMockPrediction = (): PredictionResult => {
  const today = new Date();
  const dateStr = today.toISOString().split('T')[0];
  const hourly: PredictionHourly[] = [];

  for (let hour = 0; hour < 24; hour++) {
    const tempFactor = hour >= 6 && hour <= 18 ? Math.sin(((hour - 6) / 12) * Math.PI) : 0;
    const irradiance = tempFactor > 0 ? Math.round(tempFactor * 800 + Math.random() * 100) : 0;
    const power = tempFactor > 0 ? Number((tempFactor * 4500 + Math.random() * 300).toFixed(2)) : 0;
    const time = new Date(today);
    time.setHours(hour, 0, 0, 0);
    hourly.push({
      time: time.toISOString(),
      power,
      irradiance,
    });
  }

  const totalGeneration = Number(hourly.reduce((sum, h) => sum + h.power, 0).toFixed(2));
  const peakHour = hourly.reduce((max, h) => (h.power > max.power ? h : max), hourly[0]);

  return {
    date: dateStr,
    totalGeneration,
    peakPower: peakHour.power,
    peakTime: peakHour.time,
    hourly,
    confidence: Number((0.85 + Math.random() * 0.1).toFixed(3)),
    modelVersion: 'v2.3.1',
  };
};

router.post('/upload', (req: Request, res: Response): void => {
  const result: PredictionResult = generateMockPrediction();
  res.json({
    success: true,
    message: '预测完成',
    data: result,
  });
});

export default router;
