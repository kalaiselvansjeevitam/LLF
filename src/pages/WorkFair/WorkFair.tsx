import { useEffect, useState } from "react";
import Layout from "../../app/components/Layout/Layout";
import TableComponent, {
  type Column,
} from "../../app/components/shared/TableComponent";
import { Button } from "../../app/components/ui/button";
import WorkFairSheet from "./WorkFairSheet";
import type { WorkfairItem } from "../../app/lib/types/dashboard.type";
import { useGetWorkFairsList } from "../../app/core/api/Dashboard.service";
import { Loader } from "lucide-react";

export const WorkFairPage = () => {
  const { mutateAsync: WorkFairsListData } = useGetWorkFairsList();
  const [WorkFairsListDetails, setWorkFairsListDetails] = useState<
    WorkfairItem[]
  >([]);
  const [WorkFairLoading, setWorkFairLoading] = useState(false);
  useEffect(() => {
    const fetchData = async () => {
      setWorkFairLoading(true);

      try {
        const genderRes = await WorkFairsListData();
        setWorkFairsListDetails(genderRes.data);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setWorkFairLoading(false);
      }
    };

    fetchData();
  }, []);

  const [viewData, setViewData] = useState<WorkfairItem>();
  const handleOpenSheet = (value: WorkfairItem) => {
    setViewData(value);
    setOpen(!open);
  };
  const [open, setOpen] = useState(false);
  const workFairColumn: Column[] = [
    {
      key: "id",
      label: "Job Fair Id",
    },
    {
      key: "partner_name",
      label: "Partner",
    },
    {
      key: "date",
      label: "Start Date",
    },
    {
      key: "end_date",
      label: "End Date",
    },
    {
      key: "name",
      label: "Jobfair Name",
    },
    {
      key: "contact_person",
      label: "Contact Person Name",
    },
    {
      key: "conduct_by",
      label: "Conducted By",
    },
    {
      key: "view",
      label: "View",
      render: (_, value) => (
        <Button
          onClick={() => handleOpenSheet(value)}
          className=" bg-purple hover:bg-purple"
        >
          View
        </Button>
      ),
    },
  ];
  return (
    <Layout headerTitle="Work Fair">
      {WorkFairLoading ? (
        <div className="flex justify-center py-6">
          <Loader className="animate-spin w-7 h-7 text-blue-600" />
        </div>
      ) : (
        <div className=" mt-5">
          <TableComponent
            columns={workFairColumn}
            data={WorkFairsListDetails}
          />
        </div>
      )}

      <WorkFairSheet
        values={viewData}
        open={open}
        openChange={(e) => setOpen(e)}
      />
    </Layout>
  );
};
export default WorkFairPage;
