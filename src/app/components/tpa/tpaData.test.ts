import { updateTpaStatusAsync, deleteTpaPermanentlyAsync } from "./tpaData";

beforeEach(() => {
  sessionStorage.setItem("tpa_admin_token", "999.sig");
  localStorage.clear();
});
afterEach(() => vi.unstubAllGlobals());

const serverError = () =>
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ error: "x" }), { status: 500 })));

test("ubah status: server menolak (500) → error, bukan sukses diam-diam", async () => {
  serverError();
  await expect(updateTpaStatusAsync("TPA-001", "ACC")).rejects.toThrow();
});

test("hapus permanen: server menolak (500) → error, bukan sukses diam-diam", async () => {
  serverError();
  await expect(deleteTpaPermanentlyAsync("TPA-001")).rejects.toThrow();
});

test("gangguan jaringan tetap memakai cache lokal", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("Failed to fetch"); }));
  await expect(deleteTpaPermanentlyAsync("TPA-001")).resolves.toEqual([]);
});
