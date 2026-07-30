import { ChatGroq } from '@langchain/groq';
import { BaseMessage } from '@langchain/core/messages';
import { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { z } from 'zod';
import { AIProvider } from './interface';

export class GroqProvider implements AIProvider {
  private model: BaseChatModel;
  private providerName: string;

  constructor(apiKey: string, modelName: string = 'qwen/qwen-2.5-32b') {
    this.model = new ChatGroq({
      apiKey,
      model: modelName,
      temperature: 0.7,
    });
    this.providerName = 'groq';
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
