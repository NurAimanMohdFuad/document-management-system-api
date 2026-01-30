import { db } from "../db/index";

interface CreateFolderDTO {
  name: string;
  parentId: number | null;
}

export class FolderService {
  async createFolder(payload: CreateFolderDTO) {
    const { name, parentId } = payload;
    const [result]: any = await db.execute(
      "INSERT INTO folders (name, parent_id) VALUES (?, ?)",
      [name, parentId]
    );

    return { id: result.insertId, name, parentId };
  }

  async listFolders(parentId: number | null) {
    const [rows] = await db.execute(
      "SELECT * FROM folders WHERE parent_id <=> ?",
      [parentId]
    );

    return rows;
  }
}
