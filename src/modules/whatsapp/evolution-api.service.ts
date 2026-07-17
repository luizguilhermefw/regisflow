import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class EvolutionApiService {
  private readonly logger = new Logger(EvolutionApiService.name);
}
