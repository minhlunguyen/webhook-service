import { Module } from '@nestjs/common';
import { BbbWebhookController } from './bbb-webhook.controller';
import { CustomConfigModule } from '../config/config.module';
import { BullModule } from '@nestjs/bullmq';
import { InternalServiceModule } from '../internal-services/internal-service.module';
import { QUEUES } from 'src/commons/constants/bullmq.constant';
import { BbbWebhookConsumer } from '../consumers/bbb-webhook.consumer';

@Module({
  imports: [
    CustomConfigModule,

    BullModule.registerQueue({
      name: QUEUES.BBB_WEBHOOK,
    }),

    InternalServiceModule,
  ],
  controllers: [BbbWebhookController],
  providers: [BbbWebhookConsumer],
})
export class BbbWebhookModule {}
