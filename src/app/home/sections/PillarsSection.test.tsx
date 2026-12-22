import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PillarsSection } from "./PillarsSection";

test("tiga pilar tampil berurutan dengan id untuk navigasi", () => {
  const { container } = render(<PillarsSection onNavigate={() => {}} />);
  const names = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
  expect(names).toEqual(["Baitullah", "Baitul Mal", "Baitul Muamalah"]);
  for (const id of ["pilar-section", "pilar-0", "pilar-1", "pilar-2"]) expect(container.querySelector(`#${id}`)).not.toBeNull();
});

test("program Zakat membuka halaman zakat", async () => {
  const onNavigate = vi.fn();
  const { container } = render(<PillarsSection onNavigate={onNavigate} />);
  const mal = container.querySelector<HTMLElement>("#pilar-1")!;
  await userEvent.setup().click(within(mal).getByRole("button", { name: /Zakat/ }));
  expect(onNavigate).toHaveBeenCalledWith({ kind: "view", view: "zakat", hash: "zakat" });
});

test("foto pilar adalah foto masjid sendiri dengan teks alternatif", () => {
  render(<PillarsSection onNavigate={() => {}} />);
  const imgs = screen.getAllByRole("img");
  expect(imgs).toHaveLength(3);
  for (const img of imgs) {
    expect(img.getAttribute("alt")).not.toBe("");
    expect(img.getAttribute("src")).not.toMatch(/baitullah\.png|baitulmal\.png|baitulmuamalah\.png|unsplash/);
  }
});

test("tanpa angka program yang tidak terverifikasi", () => {
  const { container } = render(<PillarsSection onNavigate={() => {}} />);
  expect(container.textContent).not.toMatch(/\d+\s*Program Aktif/i);
});
