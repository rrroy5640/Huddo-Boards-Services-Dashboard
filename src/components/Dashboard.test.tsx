import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dashboard } from "./Dashboard";
import * as api from "@/services/api";

// Mock the API module
vi.mock("@/services/api", () => ({
  fetchServices: vi.fn(),
}));

describe("Dashboard", () => {
  const mockFetchServices = vi.mocked(api.fetchServices);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should display loading state initially", async () => {
    mockFetchServices.mockImplementation(
      () =>
        new Promise((resolve) => {
          setTimeout(() => resolve([]), 100);
        })
    );

    render(<Dashboard />);

    expect(screen.getByText("Loading services...")).toBeInTheDocument();
    // Check for the spinning icon (RefreshCw component)
    const spinner = document.querySelector(".animate-spin");
    expect(spinner).toBeInTheDocument();
  });

  it("should display services when loaded successfully", async () => {
    const mockServices = [
      { name: "service1", version: "1.0.0" },
      { name: "service2", version: "2.0.0" },
      { name: "service3", version: "3.0.0" },
    ];

    mockFetchServices.mockResolvedValue(mockServices);

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText("Huddo Boards Services")).toBeInTheDocument();
    });

    expect(screen.getByText("service1")).toBeInTheDocument();
    expect(screen.getByText("service2")).toBeInTheDocument();
    expect(screen.getByText("service3")).toBeInTheDocument();
    expect(screen.getByText("1.0.0")).toBeInTheDocument();
    expect(screen.getByText("2.0.0")).toBeInTheDocument();
    expect(screen.getByText("3.0.0")).toBeInTheDocument();
    expect(screen.getByText("Total services: 3")).toBeInTheDocument();
  });

  it("should display error message when fetch fails", async () => {
    const errorMessage = "Failed to fetch services: Network error";
    mockFetchServices.mockRejectedValue(new Error(errorMessage));

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText("Error")).toBeInTheDocument();
    });

    expect(screen.getByText(errorMessage)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /retry/i })).toBeInTheDocument();
  });

  it("should display empty state when no services are available", async () => {
    mockFetchServices.mockResolvedValue([]);

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText("No services found")).toBeInTheDocument();
    });

    expect(screen.getByText("Total services: 0")).toBeInTheDocument();
  });

  it("should reload services when refresh button is clicked", async () => {
    const mockServices = [{ name: "service1", version: "1.0.0" }];
    mockFetchServices.mockResolvedValue(mockServices);

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText("service1")).toBeInTheDocument();
    });

    const refreshButton = screen.getByRole("button", { name: /refresh/i });
    await userEvent.click(refreshButton);

    expect(mockFetchServices).toHaveBeenCalledTimes(2);
  });

  it("should reload services when retry button is clicked after error", async () => {
    const mockServices = [{ name: "service1", version: "1.0.0" }];

    // First call fails, second succeeds
    mockFetchServices
      .mockRejectedValueOnce(new Error("Network error"))
      .mockResolvedValueOnce(mockServices);

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText("Error")).toBeInTheDocument();
    });

    const retryButton = screen.getByRole("button", { name: /retry/i });
    await userEvent.click(retryButton);

    await waitFor(() => {
      expect(screen.getByText("service1")).toBeInTheDocument();
    });

    expect(mockFetchServices).toHaveBeenCalledTimes(2);
  });

  it("should display correct service count", async () => {
    const mockServices = [
      { name: "service1", version: "1.0.0" },
      { name: "service2", version: "2.0.0" },
    ];

    mockFetchServices.mockResolvedValue(mockServices);

    render(<Dashboard />);

    await waitFor(() => {
      expect(screen.getByText("Total services: 2")).toBeInTheDocument();
    });
  });
});
