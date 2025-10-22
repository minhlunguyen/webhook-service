import { Module } from '@nestjs/common';
import { InternalBackendService } from './backend/backend.service';

@Module({
  imports: [],
  controllers: [],
  providers: [InternalBackendService],
  exports: [InternalBackendService],
})
export class InternalServiceModule {}
