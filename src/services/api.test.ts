import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchServices, type Service } from "./api";

describe("fetchServices", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should fetch services successfully", async () => {
    const mockServices: Service[] = [
      { name: "service1", version: "1.0.0" },
      { name: "service2", version: "2.0.0" },
    ];

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockServices,
    });
    vi.stubGlobal("fetch", mockFetch);

    const result = await fetchServices();

    expect(result).toEqual(mockServices);
    expect(mockFetch).toHaveBeenCalledWith("https://boards.api.huddo.com/v");
  });

  it("should throw an error when fetch fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        statusText: "Not Found",
      })
    );

    await expect(fetchServices()).rejects.toThrow(
      "Failed to fetch services: Not Found"
    );
  });

  it("should throw an error when network request fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network error"))
    );

    await expect(fetchServices()).rejects.toThrow("Network error");
  });

  it("should handle empty services array", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [],
      })
    );

    const result = await fetchServices();

    expect(result).toEqual([]);
  });
});
