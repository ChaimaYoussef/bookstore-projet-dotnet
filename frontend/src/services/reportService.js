import { apiFetch } from './api';

const ReportService = {
    getTopSellingBooks: (startDate, endDate) =>
        apiFetch(`/Reports/TopFiveSellingBooks?startDate=${startDate}&endDate=${endDate}`),
};

export default ReportService;
