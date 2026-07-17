import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { envValidationSchema } from './config/env.validation';
import { GoogleSheetsModule } from './modules/google-sheets/google-sheets.module';
import { MessagesModule } from './modules/messages/messages.module';
import { ParserModule } from './modules/parser/parser.module';
import { WhatsappModule } from './modules/whatsapp/whatsapp.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      validationSchema: envValidationSchema,
    }),

    WhatsappModule,
    ParserModule,
    GoogleSheetsModule,
    MessagesModule,
  ],
})
export class AppModule {}