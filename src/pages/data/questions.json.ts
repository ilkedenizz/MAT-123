import type { APIRoute } from 'astro';
import { allQuestions } from '../../lib/content';
import { forClient } from '../../lib/site';

export const GET: APIRoute = () => new Response(JSON.stringify(allQuestions.map(forClient)), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
