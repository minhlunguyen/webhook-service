import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { JOBS, QUEUES } from 'src/commons/constants/bullmq.constant';
import { InternalBackendService } from '../internal-services/backend/backend.service';
import { Job } from 'bullmq';

@Injectable()
@Processor(QUEUES.MINIO_WEBHOOK)
export class MinioWebhookConsumer extends WorkerHost {
  constructor(private readonly internalBackendService: InternalBackendService) {
    super();
  }

  async process(job: Job<any>): Promise<any> {
    try {
      console.log('queue minio webhook data === ', job.data);

      switch (job.name) {
        case JOBS.MINIO_WEBHOOK.HANDLE_DATA: {
          switch (job.data.eventType) {
            case 'upload-bbb-record-finished': {
              this.internalBackendService.handleUploadBbbRecordToMinioFinished({
                filePath: job.data.filePath,
                fileName: job.data.fileName,
                recordId: job.data.recordID,
              });
              break;
            }
          }

          break;
        }
      }
    } catch (e) {
      console.log('WispayWebhookConsumer Err === ', e);
    }

    return;
  }
}
