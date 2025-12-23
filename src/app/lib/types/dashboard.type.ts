export interface SummaryDetailsResponse {
  status: string;
  message: string;
  data: SummaryDetailsData;
}

export interface SummaryDetailsData {
  total_candidates: number;
  candidates_placed: number;
  candidates_wip: number;
}

export interface CallStatusSummaryResponse {
  status: string;
  message: string;
  data: CallStatusItem[];
}

export interface CallStatusItem {
  call_status: string;
  count: number;
}
export interface LocationWiseSummaryResponse {
  status: string;
  message: string;
  data: LocationItem[];
}

export interface LocationItem {
  state_name: string;
  count: number;
}

export interface EducationWiseSummaryResponse {
  status: string;
  message: string;
  data: EducationItem[];
}

export interface EducationItem {
  educational_qualification: string;
  count: number;
}

export interface GenderWiseSummaryResponse {
  status: string;
  message: string;
  data: GenderItem[];
}

export interface GenderItem {
  gender: string;
  count: number;
}

export interface PlacementReportResponse {
  status: string;
  message: string;
  total_records: number;
  data: PlacementReportItem[];
}

export interface PlacementReportItem {
  id: number;
  job_id: number;
  candidate_name: string;
  candidate_id: number;
  phone: string;
  email: string;
  job_application_status: string;
  updated_at: string;
}

export interface UpdateCandidateStatusResponse {
  status: string;
  message: string;
  updated_candidate_id: number;
  updated_job_id: number;
  new_status: string;
}

export interface JobsListResponse {
  status: string;
  message: string;
  data: JobItem[];
}

export interface JobItem {
  active_for_incoming: number;
  is_csc: number;
  brand_id: string;
  id: number;
  job_id: string;
  name_of_brand: string;
  salary_in_hand_min: number;
  salary_in_hand_max: number;
  cities_in_india: string | null;
  interview_level: string | null;
  functional_role: string;
  functional_area: string | null;
  qualification: string;
  created_at: string;
}

export interface WorkfairResponse {
  status: string;
  message: string;
  data: WorkfairItem[];
}

export interface WorkfairItem {
  id: number;
  job_fair_id: string;
  date: string;
  end_date: string;
  name: string;
  category: string;
  contact_person: string;
  contact_number: string;
  conduct_by: string;
  created_at: string;
  partner_name: string | null;
  status: string;
  registrations: string;
  testimonial: string;
  co_ordinators: string;
}

export interface DownloadPlacementReportResponse {
  result: string;
  message: string;
  data_url: string;
}
