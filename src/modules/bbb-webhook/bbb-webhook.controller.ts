import { InjectQueue } from '@nestjs/bullmq';
import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { Queue } from 'bullmq';
import { Response } from 'express';
import { JOBS, QUEUES } from 'src/commons/constants/bullmq.constant';

@Controller('bbb-webhook')
export class BbbWebhookController {
  constructor(
    @InjectQueue(QUEUES.BBB_WEBHOOK) private readonly bbbWebhookQueue: Queue,
  ) {}

  @Post()
  async getData(@Body() payload: any, @Res() response: Response) {
    this.bbbWebhookQueue.add(JOBS.BBB_WEBHOOK.HANDLE_DATA, payload);
    return response
      .status(HttpStatus.OK)
      .json({ status: HttpStatus.OK, message: 'success', data: null });
  }
}
