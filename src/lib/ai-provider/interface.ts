import { BaseMessage } from '@langchain/core/messages';
import { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { z } from 'zod';

export interface AIProvider {
  /**
   * Send a chat message and get a response
   */
  chat(messages: BaseMessage[]): Promise<string>;

  /**
   * Send a chat message and get structured output based on a schema
   */
  structuredOutput<T>(
    messages: BaseMessage[],
    schema: z.ZodType<T>
  ): Promise<T>;

  /**
   * Stream chat responses
   */
  stream(messages: BaseMessage[]): AsyncGenerator<string>;

  /**
   * Get the underlying LangChain chat model (for advanced use cases)
   */
  getModel(): BaseChatModel;

  /**
   * Get the provider name
   */
  getProviderName(): string;
}
