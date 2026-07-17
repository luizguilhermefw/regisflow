import { Module } from '@nestjs/common';

import { EvolutionApiService } from './evolution-api.service';
import { WebhookController } from './webhook.controller';
import { WhatsappService } from './whatsapp.service';

@Module({
  controllers: [WebhookController],
  providers: [WhatsappService, EvolutionApiService],
  exports: [EvolutionApiService],
})
export class WhatsappModule {}
