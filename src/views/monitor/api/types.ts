import type { Dayjs } from 'dayjs';

export interface ApiMonitorSearchParams {
  apiPath: string;
  status?: string;
  timeRange?: [Dayjs, Dayjs] | null;
}

export const initialApiMonitorSearchParams: ApiMonitorSearchParams = {
  apiPath: '',
  status: undefined,
  timeRange: null,
};
