# Document Management System API

A simple Express + MySQL API for folders and documents.

## Prerequisites
- Node.js (LTS recommended)
- MySQL 8.x

## 1) Install dependencies
```bash
npm install
```

## 2) Configure environment variables
Copy `.env.example` to `.env` and fill in your DB values:
```bash
cp .env.example .env
```

Example:
```
PORT=8000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=document_management_system
```

## 3) Create the database and tables
1) Create the database in MySQL:
```sql
CREATE DATABASE document_management_system;
```

2) Run the schema scripts in this order:
```bash
# From the project root
mysql -u root -p document_management_system < src/db/setup_folders_table.sql
mysql -u root -p document_management_system < src/db/setup_documents_table.sql
```

These scripts create the `folders` and `documents` tables and insert sample rows.

## 4) Start the server
Development:
```bash
npm run dev
```

The server runs on `http://localhost:8000` by default (or `PORT` from `.env`).

## API Endpoints
- `GET /api/dashboard`
- `POST /api/folders`
- `GET /api/folders?parentId=`
- `POST /api/documents`
- `GET /api/folders/:folderId/documents`

## Notes
- The API expects JSON bodies for POST requests.
- Ensure MySQL is running and your `.env` matches your local credentials.
