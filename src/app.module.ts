import { Module } from '@nestjs/common';
import { WispayWebhookModule } from './modules/wispay-webhook/wispay-webhook.module';
import { BbbWebhookModule } from './modules/bbb-webhook/bbb-webhook.module';
import { MinioWebhookModule } from './modules/minio-webhooks/minio-webhook.module';

@Module({
  imports: [WispayWebhookModule, BbbWebhookModule, MinioWebhookModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
