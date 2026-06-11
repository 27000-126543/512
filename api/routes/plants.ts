import { Router, type Request, type Response } from 'express';
import {
  getPlantById,
  getPlantsByProvince,
  getPlantSummary,
  getPlantRanking,
} from '../../src/mock/plants';
import type { PlantSummary, PlantRankingItem, Plant, StringData } from '../../shared/types';

const router = Router();

router.get('/summary', (req: Request, res: Response): void => {
  const province = (req.query.province as string) || '全国';
  const summary: PlantSummary = getPlantSummary(province);
  res.json({
    success: true,
    data: summary,
  });
});

router.get('/ranking', (req: Request, res: Response): void => {
  const type = (req.query.type as 'pr' | 'efficiency') || 'pr';
  const order = (req.query.order as 'desc' | 'asc') || 'desc';
  const ranking: PlantRankingItem[] = getPlantRanking(type, order);
  res.json({
    success: true,
    data: ranking,
  });
});

router.get('/:id/strings', (req: Request, res: Response): void => {
  const { id } = req.params;
  const plant = getPlantById(id);
  if (!plant) {
    res.status(404).json({
      success: false,
      error: '电站不存在',
    });
    return;
  }
  const strings: StringData[] = plant.strings;
  res.json({
    success: true,
    data: strings,
  });
});

router.get('/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const plant = getPlantById(id);
  if (!plant) {
    res.status(404).json({
      success: false,
      error: '电站不存在',
    });
    return;
  }
  res.json({
    success: true,
    data: plant,
  });
});

router.get('/', (req: Request, res: Response): void => {
  const province = (req.query.province as string) || '全国';
  const plants: Plant[] = getPlantsByProvince(province);
  res.json({
    success: true,
    data: plants,
  });
});

export default router;
