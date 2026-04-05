import { exportToCSV, exportToJSON } from '../utils/helpers';

export const useExport = (data) => ({
  exportCSV: () => exportToCSV(data),
  exportJSON: () => exportToJSON(data),
});