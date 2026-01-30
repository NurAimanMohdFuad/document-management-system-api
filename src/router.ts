import { NextFunction, Request, Response, Router } from 'express';
import { DocumentController } from './controllers/document.controller';
import { FolderController } from './controllers/folder.controller';
import { DashboardController } from './controllers/dashboard.controller';

const router = Router();

const documentController = new DocumentController();
const folderController = new FolderController();
const dashboardController = new DashboardController();

const asyncHandler =
  (handler: (req: Request, res: Response, next?: NextFunction) => Promise<any>) =>
  (req: Request, res: Response, next: NextFunction) =>
    Promise.resolve(handler(req, res, next)).catch(next);

// General routes
router.get('/api/dashboard', asyncHandler(dashboardController.listAllFoldersDocuments));
router.get('/api/dashboard/combined', asyncHandler(dashboardController.listAllCombined));
router.get('/api/search', asyncHandler(dashboardController.search));

// Folder routes
router.post('/api/folders', asyncHandler(folderController.createFolder));
router.get('/api/folders', asyncHandler(folderController.listFolders));

// Document routes
router.post('/api/documents', asyncHandler(documentController.createDocument));
router.get('/api/folders/:folderId/documents', asyncHandler(documentController.listAllDocuments));

export default router;
