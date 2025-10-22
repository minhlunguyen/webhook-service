import { Module } from '@nestjs/common';
import { CustomConfigModule } from '../config/config.module';
import { WispayWebhookController } from './wispay-webhook.controller';
import { WispayWebhookConsumer } from '../consumers/wispay-webhook.consumer';
import { BullModule } from '@nestjs/bullmq';
import { QUEUES } from 'src/commons/constants/bullmq.constant';
import { InternalServiceModule } from '../internal-services/internal-service.module';

@Module({
  imports: [
    CustomConfigModule,

    BullModule.registerQueue({
      name: QUEUES.WISPAY_WEBHOOK,
    }),

    InternalServiceModule,
  ],
  controllers: [WispayWebhookController],
  providers: [WispayWebhookConsumer],
})
export class WispayWebhookModule {}
