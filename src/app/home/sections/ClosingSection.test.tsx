import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider } from "../../donasi/DonationContext";
import { ClosingSection } from "./ClosingSection";

test("penutup: foto lokal, tanpa ribuan, tombol membuka pop up", async () => {
  const { container } = render(
    <DonationProvider>
      <ClosingSection />
    </DonationProvider>
  );
  for (const img of screen.getAllByRole("img")) expect(img.getAttribute("src")).not.toMatch(/unsplash|^https?:/);
  expect(container.textContent).not.toMatch(/ribuan|1\.000/);
  expect(screen.getByRole("heading", { level: 2, name: /Masjid bukan sekadar tempat ibadah/i })).toBeInTheDocument();
  await userEvent.setup().click(screen.getByRole("button", { name: "Mulai berdonasi" }));
  expect(await screen.findByRole("dialog")).toBeInTheDocument();
});
