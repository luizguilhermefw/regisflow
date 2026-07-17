import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';

import { EvolutionWebhookDto } from './dto/evolution-webhook.dto';
import { WhatsappService } from './whatsapp.service';

@Controller('whatsapp/webhook')
export class WebhookController {
  constructor(private readonly whatsappService: WhatsappService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  handleWebhook(@Body() payload: EvolutionWebhookDto): { received: true } {
    this.whatsappService.processWebhook(payload);

    return {
      received: true,
    };
  }
}
