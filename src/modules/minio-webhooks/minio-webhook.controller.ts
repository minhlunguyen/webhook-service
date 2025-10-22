import { InjectQueue } from '@nestjs/bullmq';
import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { Queue } from 'bullmq';
import { Response } from 'express';
import { JOBS, QUEUES } from 'src/commons/constants/bullmq.constant';

@Controller('minio-webhook')
export class MinioWebhookController {
  constructor(
    @InjectQueue(QUEUES.MINIO_WEBHOOK)
    private readonly minioWebhookQueue: Queue,
  ) {}

  @Post()
  async getData(@Body() payload: any, @Res() response: Response) {
    this.minioWebhookQueue.add(JOBS.MINIO_WEBHOOK.HANDLE_DATA, payload, {
      removeOnComplete: true,
      removeOnFail: true,
    });
    return response
      .status(HttpStatus.OK)
      .json({ status: HttpStatus.OK, message: 'success', data: null });
  }
}
