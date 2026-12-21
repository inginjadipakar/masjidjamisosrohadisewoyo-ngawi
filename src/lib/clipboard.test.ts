import { copyText } from "./clipboard";

const setClipboard = (value: unknown) =>
  Object.defineProperty(navigator, "clipboard", { configurable: true, value });

afterEach(() => setClipboard(undefined));

test("menyalin bila clipboard ada", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  setClipboard({ writeText });
  expect(await copyText("7271613638")).toBe(true);
  expect(writeText).toHaveBeenCalledWith("7271613638");
});

test("clipboard tidak ada → false", async () => {
  setClipboard(undefined);
  expect(await copyText("7271613638")).toBe(false);
});

test("clipboard menolak → false", async () => {
  setClipboard({ writeText: vi.fn().mockRejectedValue(new Error("ditolak")) });
  expect(await copyText("7271613638")).toBe(false);
});
