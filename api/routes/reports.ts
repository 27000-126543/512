import { Router, type Request, type Response } from 'express';
import { getReportSummaries, getReportById } from '../../src/mock/reports';
import type { ReportSummary, ReportDetail } from '../../shared/types';

const router = Router();

router.get('/', (req: Request, res: Response): void => {
  const reports: ReportSummary[] = getReportSummaries();
  res.json({
    success: true,
    data: reports,
  });
});

router.get('/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const report = getReportById(id);
  if (!report) {
    res.status(404).json({
      success: false,
      error: '报告不存在',
    });
    return;
  }
  const reportDetail: ReportDetail = report;
  res.json({
    success: true,
    data: reportDetail,
  });
});

export default router;
