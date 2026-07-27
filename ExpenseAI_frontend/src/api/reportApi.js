import api from "./axiosConfig";

const REPORTS_URL = "/api/reports";

export const getReportSummary = async () => {
    const response = await api.get(`${REPORTS_URL}/summary`);
    return response.data;
};

export const getMonthlyReports = async () => {
    const response = await api.get(`${REPORTS_URL}/monthly`);
    return response.data;
};

export const getYearlyReports = async () => {
    const response = await api.get(`${REPORTS_URL}/yearly`);
    return response.data;
};