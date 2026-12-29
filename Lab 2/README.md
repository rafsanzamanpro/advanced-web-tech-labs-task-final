# Lab 02: API with Axios

## Backend (your NestJS project from Mid Lab Task 04)
Start PostgreSQL, then change main.ts:

    app.enableCors({
      origin: 'http://localhost:3000',
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    });
    await app.listen(4000);

## Frontend
`npm install` then `npm run dev`, open http://localhost:3000
If your API uses another address, change API_URL in src/lib/api.ts.
