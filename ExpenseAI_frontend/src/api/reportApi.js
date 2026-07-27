import api from "./axiosConfig";

export const getReportSummary = async () => {
    const response = await api.get("/reports/summary");
    return response.data;
};

export const getMonthlyReports = async () => {
    const response = await api.get("/reports/monthly");
    return response.data;
};

export const getYearlyReports = async () => {
    const response = await api.get("/reports/yearly");
    return response.data;
};