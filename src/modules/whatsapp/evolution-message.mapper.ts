import { Injectable } from '@nestjs/common';

import { IncomingWhatsappMessage } from './interfaces/incoming-whatsapp-message.interface';

@Injectable()
export class EvolutionMessageMapper {
  map(data: Record<string, unknown>): IncomingWhatsappMessage | null {
    const key = this.asRecord(data.key);
    const message = this.asRecord(data.message);

    if (!key || !message) {
      return null;
    }

    const messageId = this.asString(key.id);
    const remoteJid = this.asString(key.remoteJid);
    const fromMe = this.asBoolean(key.fromMe);
    const text = this.extractText(message);

    if (
      messageId === null ||
      remoteJid === null ||
      fromMe === null ||
      text === null
    ) {
      return null;
    }

    return {
      messageId,
      remoteJid,
      phone: remoteJid.split('@')[0],
      text: text.trim(),
      fromMe,
    };
  }

  private extractText(message: Record<string, unknown>): string | null {
    const conversation = this.asString(message.conversation);

    if (conversation) {
      return conversation;
    }

    const extendedTextMessage = this.asRecord(message.extendedTextMessage);

    if (extendedTextMessage) {
      return this.asString(extendedTextMessage.text);
    }

    return null;
  }

  private asRecord(value: unknown): Record<string, unknown> | null {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
      return null;
    }

    return value as Record<string, unknown>;
  }

  private asString(value: unknown): string | null {
    return typeof value === 'string' && value.length > 0 ? value : null;
  }

  private asBoolean(value: unknown): boolean | null {
    return typeof value === 'boolean' ? value : null;
  }
}
