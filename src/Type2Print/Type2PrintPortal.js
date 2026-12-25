import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import AllResumes from "../Job-Portal/Resumes/AllResumes";
import PhotoEditor from "../Job-Portal/PhotoEditor/PhotoEditor";
import EKhataForm from "./EKhataForm";
import "./Type2Print.css";

function readStorageValue(key) {
  const value = localStorage.getItem(key);
  if (!value) return "";
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function getCscHeaders(cscId) {
  const storedToken = readStorageValue("CSCLog");
  if (!cscId || !storedToken) return null;
  let token = String(storedToken);
  try {
    token = atob(token);
  } catch {
    // OTP login may persist the raw token.
  }
  return { authorization: `${cscId} ${token}` };
}

function getRequests(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.requests)) return data.requests;
  if (Array.isArray(data?.result)) return data.result;
  if (Array.isArray(data?.data)) return data.data;
  throw new Error("The e-Khata requests response was not a list.");
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString("en-IN");
}

function Type2PrintPortal({ currentUser }) {
  const navigate = useNavigate();
  const location = useLocation();
  const cscId = readStorageValue("CSCId");
  const [activeTool, setActiveTool] = useState("ekhata");
  const [myRequests, setMyRequests] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [requestsError, setRequestsError] = useState("");
  const [centerError, setCenterError] = useState("");
  const [centerProfile, setCenterProfile] = useState(null);
  const apiBaseUrl = axios.defaults.baseURL || "";
  const resolvedCenterName =
    currentUser?.centerName ||
    currentUser?.name ||
    location.state?.name ||
    readStorageValue("cscCenterName") ||
    centerProfile?.centerName ||
    centerProfile?.name ||
    "";
  const cscUser = {
    ...(currentUser || {}),
    _id: currentUser?._id || cscId,
    centerName: resolvedCenterName,
    name: currentUser?.name || centerProfile?.name || location.state?.name || "",
  };

  const fetchMyRequests = useCallback(async () => {
    const headers = getCscHeaders(cscId);
    if (!cscId || !headers) {
      setRequestsError("CSC authorization is unavailable. Please sign in again.");
      setLoadingList(false);
      return;
    }

    setLoadingList(true);
    setRequestsError("");
    try {
      const response = await axios.get(`/api/ekhata/csc/${cscId}`, { headers });
      setMyRequests(getRequests(response.data));
    } catch (error) {
      setRequestsError(
        error.response?.data?.message ||
          error.response?.data?.error ||
          error.message ||
          "Unable to load your e-Khata requests."
      );
    } finally {
      setLoadingList(false);
    }
  }, [cscId]);

  useEffect(() => {
    if (!cscId || !readStorageValue("CSCLog")) {
      navigate("/cscLogin", { replace: true });
      return;
    }
    fetchMyRequests();
  }, [cscId, fetchMyRequests, navigate]);

  useEffect(() => {
    if (resolvedCenterName || !cscId) return undefined;
    const headers = getCscHeaders(cscId);
    if (!headers) {
      setCenterError("CSC authorization is unavailable. Please sign in again.");
      return undefined;
    }

    let active = true;
    axios.get(`/CSRoute/viewProfile/${cscId}`, { headers })
      .then((response) => {
        const profile = response.data?.result;
        if (active && profile) {
          const centerName = profile.centerName || profile.name || "";
          if (centerName) {
            setCenterProfile({ ...profile, centerName });
            localStorage.setItem("cscCenterName", JSON.stringify(centerName));
          } else {
            setCenterError("The CSC profile did not include a center name.");
          }
        } else if (active) {
          setCenterError("Unable to find CSC profile details.");
        }
      })
      .catch((error) => {
        if (active) {
          setCenterError(
            error.response?.data?.message ||
              error.response?.data?.error ||
              "Unable to load your CSC center details."
          );
        }
      });
    return () => {
      active = false;
    };
  }, [cscId, resolvedCenterName]);

  useEffect(() => {
    if (cscUser.centerName) {
      localStorage.setItem("cscCenterName", JSON.stringify(cscUser.centerName));
    }
  }, [cscUser.centerName]);

  return (
    <div className="t2p-wrapper">
      <header className="t2p-header">
        <div>
          <h2>Type2Print Citizen Services</h2>
          <p>Bengaluru CSC Portal — BBMP e-Khata, Resume &amp; 300 DPI Print Studio</p>
          {cscUser.centerName && <p className="t2p-center-name">CSC Center: {cscUser.centerName}</p>}
        </div>
        <div className="t2p-tabs" role="tablist" aria-label="Type2Print services">
          <button type="button" className={activeTool === "ekhata" ? "active" : ""} onClick={() => setActiveTool("ekhata")} role="tab" aria-selected={activeTool === "ekhata"}>
            BBMP e-Khata
          </button>
          <button type="button" className={activeTool === "resume" ? "active" : ""} onClick={() => setActiveTool("resume")} role="tab" aria-selected={activeTool === "resume"}>
            Resume Builder
          </button>
          <button type="button" className={activeTool === "photo" ? "active" : ""} onClick={() => setActiveTool("photo")} role="tab" aria-selected={activeTool === "photo"}>
            300 DPI Photo Sheet
          </button>
        </div>
      </header>

      {activeTool === "ekhata" && (
        <div className="t2p-ekhata-section">
          {centerError && <p className="t2p-alert t2p-error" role="alert">{centerError}</p>}
          <EKhataForm apiBaseUrl={apiBaseUrl} cscUser={cscUser} onSuccess={fetchMyRequests} />
          <div className="t2p-card t2p-submissions">
            <h3>My Submitted e-Khata Requests ({myRequests.length})</h3>
            {requestsError && <p className="t2p-alert t2p-error" role="alert">{requestsError}</p>}
            {loadingList ? (
              <p role="status">Loading your submissions...</p>
            ) : myRequests.length === 0 ? (
              <p>No e-Khata requests submitted by this CSC center yet.</p>
            ) : (
              <div className="t2p-table-wrap">
                <table className="t2p-table">
                  <thead>
                    <tr>
                      <th>Ref ID</th>
                      <th>Owner Name</th>
                      <th>Mobile</th>
                      <th>SAS App No.</th>
                      <th>Zone / Ward</th>
                      <th>Submitted On</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myRequests.map((item) => (
                      <tr key={item._id || item.referenceId}>
                        <td><strong>{item.referenceId || "—"}</strong></td>
                        <td>{item.ownerName || "—"}</td>
                        <td>{item.mobileNumber || "—"}</td>
                        <td>{item.sasApplicationNo || "—"}</td>
                        <td>{item.zone || "—"} - {item.wardName || "—"}</td>
                        <td>{formatDate(item.createdAt)}</td>
                        <td><span className={`t2p-badge status-${String(item.status || "Submitted").toLowerCase().replace(/\s+/g, "-")}`}>{item.status || "Submitted"}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTool === "resume" && <div className="t2p-service-content"><AllResumes /></div>}
      {activeTool === "photo" && <div className="t2p-service-content"><PhotoEditor /></div>}
    </div>
  );
}

export default Type2PrintPortal;
