import { useMutation } from "@tanstack/react-query";
import { POST } from "./axiosInstance";
import { API_URL } from "../constants/coreUrl";
import type {
  CallStatusSummaryResponse,
  DownloadPlacementReportResponse,
  EducationWiseSummaryResponse,
  GenderWiseSummaryResponse,
  JobsListResponse,
  LocationWiseSummaryResponse,
  PlacementReportResponse,
  SummaryDetailsResponse,
  UpdateCandidateStatusResponse,
  WorkfairResponse,
} from "../../lib/types/dashboard.type";

type PlacementReportParams = {
  filters: string[];
  offset: string;
};
type DownloadPlacementReportParams = {
  filters: string[];
};

type UpdateJobApplicationStatusParams = {
  candidate_id: number;
  job_id: number;
  new_status: string;
};

export const useGetGetSummaryDetails = () =>
  useMutation({
    mutationFn: () => {
      return POST<SummaryDetailsResponse>({
        url: API_URL.GetSummaryDetails,
      });
    },
  });

export const useGetTotalCallStatusSummaryDetails = () =>
  useMutation({
    mutationFn: () => {
      return POST<CallStatusSummaryResponse>({
        url: API_URL.GetTotalCallStatusSummaryDetails,
      });
    },
  });

export const useGetLocationWiseSummaryDetails = () =>
  useMutation({
    mutationFn: () => {
      return POST<LocationWiseSummaryResponse>({
        url: API_URL.GetLocationWiseSummaryDetails,
      });
    },
  });
export const useGetEducationWiseSummaryDetails = () =>
  useMutation({
    mutationFn: () => {
      return POST<EducationWiseSummaryResponse>({
        url: API_URL.GetEducationWiseSummaryDetails,
      });
    },
  });

export const useGetGenderwiseSummaryDetails = () =>
  useMutation({
    mutationFn: () => {
      return POST<GenderWiseSummaryResponse>({
        url: API_URL.GetGenderwiseSummaryDetails,
      });
    },
  });

export const useGetGetPlacementReportDetails = () =>
  useMutation({
    mutationFn: ({ filters, offset }: PlacementReportParams) => {
      return POST<PlacementReportResponse>({
        url: API_URL.GetPlacementReportDetails,
        data: {
          offset: offset,
          statuses: filters,
        },
      });
    },
  });

export const UpdateJobApplicationStatus = () =>
  useMutation({
    mutationFn: ({
      candidate_id,
      job_id,
      new_status,
    }: UpdateJobApplicationStatusParams) => {
      return POST<UpdateCandidateStatusResponse>({
        url: API_URL.UpdateJobApplicationStatus,
        data: {
          candidate_id,
          job_id,
          new_status,
        },
      });
    },
  });

export const useGetGetJobsList = () =>
  useMutation({
    mutationFn: () => {
      return POST<JobsListResponse>({
        url: API_URL.GetJobsList,
      });
    },
  });

export const useGetWorkFairsList = () =>
  useMutation({
    mutationFn: () => {
      return POST<WorkfairResponse>({
        url: API_URL.GetWorkFairsList,
      });
    },
  });

export const useGetDownloadReportDetails = () =>
  useMutation({
    mutationFn: ({ filters }: DownloadPlacementReportParams) => {
      return POST<DownloadPlacementReportResponse>({
        url: API_URL.DownloadPlacementReportDetails,
        data: {
          statuses: filters,
        },
      });
    },
  });
