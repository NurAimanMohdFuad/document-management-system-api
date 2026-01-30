import { db } from "../db/index";

export class DashboardService {
  async listAllFoldersDocuments() {
    const [folders] = await db.execute(
      "SELECT * FROM folders WHERE parent_id IS NULL ORDER BY created_at DESC"
    );
    const [documents] = await db.execute(
      "SELECT * FROM documents WHERE folder_id IS NULL ORDER BY created_at DESC"
    );

    return { folders, documents };
  }

  async listAllCombined() {
    const [rows] = await db.execute(
      `
      SELECT id, name, created_at, 'folder' AS item_type, parent_id, NULL AS folder_id
      FROM folders
      WHERE parent_id IS NULL
      UNION ALL
      SELECT id, name, created_at, 'document' AS item_type, NULL AS parent_id, folder_id
      FROM documents
      WHERE folder_id IS NULL
      ORDER BY created_at DESC
      `
    );

    return rows;
  }

  async searchFoldersDocuments(query: string) {
    const term = `%${query}%`;
    const [folders] = await db.execute(
      "SELECT * FROM folders WHERE name LIKE ?",
      [term]
    );
    const [documents] = await db.execute(
      "SELECT * FROM documents WHERE name LIKE ?",
      [term]
    );

    return { folders, documents };
  }
}
