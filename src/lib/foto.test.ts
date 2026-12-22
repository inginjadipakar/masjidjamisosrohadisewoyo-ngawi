import { existsSync } from "node:fs";
import { DAFTAR_HD, foto } from "./foto";

test("semua berkas HD dan foto aslinya ada", () => {
  for (const [src, [nama, w]] of Object.entries(DAFTAR_HD)) {
    expect(existsSync(`public${decodeURI(src)}`), src).toBe(true);
    for (const x of [w, w * 2]) expect(existsSync(`public/media/image/hd/${nama}-${x}.webp`), `${nama}-${x}`).toBe(true);
  }
});

test("lebar yang diminta mengikuti rasio foto; foto tanpa versi HD tetap apa adanya", () => {
  expect(foto("/media/image/santunan.jpeg", [384, 540]).sizes).toBe("960px");
  expect(foto("/lain.jpg", "100vw")).toEqual({ src: "/lain.jpg" });
});
