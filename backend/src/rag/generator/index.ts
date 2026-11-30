import { ChatOpenAI } from '@langchain/openai';
import { ChatAnthropic } from '@langchain/anthropic';
import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { logger } from '../../utils/logger.js';
import { RetrievedChunk } from '../retriever/index.js';

const envCandidates = [
  path.resolve(process.cwd(), '.env'),
  path.resolve(process.cwd(), 'backend/.env'),
  path.resolve(process.cwd(), '../backend/.env'),
  path.resolve(process.cwd(), '../../backend/.env')
];

const envFile = envCandidates.find((candidate) => fs.existsSync(candidate));
if (envFile) {
  dotenv.config({ path: envFile });
} else {
  dotenv.config();
}

function getChatModel() {
  if (process.env.CLAUDE_API_KEY) {
    return new ChatAnthropic({
      anthropicApiKey: process.env.CLAUDE_API_KEY,
      model: process.env.CLAUDE_MODEL || 'claude-sonnet-5-5',
      temperature: 0
    });
  }

  if (process.env.OPENAI_API_KEY) {
    return new ChatOpenAI({
      openAIApiKey: process.env.OPENAI_API_KEY,
      modelName: process.env.OPENAI_MODEL || 'gpt-4o',
      temperature: 0
    });
  }

  throw new Error('No AI API key configured. Set OPENAI_API_KEY or CLAUDE_API_KEY in backend/.env.');
}

interface GeneratedAnswer {
  answer: string;
  confidence: number | null;
  sources: Array<{ title: string; url: string; excerpt: string }>;
  relatedPolicies: string[];
}

export async function generateAnswer(
  query: string,
  retrievedChunks: RetrievedChunk[]
): Promise<GeneratedAnswer> {
  try {
    const llm = getChatModel();

    const sourcesContext = retrievedChunks
      .map((chunk, index) => `[Source ${index + 1}]\n${chunk.content}`)
      .join('\n\n');

    const prompt = `You are a helpful assistant that answers questions about UK public policy information.

User Question: ${query}

Retrieved Policy Documents:
${sourcesContext}

Please answer the question based only on the policy documents provided.
- Provide a clear, accurate answer in plain English (avoid jargon)
- Include specific figures, dates, or requirements mentioned in the documents
- At the end, list which source numbers you used
- Rate your confidence from 0-100 based on how directly the documents answer the question
- Return null for confidence when the documents do not provide enough evidence
- Suggest 1-3 related policies that might be helpful

Format your response as JSON with this structure:
{
  "answer": "Your detailed answer here",
  "confidence": null,
  "sources": [{"sourceNumber": 1, "excerpt": "Relevant exact quote"}],
  "relatedPolicies": ["Policy 1", "Policy 2"]
}`;

    const message = await llm.invoke(prompt);

    const content = message.content as string;
    const jsonMatch = content.match(/\{[\s\S]*\}/);

    if (!jsonMatch) {
      throw new Error('Failed to parse LLM response');
    }

    const parsedResponse = JSON.parse(jsonMatch[0]);

    const sourceEntries = Array.isArray(parsedResponse.sources)
      ? parsedResponse.sources
      : [];

    const enrichedSources = sourceEntries
      .map((source: { sourceNumber?: number; excerpt?: string }) => {
        const sourceNumber = source.sourceNumber;
        if (
          typeof sourceNumber !== 'number' ||
          !Number.isInteger(sourceNumber) ||
          sourceNumber < 1 ||
          sourceNumber > retrievedChunks.length
        ) {
          return null;
        }

        const chunk = retrievedChunks[sourceNumber - 1];
        return {
          title: chunk.title,
          url: chunk.url,
          excerpt: typeof source.excerpt === 'string'
            ? source.excerpt
            : chunk.content.substring(0, 150)
        };
      })
      .filter((source: { title: string; url: string; excerpt: string } | null): source is { title: string; url: string; excerpt: string } => source !== null);

    return {
      answer: parsedResponse.answer,
      confidence: typeof parsedResponse.confidence === 'number'
        ? Math.min(100, Math.max(0, parsedResponse.confidence))
        : null,
      sources: enrichedSources,
      relatedPolicies: Array.isArray(parsedResponse.relatedPolicies)
        ? parsedResponse.relatedPolicies
        : []
    };
  } catch (error) {
    logger.error('Error generating answer:', error);
    throw error;
  }
}

export async function generateSummary(text: string, maxLength: number = 150): Promise<string> {
  try {
    const llm = getChatModel();

    const prompt = `Summarize this text in plain English in approximately ${maxLength} characters:\n\n${text}`;
    
    const message = await llm.invoke(prompt);
    return message.content as string;
  } catch (error) {
    logger.error('Error generating summary:', error);
    return text.substring(0, maxLength);
  }
}
