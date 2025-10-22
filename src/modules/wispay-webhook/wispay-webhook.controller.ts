import { InjectQueue } from '@nestjs/bullmq';
import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { Queue } from 'bullmq';
import { Response } from 'express';
import { JOBS, QUEUES } from 'src/commons/constants/bullmq.constant';

@Controller('wispay-webhook')
export class WispayWebhookController {
  constructor(
    @InjectQueue(QUEUES.WISPAY_WEBHOOK)
    private readonly wispayWebhookQueue: Queue,
  ) {}

  @Post()
  async getData(@Body() payload: any, @Res() response: Response) {
    this.wispayWebhookQueue.add(JOBS.WISPAY_WEBHOOK.HANDLE_DATA, payload);
    return response
      .status(HttpStatus.OK)
      .json({ status: HttpStatus.OK, message: 'success', data: null });
  }
}
