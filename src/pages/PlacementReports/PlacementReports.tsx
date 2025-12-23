import { useState } from "react";
import Layout from "../../app/components/Layout/Layout";
import TableComponent, {
  type Column,
} from "../../app/components/shared/TableComponent";
import type {  PlacementReportItem } from "../../app/lib/types/dashboard.type";
import {
  UpdateJobApplicationStatus,
  useGetDownloadReportDetails,
  useGetGetPlacementReportDetails,
} from "../../app/core/api/Dashboard.service";
import { Loader } from "lucide-react";
import Swal from "sweetalert2";

export const PlacementReportsPage = () => {
  const { mutateAsync: PlacementReportData } =
    useGetGetPlacementReportDetails();
  const [PlacementReportDetails, setPlacementReportDetails] = useState<
    PlacementReportItem[]
  >([]);
  const { mutateAsync: DownloadPlacementReportData } =
    useGetDownloadReportDetails();
  // const [DownloadPlacementReportDetails, setDownloadPlacementReportDetails] = useState<
  //   DownloadPlacementReportResponse[]
  // >([]);
  const [tableLoader, setTableLoader] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 10;

  const { mutateAsync: updatedData } = UpdateJobApplicationStatus();

  const [openPopup, setOpenPopup] = useState(false);
  const [selectedRow, setSelectedRow] = useState<PlacementReportItem | null>(
    null,
  );
  const [selectedStatus, setSelectedStatus] = useState("");
  const [statusOptions, setStatusOptions] = useState<string[]>([]);

  const getOffsetForPage = (page: number): number => page * itemsPerPage;

  // Status Flow
  const interviewFlow = [
    "Applied",
    "Shortlisted",
    "Scheduled for Interview",
    "Interviewed",
    "Selected",
    "Offer Letter provided",
    "Placed",
    "Rejected",
  ];

  const getAvailableStatuses = (currentStatus: string): string[] => {
    if (currentStatus === "Rejected") return ["Rejected"];

    const currentIndex = interviewFlow.indexOf(currentStatus);
    return interviewFlow.slice(currentIndex);
  };

  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const filters = [
    "Applied",
    "Shortlisted",
    "Scheduled for Interview",
    "Interviewed",
    "Selected",
    "Offer Letter provided",
    "Placed",
    "Rejected",
  ];

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter],
    );
  };

  const toggleSelectAll = () => {
    if (selectedFilters.length === filters.length) {
      setSelectedFilters([]);
    } else {
      setSelectedFilters(filters);
    }
  };

  const applyFilters = async () => {
    if (selectedFilters.length === 0) return;

    try {
      setTableLoader(true);
      const offset = getOffsetForPage(currentPage).toString();

      const response = await PlacementReportData({
        filters: selectedFilters,
        offset: offset,
      });

      setPlacementReportDetails(response.data);
    } catch (e) {
      console.error(e);
    } finally {
      setTableLoader(false);
    }
  };

  const handleOpenPopup = (row: PlacementReportItem) => {
    const currentStatus = row.job_application_status || "Applied";

    setSelectedRow(row);
    setSelectedStatus(currentStatus);

    const validStatuses = getAvailableStatuses(currentStatus);
    setStatusOptions(validStatuses);

    setOpenPopup(true);
  };

  const handleSubmitUpdate = async () => {
    if (!selectedRow) return;

    try {
      const payload = {
        candidate_id: selectedRow.candidate_id,
        job_id: selectedRow.job_id,
        new_status: selectedStatus,
      };

      const response = await updatedData(payload);

      Swal.fire("Success", response.message, "success");

      setPlacementReportDetails((prev) =>
        prev.map((item) =>
          item.id === selectedRow.id
            ? { ...item, job_application_status: selectedStatus }
            : item,
        ),
      );
      setOpenPopup(false);
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Failed to update status.", "error");
    }
  };

    const handleDownload = async () => {
  try {
    const response = await DownloadPlacementReportData({
      filters: selectedFilters,
    });

    const fileUrl = response.data_url;

    if (!fileUrl) {
      console.error("No file URL found in response");
      return;
    }
    window.location.href = fileUrl;
  } catch (error) {
    console.error("Error downloading report:", error);
  }
};


  const columns: Column[] = [
    { key: "candidate_name", label: "Name" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "job_application_status", label: "Status" },
    {
      key: "update",
      label: "Update",
      align: "center",
      render: (_, row) => (
        <button
          onClick={() => handleOpenPopup(row)}
          disabled={row.job_application_status === "Rejected"}
          className={`
    px-3 py-1 text-white rounded-md
    ${
      row.job_application_status === "Rejected"
        ? "bg-gray-400 cursor-not-allowed pointer-events-auto"
        : "bg-blue-600 hover:bg-blue-700 cursor-pointer"
    }
  `}
        >
          Update
        </button>
      ),
    },
    // {
    //   key: "view",
    //   label: "View",
    //   align: "center",
    //   render: (_, row) => (
    //     <Button
    //       onClick={() => handleView(row)}
    //       className="px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700"
    //     >
    //       View
    //     </Button>
    //   ),
    // },
  ];

  return (
    <Layout headerTitle="Placement Report">
      <div className="p-6 space-y-6">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 pt-4">
          <button
            onClick={toggleSelectAll}
            className={`px-4 py-2 rounded-full border ${
              selectedFilters.length === filters.length
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-700 border-gray-300"
            }`}
          >
            Select All
          </button>

          {filters.map((f) => (
            <button
              key={f}
              onClick={() => toggleFilter(f)}
              className={`px-4 py-2 rounded-full border ${
                selectedFilters.includes(f)
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="pt-2">
          <button
            onClick={applyFilters}
            disabled={selectedFilters.length === 0}
            className={`px-6 py-2 rounded-lg ${
              selectedFilters.length === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-green-600 text-white hover:bg-green-700"
            }`}
          >
            Submit
          </button>
        </div>

        {PlacementReportDetails.length > 0 && (
          <div className="flex justify-end">
            <button
              onClick={handleDownload}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
            >
              Download Excel
            </button>
          </div>
        )}

        {tableLoader ? (
          <div className="flex justify-center py-6">
            <Loader className="animate-spin w-7 h-7 text-blue-600" />
          </div>
        ) : PlacementReportDetails.length === 0 ? (
          <p className="text-gray-500 text-sm mt-6">
            Please select filters and click Submit to view the report.
          </p>
        ) : (
          <TableComponent
            columns={columns}
            data={PlacementReportDetails}
            itemsPerPage={itemsPerPage}
            currentPage={currentPage}
            onPageChange={(page) => setCurrentPage(page)}
          />
        )}

        {/* Popup Modal */}
        {/* Popup Modal for Update */}
        {openPopup && (
          <div className="fixed inset-0 backdrop-blur-sm bg-transparent flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl w-96 border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">
                Update Candidate Status
              </h2>

              <label className="block text-sm font-medium mb-1">
                Select Status
              </label>
              <select
                className="w-full border p-2 rounded-md mb-4"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <div className="flex justify-end gap-3">
                <button
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
                  onClick={() => setOpenPopup(false)}
                >
                  Cancel
                </button>

                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  onClick={handleSubmitUpdate}
                >
                  Update
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default PlacementReportsPage;
