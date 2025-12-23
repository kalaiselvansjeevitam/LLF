import { useEffect, useState } from "react";
import Layout from "../../app/components/Layout/Layout";
import type { Column } from "../../app/components/shared/TableComponent";
import TableComponent from "../../app/components/shared/TableComponent";
import { useGetGetJobsList } from "../../app/core/api/Dashboard.service";
import type { JobItem } from "../../app/lib/types/dashboard.type";
import { Loader } from "lucide-react";

export const JobsPage = () => {
  const { mutateAsync: GetJobsListDetails } = useGetGetJobsList();
  const [GetJobsList, setGetJobsList] = useState<JobItem[]>([]);
  const [GetJobsListLoading, setGetJobsListLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setGetJobsListLoading(true);

      try {
        const genderRes = await GetJobsListDetails();
        setGetJobsList(genderRes.data);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setGetJobsListLoading(false);
      }
    };

    fetchData();
  }, []);

  // 👉 Define table columns
  const columns: Column[] = [
    { key: "name_of_brand", label: "Brand Name" },
    { key: "functional_role", label: "Functional Role" },
    { key: "salary_in_hand_min", label: "Minimum Salary" },
    { key: "salary_in_hand_max", label: "Maximum Salary" },
    { key: "qualification", label: "Qualification" },
    { key: "created_at", label: "Created At" },
  ];

  return (
    <Layout headerTitle="Jobs">
      {GetJobsListLoading ? (
        <div className="flex justify-center py-6">
          <Loader className="animate-spin w-7 h-7 text-blue-600" />
        </div>
      ) : (
        <div className="p-4">
          <TableComponent
            columns={columns}
            data={GetJobsList}
            itemsPerPage={10}
          />
        </div>
      )}
    </Layout>
  );
};

export default JobsPage;
