import { db } from "../db/index";

interface CreateDocumentDTO {
  name: string;
  folderId: number | null;
}

export class DocumentService {
  async createDocument(payload: CreateDocumentDTO) {
    const { name, folderId } = payload;
    const [result]: any = await db.execute(
      "INSERT INTO documents (name, folder_id) VALUES (?, ?)",
      [name, folderId]
    );

    return { id: result.insertId, name, folderId };
  }

  async listDocuments(folderId: number) {
    const [rows] = await db.execute(
      "SELECT * FROM documents WHERE folder_id = ?",
      [folderId]
    );

    return rows;
  }
}
