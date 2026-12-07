import { afterEach, describe, expect, it, vi } from "vitest";
import { blockedStartDates, checkOne, wachtdagen } from "@/lib/availability";

describe("vaste wachttijd van drie dagen", () => {
  afterEach(() => {
    vi.useRealTimers();
    delete process.env.VASTE_WACHTTIJD;
  });

  it("zet vandaag en de twee dagen erna vol, en vraagt het portaal niets", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-07T10:00:00+01:00"));
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    expect(wachtdagen()).toEqual(["2026-12-07", "2026-12-08", "2026-12-09"]);
    const r = await blockedStartDates("2026-12-07", "2027-02-05", 28, [{ device_key: "ttk350", quantity: 1 }] as never);
    expect(r.answer?.blocked_start_dates).toEqual(["2026-12-07", "2026-12-08", "2026-12-09"]);
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("laat de harde controle vanaf de vierde dag door", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-07T23:30:00+01:00"));
    expect((await checkOne("2026-12-09", 28, [])).answer?.available).toBe(false);
    expect((await checkOne("2026-12-10", 28, [])).answer?.available).toBe(true);
    expect((await checkOne("2026-12-24", 28, [])).answer?.available).toBe(true);
  });
});
