import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { BaseMessage } from '@langchain/core/messages';
import { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { z } from 'zod';
import { AIProvider } from './interface';

export class GeminiProvider implements AIProvider {
  private model: BaseChatModel;
  private providerName: string;

  constructor(apiKey: string, modelName: string = 'gemini-2.0-flash-exp') {
    this.model = new ChatGoogleGenerativeAI({
      apiKey,
      model: modelName,
      temperature: 0.7,
    });
    this.providerName = 'gemini';
  }

  async chat(messages: BaseMessage[]): Promise<string> {
    const response = await this.model.invoke(messages);
    return response.content as string;
  }

  async structuredOutput<T>(
    messages: BaseMessage[],
    schema: z.ZodType<T>
  ): Promise<T> {
    const structuredModel = this.model.withStructuredOutput(schema);
    const response = await structuredModel.invoke(messages);
    return response as T;
  }

  async *stream(messages: BaseMessage[]): AsyncGenerator<string> {
    const stream = await this.model.stream(messages);
    for await (const chunk of stream) {
      yield chunk.content as string;
    }
  }

  getModel(): BaseChatModel {
    return this.model;
  }

  getProviderName(): string {
    return this.providerName;
  }
}
