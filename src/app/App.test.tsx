import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider } from "./donasi/DonationContext";
import App from "./App";

// Review Focus 4: memilih item pilar dari view lain harus kembali ke beranda dulu,
// baru menggulir ke section pilar (bukan ke elemen yang belum dirender).
test("dari view wedding, memilih ATM Beras kembali ke beranda lalu menggulir ke pilar", async () => {
  const user = userEvent.setup();
  // Catat setiap guliran: apakah section pilar sudah ada saat itu.
  const scrolls: { pilarAda: boolean; top?: number }[] = [];
  const record = (top?: number) => scrolls.push({ pilarAda: !!document.getElementById("pilar-section"), top });
  const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(((arg: ScrollToOptions) => record(arg?.top)) as typeof window.scrollTo);
  const targets: string[] = [];
  const intoView = vi.spyOn(Element.prototype, "scrollIntoView").mockImplementation(function (this: Element) {
    targets.push(this.id);
    record();
  });
  render(
    <DonationProvider>
      <App />
    </DonationProvider>
  );
  const nav = () => screen.getByRole("navigation", { name: /utama/i });

  await user.click(within(nav()).getByRole("button", { name: "Baitul Muamalah" }));
  await user.click(within(nav()).getByRole("button", { name: "Wedding Organizer" }));
  expect(document.getElementById("pilar-section")).toBeNull();

  scrolls.length = 0;
  await user.click(within(nav()).getByRole("button", { name: "Baitullah" }));
  await user.click(within(nav()).getByRole("button", { name: "ATM Beras" }));

  expect(document.getElementById("pilar-section")).not.toBeNull();
  expect(scrolls.length).toBeGreaterThan(0);
  expect(scrolls.every((c) => c.pilarAda)).toBe(true);
  // ATM Beras ada di grup Baitullah → pilar pertama.
  expect(targets).toContain("pilar-0");
  scrollTo.mockRestore();
  intoView.mockRestore();
});
