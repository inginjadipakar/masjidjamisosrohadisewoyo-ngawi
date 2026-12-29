import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StorySection } from "./StorySection";

function mockReduce(reduce: boolean) {
  vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
    matches: reduce ? query.includes(": reduce") : query.includes("no-preference"),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));
}
afterEach(() => vi.restoreAllMocks());

test("story tanpa angka penerima manfaat dan tanpa label di atas judul", () => {
  const { container } = render(<StorySection onShowPillars={() => {}} />);
  expect(container.textContent).not.toMatch(/1\.000|Penerima Manfaat/);
  const h2 = screen.getByRole("heading", { level: 2, name: /Dari sebuah masjid/i });
  expect(h2.previousElementSibling).toBeNull();
  expect(container.querySelector("#story-section")).not.toBeNull();
});

test("tombol story menuju tiga pilar", async () => {
  const onShowPillars = vi.fn();
  render(<StorySection onShowPillars={onShowPillars} />);
  await userEvent.setup().click(screen.getByRole("button", { name: "Lihat tiga pilar" }));
  expect(onShowPillars).toHaveBeenCalled();
});

test("reduced motion: video tidak autoplay dan punya kontrol", () => {
  mockReduce(true);
  const { container } = render(<StorySection onShowPillars={() => {}} />);
  const video = container.querySelector("video")!;
  expect(video.autoplay).toBe(false);
  expect(video.controls).toBe(true);
});

test("gerak normal: video berjalan otomatis tanpa suara", () => {
  mockReduce(false);
  const { container } = render(<StorySection onShowPillars={() => {}} />);
  const video = container.querySelector("video")!;
  expect(video.autoplay).toBe(true);
  expect(video.muted).toBe(true);
});

test("video dari pengurus tampil utuh dengan gambar awal", () => {
  mockReduce(false);
  const { container } = render(<StorySection onShowPillars={() => {}} />);
  const video = container.querySelector("video")!;
  expect(video.getAttribute("src")).toBe("/media/vidio/cerita-masjid.mp4");
  expect(video.getAttribute("poster")).toBe("/media/vidio/cerita-masjid.webp");
  expect(video.loop).toBe(true);
});

test("pengunjung bisa menyalakan suara dan menjeda video", async () => {
  mockReduce(false);
  const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  const { container } = render(<StorySection onShowPillars={() => {}} />);
  const video = container.querySelector("video")!;
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Nyalakan suara" }));
  expect(video.muted).toBe(false);
  await user.click(screen.getByRole("button", { name: "Matikan suara" }));
  expect(video.muted).toBe(true);
  fireEvent.play(video);
  await user.click(screen.getByRole("button", { name: "Jeda video" }));
  expect(pause).toHaveBeenCalled();
  fireEvent.pause(video);
  expect(screen.getByRole("button", { name: "Putar video" })).toBeInTheDocument();
});
