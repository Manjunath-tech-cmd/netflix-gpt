import OpenAI from 'openai';
import { OPEN_AI_KEY } from '../constants';

export const client = new OpenAI({
  apiKey: ""
});