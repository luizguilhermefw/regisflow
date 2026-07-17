import { IsObject, IsOptional, IsString } from 'class-validator';

export class EvolutionWebhookDto {
  @IsString()
  event!: string;

  @IsOptional()
  @IsString()
  instance?: string;

  @IsObject()
  data!: Record<string, unknown>;
}
