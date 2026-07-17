import { Injectable, Logger } from '@nestjs/common';

import { EvolutionWebhookDto } from './dto/evolution-webhook.dto';

@Injectable()
export class WhatsappService {
  private readonly logger = new Logger(WhatsappService.name);

  processWebhook(payload: EvolutionWebhookDto): void {
    const normalizedEvent = payload.event
      .trim()
      .toLowerCase()
      .replaceAll('_', '.');

    this.logger.log(
      `Evento recebido: ${normalizedEvent} | Instância: ${
        payload.instance ?? 'não informada'
      }`,
    );

    if (normalizedEvent !== 'messages.upsert') {
      this.logger.debug(`Evento ignorado: ${payload.event}`);
      return;
    }

    this.logger.debug(JSON.stringify(payload.data));
  }
}
