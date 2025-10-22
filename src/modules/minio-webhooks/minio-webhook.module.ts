import { Module } from '@nestjs/common';
import { MinioWebhookController } from './minio-webhook.controller';
import { MinioWebhookConsumer } from '../consumers/minio-webhook.consumer';
import { CustomConfigModule } from '../config/config.module';
import { BullModule } from '@nestjs/bullmq';
import { QUEUES } from 'src/commons/constants/bullmq.constant';
import { InternalServiceModule } from '../internal-services/internal-service.module';

@Module({
  imports: [
    CustomConfigModule,

    BullModule.registerQueue({
      name: QUEUES.MINIO_WEBHOOK,
    }),

    InternalServiceModule,
  ],
  controllers: [MinioWebhookController],
  providers: [MinioWebhookConsumer],
  exports: [],
})
export class MinioWebhookModule {}
