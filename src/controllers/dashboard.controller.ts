import { DashboardService } from '../services/dashboard.service';
import { Request, Response } from 'express';

const dashboardService = new DashboardService();

export class DashboardController {
  async listAllFoldersDocuments(req: Request, res: Response) {
    const data = await dashboardService.listAllFoldersDocuments();

    return res.status(200).json({
      success: true,
      data,
    });
  }

  async search(req: Request, res: Response) {
    const q = String(req.query.q ?? "").trim();

    if (!q) {
      return res.status(400).json({
        success: false,
        message: "q is required",
      });
    }

    const data = await dashboardService.searchFoldersDocuments(q);

    return res.status(200).json({
      success: true,
      data,
    });
  }

  async listAllCombined(req: Request, res: Response) {
    const data = await dashboardService.listAllCombined();

    return res.status(200).json({
      success: true,
      data,
    });
  }
};
