import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import { UMRAH_PACKAGES } from './src/data/umrahPackages.ts';
import { generateReferenceCode, validateInquiry } from './src/utils/inquiryLogic.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

interface StoredInquiry {
  referenceCode: string;
  createdAt: string;
  fullName: string;
  email: string;
  phone: string;
  packageId: string;
  packageTitle: string;
  occupancy: string;
  travelersCount: number;
  departureMonth: string;
  passportReady: boolean;
  notes: string;
  estimatedTotalPkr: number;
}

async function persistInquiry(record: StoredInquiry): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  let existing: StoredInquiry[] = [];
  try {
    const raw = await fs.readFile(INQUIRIES_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }
  existing.push(record);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/packages', (_req: Request, res: Response) => {
    res.json({ packages: UMRAH_PACKAGES });
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    try {
      const validation = validateInquiry(req.body ?? {});
      if (!validation.valid || !validation.sanitized) {
        res.status(400).json({
          message: 'Please review the highlighted fields and try again.',
          errors: validation.errors,
        });
        return;
      }

      const referenceCode = generateReferenceCode();
      const record: StoredInquiry = {
        referenceCode,
        createdAt: new Date().toISOString(),
        ...validation.sanitized,
      };

      await persistInquiry(record);

      res.status(201).json({
        referenceCode,
        status: 'received',
        inquiry: record,
      });
    } catch (error) {
      console.error('Failed to process inquiry:', error);
      res.status(500).json({
        message: 'Unable to save consultation request. Please try again shortly.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`ABR E KARAM server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
