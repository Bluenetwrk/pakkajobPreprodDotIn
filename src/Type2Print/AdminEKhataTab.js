import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Type2Print.css";

const statuses = ["Submitted", "In Progress", "Completed", "Rejected"];

function readStorageValue(key) {
  const value = localStorage.getItem(key);
  if (!value) return "";
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function getAdminHeaders() {
  const adminId = readStorageValue("IdLog");
  const storedToken = readStorageValue("SupAdMLog");
  if (!adminId || !storedToken) return null;

  let decodedId = String(adminId);
  let token = String(storedToken);
  try {
    decodedId = atob(decodedId);
  } catch {
    // Keep an unencoded ID as stored.
  }
  try {
    token = atob(token);
  } catch {
    // Keep an unencoded token as stored.
  }
  return { authorization: `${decodedId} ${token}` };
}

function getApplications(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.requests)) return data.requests;
  if (Array.isArray(data?.result)) return data.result;
  if (Array.isArray(data?.data)) return data.data;
  throw new Error("The admin e-Khata response was not a list.");
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("en-IN");
}

function AdminEKhataTab() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const headers = useMemo(() => getAdminHeaders(), []);

  const fetchAllApplications = useCallback(async () => {
    if (!headers) {
      setError("Super Admin authorization is unavailable. Please sign in again.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await axios.get("/api/ekhata/admin/all", { headers });
      setApplications(getApplications(response.data));
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.response?.data?.error ||
          requestError.message ||
          "Unable to load e-Khata requests."
      );
    } finally {
      setLoading(false);
    }
  }, [headers]);

  useEffect(() => {
    if (!readStorageValue("SupAdMLog")) {
      navigate("/BIAdd@Logg", { replace: true });
      return;
    }
    fetchAllApplications();
  }, [fetchAllApplications, navigate]);

  const handleStatusChange = async (id, newStatus) => {
    if (!headers || !id) {
      setError("The request ID or Super Admin authorization is unavailable.");
      return;
    }

    setUpdatingId(id);
    setError("");
    try {
      await axios.patch(`/api/ekhata/admin/status/${id}`, { status: newStatus }, { headers });
      setApplications((previous) =>
        previous.map((application) =>
          application._id === id ? { ...application, status: newStatus } : application
        )
      );
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.response?.data?.error ||
          "Failed to update request status."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const filteredApps = useMemo(() => {
    const query = search.trim().toLowerCase();
    return applications.filter((application) => {
      if (filterStatus !== "All" && application.status !== filterStatus) return false;
      const centerDetails = application.cscId && typeof application.cscId === "object"
        ? `${application.cscId.centerName || ""} ${application.cscId.name || ""} ${application.cscId._id || ""}`
        : String(application.cscId || "");
      const values = [
        application.referenceId,
        application.cscCenterName,
        centerDetails,
        application.ownerName,
        application.mobileNumber,
        application.sasApplicationNo,
        application.pidNumber,
        application.zone,
        application.wardName,
        application.propertyType,
      ];
      return values.some((value) => String(value || "").toLowerCase().includes(query));
    });
  }, [applications, filterStatus, search]);

  return (
    <div className="t2p-wrapper">
      <div className="t2p-card">
        <div className="t2p-admin-top">
          <div>
            <h3>BBMP e-Khata Requests (All CSC Centers)</h3>
            <p>Review citizen e-Khata submissions and update processing status.</p>
          </div>
          <div className="t2p-admin-filters">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="t2p-search"
              placeholder="Search reference, CSC, owner, mobile..."
              aria-label="Search e-Khata requests"
            />
            <select value={filterStatus} onChange={(event) => setFilterStatus(event.target.value)} className="t2p-filter" aria-label="Filter by status">
              <option value="All">All Statuses ({applications.length})</option>
              {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
            <button type="button" className="t2p-refresh" onClick={fetchAllApplications} disabled={loading}>
              Refresh
            </button>
          </div>
        </div>

        {error && <p className="t2p-alert t2p-error" role="alert">{error}</p>}
        {loading ? (
          <p role="status">Loading e-Khata requests...</p>
        ) : filteredApps.length === 0 ? (
          <p>{applications.length ? "No requests match the current search or status filter." : "No e-Khata requests have been submitted."}</p>
        ) : (
          <div className="t2p-table-wrap">
            <table className="t2p-table">
              <thead>
                <tr>
                  <th>Ref ID</th>
                  <th>CSC Center / Details</th>
                  <th>Owner Name</th>
                  <th>Mobile</th>
                  <th>SAS No.</th>
                  <th>Zone / Ward</th>
                  <th>Property Type</th>
                  <th>Submitted Date</th>
                  <th>Action / Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.map((application) => {
                  const centerDetails = application.cscId && typeof application.cscId === "object"
                    ? application.cscId.centerName || application.cscId.name || application.cscId._id
                    : application.cscId;
                  return (
                    <tr key={application._id || application.referenceId}>
                      <td><strong>{application.referenceId || "—"}</strong></td>
                      <td>{application.cscCenterName || centerDetails || "CSC"}</td>
                      <td>{application.ownerName || "—"}</td>
                      <td>{application.mobileNumber || "—"}</td>
                      <td>{application.sasApplicationNo || "—"}</td>
                      <td>{application.zone || "—"} ({application.wardName || "—"})</td>
                      <td>{application.propertyType || "—"}</td>
                      <td>{formatDate(application.createdAt)}</td>
                      <td>
                        <select
                          value={statuses.includes(application.status) ? application.status : "Submitted"}
                          onChange={(event) => handleStatusChange(application._id, event.target.value)}
                          className={`t2p-status-select status-${String(application.status || "Submitted").toLowerCase().replace(/\s+/g, "-")}`}
                          disabled={!application._id || updatingId === application._id}
                          aria-label={`Update status for ${application.referenceId || "request"}`}
                        >
                          {statuses.map((status) => <option key={status} value={status}>{status}</option>)}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminEKhataTab;
