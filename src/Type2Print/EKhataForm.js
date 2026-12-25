import React, { useState } from "react";

const initialFormData = {
  ownerName: "",
  mobileNumber: "",
  aadhaarLast4: "",
  sasApplicationNo: "",
  pidNumber: "",
  wardName: "",
  zone: "East",
  propertyType: "Residential",
};

function getCscAuthorization(cscId) {
  let token = localStorage.getItem("CSCLog");
  if (!token) return "";
  try {
    token = JSON.parse(token);
  } catch {
    // Keep an unquoted value if the login flow stored it directly.
  }
  try {
    token = atob(token);
  } catch {
    // OTP login may store the token without base64 encoding.
  }
  return cscId && token ? `${cscId} ${token}` : "";
}

export default function EKhataForm({ apiBaseUrl, cscUser, onSuccess }) {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState({ loading: false, message: "", error: false });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, message: "", error: false });

    if (!cscUser?._id || !cscUser?.centerName) {
      setStatus({
        loading: false,
        message: "CSC account details are not available. Refresh the page or sign in again.",
        error: true,
      });
      return;
    }

    if (!/^\d{10}$/.test(formData.mobileNumber)) {
      setStatus({ loading: false, message: "Enter a valid 10-digit mobile number.", error: true });
      return;
    }

    if (!/^\d{4}$/.test(formData.aadhaarLast4)) {
      setStatus({ loading: false, message: "Enter exactly the last 4 digits of Aadhaar.", error: true });
      return;
    }

    const authorization = getCscAuthorization(cscUser._id);
    if (!authorization) {
      setStatus({ loading: false, message: "CSC authorization is unavailable. Please sign in again.", error: true });
      return;
    }

    const payload = {
      ...formData,
      cscId: cscUser._id,
      cscCenterName: cscUser.centerName,
    };

    try {
      const baseUrl = String(apiBaseUrl || "").replace(/\/+$/, "");
      const response = await fetch(`${baseUrl}/api/ekhata/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization,
        },
        body: JSON.stringify(payload),
      });

      const responseBody = await response.text();
      let data;
      try {
        data = responseBody ? JSON.parse(responseBody) : {};
      } catch {
        if (!response.ok) {
          throw new Error(responseBody || `Submission failed with status ${response.status}.`);
        }
        throw new Error("The server returned an invalid response. Please try again later.");
      }
      if (!response.ok) throw new Error(data.message || data.error || "Submission failed.");

      setStatus({
        loading: false,
        message: data.referenceId
          ? `Submitted successfully! Reference ID: ${data.referenceId}`
          : "The request was submitted, but the server did not return a reference ID.",
        error: false,
      });
      setFormData(initialFormData);
      if (onSuccess) await onSuccess();
    } catch (error) {
      setStatus({
        loading: false,
        message: error.message || "Could not connect to server.",
        error: true,
      });
    }
  };

  return (
    <div className="t2p-card">
      <h3>New BBMP e-Khata Application</h3>
      {status.message && (
        <div className={`t2p-alert ${status.error ? "t2p-error" : "t2p-success"}`} role={status.error ? "alert" : "status"}>
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="t2p-form">
        <div className="t2p-row">
          <div className="t2p-group">
            <label htmlFor="ekhata-owner">Property Owner Name (as per Aadhaar) *</label>
            <input id="ekhata-owner" type="text" name="ownerName" required value={formData.ownerName} onChange={handleChange} placeholder="e.g., Ramesh Kumar" />
          </div>
          <div className="t2p-group">
            <label htmlFor="ekhata-mobile">Mobile Number (Aadhaar Linked) *</label>
            <input
              id="ekhata-mobile"
              type="tel"
              name="mobileNumber"
              inputMode="numeric"
              autoComplete="tel-national"
              required
              pattern="[0-9]{10}"
              maxLength={10}
              value={formData.mobileNumber}
              onChange={(event) => setFormData((current) => ({
                ...current,
                mobileNumber: event.target.value.replace(/\D/g, "").slice(0, 10),
              }))}
              placeholder="10-digit mobile number"
            />
          </div>
        </div>

        <div className="t2p-row">
          <div className="t2p-group">
            <label htmlFor="ekhata-sas">BBMP SAS Application / Property Tax No. *</label>
            <input id="ekhata-sas" type="text" name="sasApplicationNo" required value={formData.sasApplicationNo} onChange={handleChange} placeholder="SAS Application Number" />
          </div>
          <div className="t2p-group">
            <label htmlFor="ekhata-pid">Property ID (PID) / Khata No.</label>
            <input id="ekhata-pid" type="text" name="pidNumber" value={formData.pidNumber} onChange={handleChange} placeholder="Optional if new Khata" />
          </div>
        </div>

        <div className="t2p-row">
          <div className="t2p-group">
            <label htmlFor="ekhata-zone">BBMP Zone *</label>
            <select id="ekhata-zone" name="zone" value={formData.zone} onChange={handleChange} required>
              <option value="East">East Zone</option>
              <option value="West">West Zone</option>
              <option value="South">South Zone</option>
              <option value="Mahadevapura">Mahadevapura</option>
              <option value="Bommanahalli">Bommanahalli</option>
              <option value="Yelahanka">Yelahanka</option>
              <option value="RR Nagar">Rajarajeshwari Nagar</option>
              <option value="Dasarahalli">Dasarahalli</option>
            </select>
          </div>
          <div className="t2p-group">
            <label htmlFor="ekhata-ward">Ward Name / Number *</label>
            <input id="ekhata-ward" type="text" name="wardName" required value={formData.wardName} onChange={handleChange} placeholder="e.g., Ward 150 - Bellandur" />
          </div>
        </div>

        <div className="t2p-row">
          <div className="t2p-group">
            <label htmlFor="ekhata-property">Property Type</label>
            <select id="ekhata-property" name="propertyType" value={formData.propertyType} onChange={handleChange}>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Vacant Site">Vacant Site</option>
              <option value="Apartment Flat">Apartment / Flat</option>
            </select>
          </div>
          <div className="t2p-group">
            <label htmlFor="ekhata-aadhaar">Last 4 Digits of Owner Aadhaar *</label>
            <input
              id="ekhata-aadhaar"
              type="text"
              name="aadhaarLast4"
              inputMode="numeric"
              autoComplete="off"
              required
              pattern="[0-9]{4}"
              maxLength={4}
              value={formData.aadhaarLast4}
              onChange={(event) => setFormData((current) => ({
                ...current,
                aadhaarLast4: event.target.value.replace(/\D/g, "").slice(0, 4),
              }))}
              placeholder="XXXX"
            />
          </div>
        </div>

        <button type="submit" className="t2p-btn-primary" disabled={status.loading || !cscUser?.centerName}>
          {status.loading ? "Submitting..." : "Submit e-Khata Request"}
        </button>
      </form>
    </div>
  );
}
