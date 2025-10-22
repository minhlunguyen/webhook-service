import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import { BullmqConfig } from './bullmq/bullmq.config';

@Module({
  imports: [
    /* CONFIG */
    ConfigModule.forRoot(),

    /* QUEUES */
    BullModule.forRootAsync({
      useClass: BullmqConfig,
    }),
  ],
  exports: [ConfigModule, BullModule],
})
export class CustomConfigModule {}
