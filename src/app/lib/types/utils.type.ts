export type Column = {
  key: string;
  label: string;
  align?: "left" | "center" | "right";
  render?: (value: any, row: any) => React.ReactNode;
};
export type DoughnutChartProps = {
  values: number[];
  labels: string[];
  colors?: string[];
  tooltipLabel?: string;
};

export type DataTableProps = {
  columns: Column[];
  data: any[];
};

export type workFairDataProps = {
  jobFairId: number;
  partner: string;
  startDate: string;
  endDate: string;
  jobFairName: string;
  contactPersonName: string;
  phoneNumber: string;
  conductedBy: string;
  status: string;
  registrations: number;
  applications: number;
  coordinators: number;
  testimonies: string[];
};

export type coordinatorData = {
  id?: string;
  name?: string;
  phoneNumber?: string;
  email?: string;
  dob?: string;
  city?: string;
  status?: string;
  pincode?: string;
  totalWorkFair?: number;
  outstandingAmount?: number;
  totalPaidAmount?: number;
  completedWorkFair?: number;
  cancelledWorkFair?: number;
};
export type registrationDataProps = {
  id?: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  qualification?: string;
  WFCName?: string;
  WFCUserType?: string;
  jobFairId?: string;
  jobId?: string;
  brandName?: string;
  role?: string;
  totalJobsOffered?: number;
  totalInterviewed?: number;
  totalApplied?: number;
  email?: string;
};

export type registeredCandidates = {
  result: string;
  message: string;
  count: number;
  data: [
    {
      is_completed: number;
      phone_number: string;
      name_url: string;
      name: string;
      dob: number;
      qualification_name: string;
      graduation_year: number;
      address: string;
      currently_working: number;
      languages_known_url: string;
      language: string;
      pincode: number;
      salary: number;
      field_of_interest: string;
      created_at: string;
    },
  ];
};

export type calledBackcandidates = {
  result: string;
  message: string;
  count: number;
  data: [
    {
      phone_number: string;
      job_id: string;
      brand_name: string;
      role: string;
      salary: string;
      created_at: string;
      status: string;
    },
  ];
};
