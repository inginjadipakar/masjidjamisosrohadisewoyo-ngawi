/* Menu navigasi bersama (navbar dan footer). */

export interface DropdownItem {
  title: string;
  badge?: string;
  hasSubmenu?: boolean;
}

export interface NavLinkItem {
  label: string;
  hasDropdown: boolean;
  dropdownItems?: DropdownItem[];
}

export const NAV_LINKS: NavLinkItem[] = [
  {
    label: "Baitullah",
    hasDropdown: true,
    dropdownItems: [
      { title: "ATM Beras" },
      { title: "Perawatan Masjid" },
      { title: "Program Santunan Yatim" },
      { title: "Jumat Bahagia" },
      { title: "Subuh Berkah" },
      { title: "Event Hari Besar Islam", badge: "Segera Dibuka" },
      { title: "Kajian Rutin Malam Senin" },
      { title: "Kajian Akhwat" },
      { title: "Ngaji Kamis Malam" },
      { title: "Pengajian Tahsin Lansia" },
      { title: "Pengajian Tahsin Anak-anak" },
    ],
  },
  {
    label: "Baitul Mal",
    hasDropdown: true,
    dropdownItems: [
      { title: "Kalkulator Zakat" },
      { title: "BMT", badge: "Segera Dibuka" },
    ],
  },
  {
    label: "Baitul Muamalah",
    hasDropdown: true,
    dropdownItems: [
      { title: "Kelas Tahsin Online" },
      { title: "Karantina Tahfidz Qur'an", badge: "Segera Dibuka" },
      { title: "Bazar Meriah" },
      { title: "Sewa Ruangan" },
      { title: "Wedding Organizer", hasSubmenu: true },
      { title: "Ngawi Tekno" },
      { title: "Program Umrah & Haji" },
      { title: "Ebook" },
    ],
  },
  {
    label: "MJS Edukasi",
    hasDropdown: true,
    dropdownItems: [
      { title: "TPA MJS QUR'ANIC TECH", badge: "Pendaftaran Dibuka" },
      { title: "MJS Edukasi — Overview" },
      { title: "Sains (Fisika & Matematika)" },
      { title: "Digital & AI" },
      { title: "Kesehatan (Health Talk)" },
      { title: "Bisnis & Sales" },
    ],
  },
];
