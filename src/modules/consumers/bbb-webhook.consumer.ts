import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { JOBS, QUEUES } from 'src/commons/constants/bullmq.constant';
import { InternalBackendService } from '../internal-services/backend/backend.service';

@Processor(QUEUES.BBB_WEBHOOK)
export class BbbWebhookConsumer extends WorkerHost {
  constructor(private readonly internalBackendService: InternalBackendService) {
    super();
  }

  async process(job: Job<any>): Promise<any> {
    try {
      console.log('queue bbb webhook data === ', job.data.event);

      switch (job.name) {
        case JOBS.BBB_WEBHOOK.HANDLE_DATA: {
          //B1: Goi ve callback update attendence
          for (const eventData of JSON.parse(job.data.event)) {
            switch (eventData.data.id) {
              case 'user-joined':
              case 'user-left': {
                await this.internalBackendService.handleBbbLogActivity({
                  type: eventData.data.id == 'user-joined' ? '1' : '2',
                  meetingId:
                    eventData.data.attributes.meeting['external-meeting-id'],
                  internalMeetingId:
                    eventData.data.attributes.meeting['internal-meeting-id'],
                  userId: Number(
                    eventData.data.attributes.user['external-user-id'],
                  ),
                  userRole: eventData.data.attributes.user['role'] == 'MODERATOR' ? "Instructor" : eventData.data.attributes.user['role'] == 'VIEWER' ? "Student" : 'Guest'
                });
                break;
              }
              case 'meeting-ended': {
                await this.internalBackendService.handleBbbEndMeeting({
                  meetingId:
                    eventData.data.attributes.meeting['external-meeting-id'],
                  internalMeetingId:
                    eventData.data.attributes.meeting['internal-meeting-id'],
                });
                break;
              }
              case 'rap-post-publish-ended': {
                await this.internalBackendService.handleBbbSaveRecord({
                  meetingId:
                    eventData.data.attributes.meeting['external-meeting-id'],
                  recordId: eventData.data.attributes['record-id'],
                });
                break;
              }
            }
          }

          break;
        }
      }
    } catch (e) {
      console.log('BbbWebhookConsumer Err === ', e);
    }

    return;
  }
}
