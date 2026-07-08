# Notice Board

A simple notice board application for creating, viewing, editing, and deleting campus notices with Prisma and MySQL persistence.

## Features

- Create Notice
- View Notices
- Edit Notice
- Delete Notice
- Responsive UI
- Server-side Validation
- Urgent Badge
- Image Upload from Local Device
- Prisma ORM
- Hosted MySQL Database

## Tech Stack

- Next.js (Pages Router)
- TypeScript
- Tailwind CSS
- Prisma
- MySQL (TiDB Cloud)
- Vercel

## Installation

1. Clone the repository
2. Install dependencies
3. Configure the `.env` file
4. Run Prisma
5. Start the development server

```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

## Environment Variables

```env
DATABASE_URL=
BLOB_READ_WRITE_TOKEN=
```

## Project Structure

```text
.
├── components
│   ├── Layout.tsx
│   ├── NoticeCard.tsx
│   ├── NoticeForm.tsx
│   └── NoticeList.tsx
├── lib
│   ├── notices.ts
│   └── prisma.ts
├── pages
│   ├── api
│   │   └── notices
│   │       ├── [id].ts
│   │       └── index.ts
│   ├── notices
│   │   ├── [id]
│   │   │   └── edit.tsx
│   │   └── new.tsx
│   ├── _app.tsx
│   └── index.tsx
├── prisma
│   └── schema.prisma
├── styles
│   └── globals.css
├── .env.example
├── next.config.js
├── package.json
└── tsconfig.json
```

## API Routes

- `GET /api/notices` - Fetch all notices
- `POST /api/notices` - Create a notice
- `GET /api/notices/:id` - Fetch a single notice
- `PUT /api/notices/:id` - Update a notice
- `DELETE /api/notices/:id` - Delete a notice

## Future Improvements

- Add category filters and search for faster notice browsing.

## AI Usage

AI was used to help scaffold the project structure, draft components and API routes, and assist with iterative UI and code review improvements. The implementation was then reviewed and adjusted in the codebase.

## License

MIT
