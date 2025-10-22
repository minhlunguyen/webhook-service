import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { JOBS, QUEUES } from 'src/commons/constants/bullmq.constant';
import { InternalBackendService } from '../internal-services/backend/backend.service';

@Processor(QUEUES.WISPAY_WEBHOOK)
export class WispayWebhookConsumer extends WorkerHost {
  constructor(private readonly internalBackendService: InternalBackendService) {
    super();
  }

  async process(job: Job<any>): Promise<any> {
    try {
      console.log(
        'queue wispay webhook data === ',
        JSON.stringify(job.data, null, 2),
      );

      switch (job.name) {
        case JOBS.WISPAY_WEBHOOK.HANDLE_DATA: {
          //B1: Goi ve callback update enroll cho hoc vien va thong bao toi client qua sse de dong modal
          this.internalBackendService.billingCallBack({
            merchantBillId: job.data.billId,
            state: job.data.state,
          });

          //TODO: B2: Goi API update wisbilling status

          break;
        }
      }
    } catch (e) {
      console.log('WispayWebhookConsumer Err === ', e);
    }

    return;
  }
}
