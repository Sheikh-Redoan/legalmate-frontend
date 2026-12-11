import express from 'express';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const dist = fileURLToPath(new URL('./dist/', import.meta.url));
const app = express();

app.use(express.static(dist));
app.get(/^\/(?!api(?:\/|$)|assets(?:\/|$)|images(?:\/|$))[^.]*$/, (req, res, next) => {
  if (!req.accepts('html')) return next();
  res.sendFile('index.html', { root: dist });
});

app.listen(Number(process.env.PORT || 3000), '0.0.0.0');
