export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";
export const VITE_BASE_PATH = import.meta.env.VITE_BASE_PATH || "";

export const ROUTE_URL = {
  login: "/LLF/login",
  dashboard: "/LLF/",
  placement_reports: "/LLF/placementReport",
  jobs: "/LLF/jobs",
  work_fair: "/LLF/workFair",
};

export const API_URL = {
  login: "/login",
  GetSummaryDetails: "/GetSummaryDetails",
  GetTotalCallStatusSummaryDetails: "/GetTotalCallStatusSummaryDetails",
  GetLocationWiseSummaryDetails: "/GetLocationWiseSummaryDetails",
  GetEducationWiseSummaryDetails: "/GetEducationWiseSummaryDetails",
  GetGenderwiseSummaryDetails: "/GetGenderwiseSummaryDetails",
  GetPlacementReportDetails: "/GetPlacementReportDetails",
  UpdateJobApplicationStatus: "/UpdateJobApplicationStatus",
  GetJobsList: "/GetJobsList",
  GetWorkFairsList: "/GetWorkFairsList",
  DownloadPlacementReportDetails : "/DownloadPlacementReportDetails",
};
