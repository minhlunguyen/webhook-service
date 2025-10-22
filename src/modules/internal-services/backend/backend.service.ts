import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class InternalBackendService {
  private readonly apiUrl = process.env.BACKEND_API_URL;

  constructor() {}

  async billingCallBack(data: { merchantBillId: string; state: string }) {
    return axios
      .post(`${this.apiUrl}/payments/callback`, data, {
        responseType: 'json',
        timeout: 5000
      })
      .then((res) => {
        return true;
      })
      .catch((err) => {
        console.log('billingCallBack Err === ', err?.response?.data || err);
        return false;
      });
  }

  async handleBbbLogActivity(data: {
    type: '1' | '2';
    meetingId: string;
    internalMeetingId: string;
    userId: number;
    userRole: 'Instructor' | 'Student' | 'Guest';
  }) {
    return axios
      .post(`${this.apiUrl}/livestream-room/handle-bbb-log-activity`, data, {
        responseType: 'json',
        timeout: 5000
      })
      .then((res) => {
        return res.data;
      })
      .catch((err) => {
        console.log(
          'InternalBackendService handleBbbLogActivity Err === ',
          err?.response?.data || err,
        );
        return null;
      });
  }

  async handleBbbEndMeeting(data: { meetingId: string, internalMeetingId: string }) {
    return axios
      .post(`${this.apiUrl}/livestream-room/handle-bbb-end-meeting`, data, {
        responseType: 'json',
        timeout: 5000
      })
      .then((res) => {
        return res.data;
      })
      .catch((err) => {
        console.log(
          'InternalBackendService handleBbbEndMeeting Err === ',
          err?.response?.data || err,
        );
        return null;
      });
  }

  async handleBbbSaveRecord(data: { meetingId: string; recordId: string }) {
    return axios
      .post(`${this.apiUrl}/livestream-room/handle-bbb-save-record`, data, {
        responseType: 'json',
        timeout: 5000
      })
      .then((res) => {
        return res.data;
      })
      .catch((err) => {
        console.log(
          'InternalBackendService handleBbbSaveRecord Err === ',
          err?.response?.data || err,
        );
        return null;
      });
  }

  async handleUploadBbbRecordToMinioFinished(data: {
    filePath: string;
    fileName: string;
    recordId: string;
  }) {
    return axios
      .post(
        `${this.apiUrl}/livestream-room/handle-upload-bbb-record-to-minio-finished`,
        data,
        {
          responseType: 'json',
          timeout: 5000
        },
      )
      .then((res) => {
        return res.data;
      })
      .catch((err) => {
        console.log(
          'handleUploadBbbRecordToMinioFinished Err === ',
          err?.response?.data || err,
        );
        return null;
      });
  }
}
