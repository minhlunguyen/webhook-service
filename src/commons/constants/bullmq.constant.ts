export const QUEUES = {
  BBB_WEBHOOK: 'bbb_webhook',
  WISPAY_WEBHOOK: 'wispay_webhook',
  MINIO_WEBHOOK: 'minio_webhook',
};

export const JOBS = {
  BBB_WEBHOOK: {
    HANDLE_DATA: 'bbb_webhook.handle_data',
  },
  WISPAY_WEBHOOK: {
    HANDLE_DATA: 'wispay_webhook.handle_data',
  },
  MINIO_WEBHOOK: {
    HANDLE_DATA: 'minio_webhook.handle_data',
  },
};
