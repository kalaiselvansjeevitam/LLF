import { useEffect, useState } from "react";
import Layout from "../../app/components/Layout/Layout";
import BarChartComponent from "../../app/components/shared/BarChart";
// import ContentCard from "../../app/components/shared/ContentCard";
import PieChartComponent from "../../app/components/shared/PieChart";
import {
  useGetEducationWiseSummaryDetails,
  useGetGenderwiseSummaryDetails,
  useGetGetSummaryDetails,
  useGetLocationWiseSummaryDetails,
  useGetTotalCallStatusSummaryDetails,
} from "../../app/core/api/Dashboard.service";
import SchoolCardStatus from "./shared/SchoolCardStatus";
import type {
  CallStatusItem,
  EducationItem,
  GenderItem,
  LocationItem,
  SummaryDetailsData,
} from "../../app/lib/types/dashboard.type";
import { Loader } from "lucide-react";

export const Dashboard = () => {
  const { mutateAsync: getSummaryDetails } = useGetGetSummaryDetails();
  const [summary, setSummary] = useState<SummaryDetailsData | null>(null);

  const { mutateAsync: TotalCallStatusSummaryDetails } =
    useGetTotalCallStatusSummaryDetails();
  const [TotalCallStatusSummary, setTotalCallStatusSummary] = useState<
    CallStatusItem[]
  >([]);
  const [TotalCallStatusLoading, setTotalCallStatusLoading] = useState(false);

  const { mutateAsync: LocationWiseSummaryDetails } =
    useGetLocationWiseSummaryDetails();
  const [LocationWiseSummary, setLocationWiseSummary] = useState<
    LocationItem[]
  >([]);
  const [LocationWiseLoading, setLocationWiseLoading] = useState(false);

  const { mutateAsync: EducationWiseSummaryDetails } =
    useGetEducationWiseSummaryDetails();
  const [EducationWiseSummary, setEducationWiseSummaryDetails] = useState<
    EducationItem[]
  >([]);
  const [EducationWiseLoading, setEducationWiseLoading] = useState(false);

  const { mutateAsync: GenderwiseSummaryDetails } =
    useGetGenderwiseSummaryDetails();
  const [GenderwiseSummary, setGenderwiseSummary] = useState<GenderItem[]>([]);
  const [GenderwiseLoading, setGenderwiseLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      // Start all loaders
      setEducationWiseLoading(true);
      setTotalCallStatusLoading(true);
      setLocationWiseLoading(true);
      setGenderwiseLoading(true);

      try {
        // 1. Summary
        const res = await getSummaryDetails();
        setSummary(res.data);

        // 2. Call Status Summary
        const callRes = await TotalCallStatusSummaryDetails();
        setTotalCallStatusSummary(callRes.data);

        // 3. Location Wise Summary
        const locationRes = await LocationWiseSummaryDetails();
        setLocationWiseSummary(locationRes.data);

        // 4. Education Wise Summary
        const eduRes = await EducationWiseSummaryDetails();
        setEducationWiseSummaryDetails(eduRes.data);

        // 5. Gender Wise Summary
        const genderRes = await GenderwiseSummaryDetails();
        setGenderwiseSummary(genderRes.data);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setEducationWiseLoading(false);
        setTotalCallStatusLoading(false);
        setLocationWiseLoading(false);
        setGenderwiseLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <Layout headerTitle="Dashboard">
      <div className="p-6">
        {/* Top Row Cards */}
        <div className="w-full flex flex-wrap gap-3 justify-center lg:justify-between  pl-px pr-2">
          <SchoolCardStatus
            title="Total Candidates"
            subtitle={summary?.total_candidates.toString() ?? "0"}
          />

          <SchoolCardStatus
            title="Total Candidates Placed"
            subtitle={summary?.candidates_placed.toString() ?? "0"}
          />

          <SchoolCardStatus
            title="Candidates Work In Progress"
            subtitle={summary?.candidates_wip.toString() ?? "0"}
          />
        </div>
        <div className="bg-white shadow rounded-xl p-3 mt-6">
          <h2 className="text-sm font-semibold mb-2 text-blue-600">
            Call Status Overview
          </h2>

          <div className="h-[355px] w-full min-w-0">
            {TotalCallStatusLoading ? (
              <div className="flex justify-center items-center h-full">
                <Loader className="animate-spin w-10 h-10 text-purple-600" />
              </div>
            ) : (
              <BarChartComponent
                data={TotalCallStatusSummary}
                dataKey="count"
                categoryKey="call_status"
                layout="vertical"
                height={350}
                fillColor="#3B82F6"
                yAxisProps={{ width: 150 }}
              />
            )}
          </div>
        </div>

        {/* ----- THIRD ROW: GRAPHS ----- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {/* Location Wise Horizontal Bar */}
          <div className="bg-white shadow rounded-xl p-3">
            <h2 className="text-sm font-semibold mb-2 text-blue-600">
              Graphs For LocationWise
            </h2>

            <div className="h-[250px] w-full min-w-0">
              {LocationWiseLoading ? (
                <div className="flex justify-center items-center h-full">
                  <Loader className="animate-spin w-6 h-6 text-purple-600" />
                </div>
              ) : (
                <BarChartComponent
                  data={LocationWiseSummary}
                  dataKey="count"
                  categoryKey="state_name"
                  layout="vertical"
                  height={250}
                  yAxisProps={{ width: 80 }}
                  fillColor="#3B82F6"
                />
              )}
            </div>
          </div>

          {/* Education Wise Vertical Bar */}
          <div className="bg-white shadow rounded-xl p-3">
            <h2 className="text-sm font-semibold mb-2 text-blue-600">
              Graphs For EducationWise
            </h2>

            <div className="h-[250px] w-full min-w-0">
              {EducationWiseLoading ? (
                <div className="flex justify-center items-center h-full">
                  <Loader className="animate-spin w-7 h-7 text-purple-600" />
                </div>
              ) : (
                <BarChartComponent
                  data={EducationWiseSummary}
                  dataKey="count"
                  categoryKey="educational_qualification"
                  layout="vertical"
                  height={250}
                  fillColor="#10B981"
                  yAxisProps={{ width: 70 }}
                />
              )}
            </div>
          </div>

          {/* Gender Donut Chart */}
          <div className="bg-white shadow rounded-xl p-3">
            <h2 className="text-sm font-semibold mb-2 text-blue-600">Gender</h2>

            <div className="h-[250px] w-full min-w-0">
              {GenderwiseLoading ? (
                <div className="flex justify-center items-center h-full">
                  <Loader className="animate-spin w-7 h-7 text-purple-600" />
                </div>
              ) : (
                <div className="h-60">
                  <PieChartComponent
                    data={GenderwiseSummary}
                    dataKey="count"
                    nameKey="gender"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
