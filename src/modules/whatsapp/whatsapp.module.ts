import { Module } from '@nestjs/common';

import { EvolutionApiService } from './evolution-api.service';
import { EvolutionMessageMapper } from './evolution-message.mapper';
import { WebhookController } from './webhook.controller';
import { WhatsappService } from './whatsapp.service';

@Module({
  controllers: [WebhookController],
  providers: [WhatsappService, EvolutionApiService, EvolutionMessageMapper],
  exports: [EvolutionApiService],
})
export class WhatsappModule {}
