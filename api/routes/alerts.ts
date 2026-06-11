import { Router, type Request, type Response } from 'express';
import { mockAlerts, getAlertById, filterAlerts } from '../../src/mock/alerts';
import type { Alert, ApproveAlertRequest } from '../../shared/types';

const router = Router();

router.get('/', (req: Request, res: Response): void => {
  const status = req.query.status as string | undefined;
  const level = req.query.level ? Number(req.query.level) : undefined;
  const keyword = req.query.keyword as string | undefined;

  const alerts: Alert[] = filterAlerts({ status, level, keyword });
  res.json({
    success: true,
    data: alerts,
  });
});

router.get('/:id', (req: Request, res: Response): void => {
  const { id } = req.params;
  const alert = getAlertById(id);
  if (!alert) {
    res.status(404).json({
      success: false,
      error: '预警不存在',
    });
    return;
  }
  res.json({
    success: true,
    data: alert,
  });
});

router.post('/:id/approve', (req: Request, res: Response): void => {
  const { id } = req.params;
  const body = req.body as ApproveAlertRequest;
  const { step, approved, comment } = body;

  const alertIndex = mockAlerts.findIndex(a => a.id === id);
  if (alertIndex === -1) {
    res.status(404).json({
      success: false,
      error: '预警不存在',
    });
    return;
  }

  const alert = { ...mockAlerts[alertIndex] };
  const approvalIndex = alert.approvals.findIndex(a => a.step === step);

  if (approvalIndex === -1) {
    res.status(400).json({
      success: false,
      error: '审批步骤不存在',
    });
    return;
  }

  alert.approvals[approvalIndex] = {
    ...alert.approvals[approvalIndex],
    approved,
    comment,
    approvedAt: new Date().toISOString(),
  };

  if (approved) {
    if (step < 2) {
      alert.currentStep = (step + 1) as 0 | 1 | 2 | 3;
      alert.status = 'processing';
    } else {
      alert.currentStep = 3;
      alert.status = 'approved';
    }
  } else {
    alert.status = 'rejected';
  }

  mockAlerts[alertIndex] = alert;

  res.json({
    success: true,
    data: alert,
  });
});

export default router;
