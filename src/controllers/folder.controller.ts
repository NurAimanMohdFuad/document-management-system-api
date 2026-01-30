import { FolderService } from '../services/folder.service';
import { Request, Response } from 'express';

const folderService = new FolderService();

export class FolderController {
  async createFolder(req: Request, res: Response) {
    const { name, parentId } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'name is required',
      });
    }

    const parsedParentId =
      parentId === undefined || parentId === null || parentId === ""
        ? null
        : Number(parentId);

    if (parsedParentId !== null && Number.isNaN(parsedParentId)) {
      return res.status(400).json({
        success: false,
        message: "parentId must be a number",
      });
    }

    const folder = await folderService.createFolder({
      name,
      parentId: parsedParentId,
    });

    return res.status(201).json({
      success: true,
      data: folder,
    });
  }

  async listFolders(req: Request, res: Response) {
    const parentIdRaw = req.query.parentId;
    const parsedParentId =
      parentIdRaw === undefined || parentIdRaw === null || parentIdRaw === ""
        ? null
        : Number(parentIdRaw);

    if (parsedParentId !== null && Number.isNaN(parsedParentId)) {
      return res.status(400).json({
        success: false,
        message: "parentId must be a number",
      });
    }

    const folders = await folderService.listFolders(parsedParentId);

    return res.status(200).json({
      success: true,
      data: folders,
    });
  }
}
