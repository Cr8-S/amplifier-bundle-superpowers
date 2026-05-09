import express from 'express';
import multer from 'multer';
import Anthropic from '@anthropic-ai/sdk';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 25 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only images (JPG, PNG, WebP) and PDFs are supported'));
  }
});

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.use(cors());
app.use(express.json());

const ANALYSIS_PROMPT = `You are a senior construction sequencing and coordination expert with 20+ years of experience in commercial and residential construction.

Analyze the uploaded construction detail drawing/section and return a structured JSON response with the following:

{
  "summary": "2-3 sentence overview of what this detail shows and its purpose",
  "detailType": "Type of detail (e.g., Wall Section, Foundation Detail, Connection Detail, etc.)",
  "tradesInvolved": ["list of trades identified"],
  "installationSequence": [
    {
      "step": 1,
      "phase": "Phase name (e.g., Foundation, Rough-in, Finishes)",
      "activity": "Clear description of the work to be done",
      "trade": "Responsible trade",
      "duration": "Estimated duration",
      "dependencies": ["step numbers this depends on, or empty array"],
      "inspectionRequired": true/false,
      "notes": "Important notes, tolerances, or specifications"
    }
  ],
  "scopeGaps": [
    {
      "item": "Short name of the gap",
      "severity": "Critical | High | Medium | Low",
      "description": "Detailed description of the scope gap or ambiguity",
      "tradeConflict": "Trades involved in the conflict (if any)",
      "recommendation": "Recommended action to resolve"
    }
  ],
  "coordinationPlan": [
    {
      "milestone": "Name of coordination milestone",
      "trade1": "First trade",
      "trade2": "Second trade (if applicable)",
      "action": "Required coordination action",
      "timing": "When this must occur (e.g., Pre-construction, Before framing, After rough-in)",
      "holdPoint": true/false,
      "submittalRequired": "Description of any required submittals, or null"
    }
  ],
  "leadTimeItems": [
    {
      "item": "Material or equipment name",
      "estimatedLeadTime": "Lead time (e.g., 6-8 weeks)",
      "trade": "Responsible trade for procurement"
    }
  ],
  "scheduleNotes": [
    "Key scheduling constraint or note as a string"
  ]
}

Be specific and practical. Identify real gaps a field coordinator would miss. Flag anything that could cause a delay, rework, or trade conflict. If the detail is ambiguous, note it as a scope gap.`;

app.post('/api/analyze', upload.single('file'), async (req, res) => {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(500).json({ error: 'ANTHROPIC_API_KEY not configured. Copy .env.example to .env and add your key.' });
    }

    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const base64Data = file.buffer.toString('base64');
    const mediaType = file.mimetype;

    const contentBlocks = [];

    if (mediaType === 'application/pdf') {
      contentBlocks.push({
        type: 'document',
        source: {
          type: 'base64',
          media_type: 'application/pdf',
          data: base64Data,
        },
      });
    } else {
      contentBlocks.push({
        type: 'image',
        source: {
          type: 'base64',
          media_type: mediaType,
          data: base64Data,
        },
      });
    }

    contentBlocks.push({
      type: 'text',
      text: ANALYSIS_PROMPT,
    });

    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      messages: [{ role: 'user', content: contentBlocks }],
    });

    const rawText = response.content[0].text;

    // Extract JSON from the response (handle markdown code blocks)
    let analysisData;
    try {
      const jsonMatch = rawText.match(/```json\n?([\s\S]*?)\n?```/) || rawText.match(/(\{[\s\S]*\})/);
      const jsonStr = jsonMatch ? jsonMatch[1] : rawText;
      analysisData = JSON.parse(jsonStr);
    } catch {
      // If JSON parse fails, return the raw text so the frontend can display it
      analysisData = { rawText };
    }

    res.json({ success: true, analysis: analysisData, filename: file.originalname });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: error.message || 'Analysis failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Construction Analyzer API running on http://localhost:${PORT}`);
});
