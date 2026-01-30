import { Request, Response } from 'express';
import { DocumentService } from '../services/document.service';

const documentService = new DocumentService();

export class DocumentController {
  async createDocument(req: Request, res: Response) {
    const { name, folderId } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: 'name is required',
      });
    }

    const parsedFolderId =
      folderId === undefined || folderId === null || folderId === ""
        ? null
        : Number(folderId);

    if (parsedFolderId !== null && Number.isNaN(parsedFolderId)) {
      return res.status(400).json({
        success: false,
        message: "folderId must be a number",
      });
    }

    const document = await documentService.createDocument({
      name,
      folderId: parsedFolderId,
    });

    return res.status(201).json({
      success: true,
      data: document,
    });
  }

  async listAllDocuments(req: Request, res: Response) {
    const folderId = Number(req.params.folderId);

    if (Number.isNaN(folderId)) {
      return res.status(400).json({
        success: false,
        message: "folderId must be a number",
      });
    }

    const documents = await documentService.listDocuments(folderId);

    return res.status(200).json({
      success: true,
      data: documents,
    });
  }

}
