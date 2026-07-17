import { Injectable, Logger } from '@nestjs/common';

import { EvolutionWebhookDto } from './dto/evolution-webhook.dto';
import { EvolutionMessageMapper } from './evolution-message.mapper';

@Injectable()
export class WhatsappService {
  private readonly logger = new Logger(WhatsappService.name);

  constructor(
    private readonly evolutionMessageMapper: EvolutionMessageMapper,
  ) {}

  processWebhook(payload: EvolutionWebhookDto): void {
    const normalizedEvent = payload.event
      .trim()
      .toLowerCase()
      .replaceAll('_', '.');

    if (normalizedEvent !== 'messages.upsert') {
      this.logger.debug(`Evento ignorado: ${payload.event}`);
      return;
    }

    const incomingMessage = this.evolutionMessageMapper.map(payload.data);

    if (!incomingMessage) {
      this.logger.warn('Payload recebido sem mensagem de texto suportada.');
      return;
    }

    if (incomingMessage.fromMe) {
      this.logger.debug(
        `Mensagem própria ignorada: ${incomingMessage.messageId}`,
      );
      return;
    }

    this.logger.log(
      `Mensagem recebida de ${incomingMessage.phone}: ${incomingMessage.text}`,
    );
  }
}
