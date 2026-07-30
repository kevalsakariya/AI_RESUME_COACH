import { BaseMessage } from '@langchain/core/messages';
import { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { z } from 'zod';
import type { AIProvider } from './interface';
import { GroqProvider } from './groq-provider';
import { GeminiProvider } from './gemini-provider';

export class FallbackProvider implements AIProvider {
  private primaryProvider: AIProvider;
  private fallbackProvider: AIProvider;

  constructor(primaryProvider: AIProvider, fallbackProvider: AIProvider) {
    this.primaryProvider = primaryProvider;
    this.fallbackProvider = fallbackProvider;
  }

  async chat(messages: BaseMessage[]): Promise<string> {
    try {
      const result = await this.primaryProvider.chat(messages);
      if (!result || result.trim() === '') {
        throw new Error('Empty response from primary provider');
      }
      console.log(`[AI Provider] Using ${this.primaryProvider.getProviderName()}`);
      return result;
    } catch (error) {
      console.warn(`[AI Provider] Primary provider failed: ${error}. Falling back to ${this.fallbackProvider.getProviderName()}`);
      const result = await this.fallbackProvider.chat(messages);
      console.log(`[AI Provider] Using ${this.fallbackProvider.getProviderName()} (fallback)`);
      return result;
    }
  }

  async structuredOutput<T>(
    messages: BaseMessage[],
    schema: z.ZodType<T>
  ): Promise<T> {
    try {
      const result = await this.primaryProvider.structuredOutput(messages, schema);
      console.log(`[AI Provider] Using ${this.primaryProvider.getProviderName()}`);
      return result;
    } catch (error) {
      console.warn(`[AI Provider] Primary provider failed: ${error}. Falling back to ${this.fallbackProvider.getProviderName()}`);
      const result = await this.fallbackProvider.structuredOutput(messages, schema);
      console.log(`[AI Provider] Using ${this.fallbackProvider.getProviderName()} (fallback)`);
      return result;
    }
  }

  async *stream(messages: BaseMessage[]): AsyncGenerator<string> {
    try {
      console.log(`[AI Provider] Using ${this.primaryProvider.getProviderName()}`);
      for await (const chunk of this.primaryProvider.stream(messages)) {
        if (!chunk || chunk.trim() === '') {
          throw new Error('Empty response from primary provider');
        }
        yield chunk;
      }
    } catch (error) {
      console.warn(`[AI Provider] Primary provider failed: ${error}. Falling back to ${this.fallbackProvider.getProviderName()}`);
      console.log(`[AI Provider] Using ${this.fallbackProvider.getProviderName()} (fallback)`);
      for await (const chunk of this.fallbackProvider.stream(messages)) {
        yield chunk;
      }
    }
  }

  getModel(): BaseChatModel {
    return this.primaryProvider.getModel();
  }

  getProviderName(): string {
    return 'fallback';
  }
}

export function createAIProvider(): AIProvider {
  const primaryProviderName = process.env.AI_PRIMARY_PROVIDER || 'groq';
  const fallbackProviderName = process.env.AI_FALLBACK_PROVIDER || 'gemini';

  let primaryProvider: AIProvider;
  let fallbackProvider: AIProvider;

  // Create primary provider
  if (primaryProviderName === 'groq') {
    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      throw new Error('GROQ_API_KEY environment variable is required');
    }
    const groqModel = process.env.GROQ_MODEL || 'qwen/qwen-2.5-32b';
    primaryProvider = new GroqProvider(groqApiKey, groqModel);
  } else if (primaryProviderName === 'gemini') {
    const geminiApiKey = process.env.GEMINI_API_KEY;
    if (!geminiApiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    const geminiModel = process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp';
    primaryProvider = new GeminiProvider(geminiApiKey, geminiModel);
  } else {
    throw new Error(`Unsupported primary provider: ${primaryProviderName}`);
  }

  // Create fallback provider
  if (fallbackProviderName === 'groq') {
    const groqApiKey = process.env.GROQ_API_KEY;
    if (!groqApiKey) {
      throw new Error('GROQ_API_KEY environment variable is required');
    }
    const groqModel = process.env.GROQ_MODEL || 'qwen/qwen-2.5-32b';
    fallbackProvider = new GroqProvider(groqApiKey, groqModel);
  } else if (fallbackProviderName === 'gemini') {
    const geminiApiKey = process.env.GEMINI_API_KEY;
    if (!geminiApiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    const geminiModel = process.env.GEMINI_MODEL || 'gemini-2.0-flash-exp';
    fallbackProvider = new GeminiProvider(geminiApiKey, geminiModel);
  } else {
    throw new Error(`Unsupported fallback provider: ${fallbackProviderName}`);
  }

  // Return fallback provider that wraps both
  return new FallbackProvider(primaryProvider, fallbackProvider);
}
