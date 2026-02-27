import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LLM_PROVIDER } from './llm.provider';
import { LlmService } from './llm.service';
import { OpenAiLlmProvider } from './providers/openai-llm.provider';

@Module({
  imports: [ConfigModule],
  providers: [
    LlmService,
    {
      provide: LLM_PROVIDER,
      useClass: OpenAiLlmProvider,
    },
  ],
  exports: [LlmService, LLM_PROVIDER],
})
export class LlmModule {}