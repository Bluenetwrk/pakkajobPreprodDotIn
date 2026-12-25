import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import EKhataForm from "./EKhataForm";

describe("EKhataForm", () => {
  beforeEach(() => {
    localStorage.setItem("CSCLog", JSON.stringify(btoa("csc-token")));
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    localStorage.clear();
  });

  test("submits CSC details, displays the reference, and refreshes submissions", async () => {
    global.fetch.mockResolvedValue({
      ok: true,
      text: async () => JSON.stringify({ referenceId: "T2P-123456" }),
    });
    const onSuccess = jest.fn();
    render(
      <EKhataForm
        apiBaseUrl="http://localhost:8080"
        cscUser={{ _id: "csc-123", centerName: "Example CSC" }}
        onSuccess={onSuccess}
      />
    );

    fireEvent.change(screen.getByLabelText(/Property Owner Name/), { target: { value: "Asha Rao" } });
    fireEvent.change(screen.getByLabelText(/Mobile Number/), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText(/SAS Application/), { target: { value: "SAS-100" } });
    fireEvent.change(screen.getByLabelText(/Ward Name/), { target: { value: "Ward 12" } });
    fireEvent.change(screen.getByLabelText(/Last 4 Digits/), { target: { value: "1234" } });
    fireEvent.click(screen.getByRole("button", { name: /Submit e-Khata Request/ }));

    await screen.findByText(/Reference ID: T2P-123456/);
    await waitFor(() => expect(onSuccess).toHaveBeenCalledTimes(1));
    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:8080/api/ekhata/submit",
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({ authorization: "csc-123 csc-token" }),
        body: expect.stringContaining('"cscCenterName":"Example CSC"'),
      })
    );
  });

  test("rejects a mobile number that is not 10 digits", async () => {
    render(
      <EKhataForm
        apiBaseUrl="http://localhost:8080"
        cscUser={{ _id: "csc-123", centerName: "Example CSC" }}
      />
    );

    fireEvent.change(screen.getByLabelText(/Mobile Number/), { target: { value: "12345" } });
    fireEvent.submit(document.querySelector("form"));

    expect(await screen.findByRole("alert")).toHaveTextContent("valid 10-digit mobile number");
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test("shows plain-text API errors instead of a JSON parse error", async () => {
    global.fetch.mockResolvedValue({
      ok: false,
      status: 404,
      text: async () => "Itwalkin could not fetch this API",
    });
    render(
      <EKhataForm
        apiBaseUrl="http://localhost:8080"
        cscUser={{ _id: "csc-123", centerName: "Example CSC" }}
      />
    );

    fireEvent.change(screen.getByLabelText(/Property Owner Name/), { target: { value: "Asha Rao" } });
    fireEvent.change(screen.getByLabelText(/Mobile Number/), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText(/SAS Application/), { target: { value: "SAS-100" } });
    fireEvent.change(screen.getByLabelText(/Ward Name/), { target: { value: "Ward 12" } });
    fireEvent.change(screen.getByLabelText(/Last 4 Digits/), { target: { value: "1234" } });
    fireEvent.click(screen.getByRole("button", { name: /Submit e-Khata Request/ }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Itwalkin could not fetch this API");
  });
});
