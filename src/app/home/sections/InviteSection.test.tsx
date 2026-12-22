import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DonationProvider } from "../../donasi/DonationContext";
import { InviteSection } from "./InviteSection";

test("ajakan membuka pop up dan tanpa klaim ribuan jiwa", async () => {
  const { container } = render(
    <DonationProvider>
      <InviteSection />
    </DonationProvider>
  );
  expect(container.textContent).not.toMatch(/ribuan|1\.000/);
  expect(screen.getByText("Bergabunglah bersama jamaah yang memilih untuk berbuat baik.")).toBeInTheDocument();
  await userEvent.setup().click(screen.getByRole("button", { name: "Mari berbagi" }));
  expect(await screen.findByRole("dialog")).toBeInTheDocument();
});

test("kolase memakai foto masjid sendiri", () => {
  render(
    <DonationProvider>
      <InviteSection />
    </DonationProvider>
  );
  for (const img of screen.getAllByRole("img")) {
    expect(img.getAttribute("src")).toMatch(/^\/media\/image\//);
    expect(img.getAttribute("alt")).not.toBe("");
  }
});
