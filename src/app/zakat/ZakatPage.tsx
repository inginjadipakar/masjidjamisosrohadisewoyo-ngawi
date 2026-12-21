import { useId, useState } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ZAKAT_ACUAN } from "../../data/zakat";
import { formatRupiah, parseNominal } from "../../data/donasi";
import {
  NISAB_EMAS_GRAM,
  NISAB_GABAH_KG,
  hitungFitrah,
  hitungMaal,
  hitungPenghasilan,
  hitungPerdagangan,
  hitungPertanian,
} from "../../lib/zakat";
import type { ZakatResult } from "../../lib/zakat";
import { useDonation } from "../donasi/DonationContext";

type Jenis = "penghasilan" | "maal" | "fitrah" | "pertanian";

const JENIS: { id: Jenis; label: string }[] = [
  { id: "penghasilan", label: "Penghasilan" },
  { id: "maal", label: "Maal" },
  { id: "fitrah", label: "Fitrah" },
  { id: "pertanian", label: "Pertanian" },
];

const HAUL = "Zakat ini wajib bila harta sudah dimiliki selama satu tahun.";

const ribuan = (raw: string) => {
  const n = parseNominal(raw);
  return n > 0 ? n.toLocaleString("id-ID") : "";
};
const angka = (raw: string) => parseNominal(raw);
/** "2,5" atau "2.5" → 2.5 */
const desimal = (raw: string) => {
  const v = parseFloat(raw.replace(",", "."));
  return Number.isFinite(v) && v > 0 ? v : 0;
};

const tanggalBerlaku = new Date(`${ZAKAT_ACUAN.berlakuPer}T00:00:00Z`).toLocaleDateString("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/* ── Isian ── */

function Field(props: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  inputMode?: "numeric" | "decimal";
  format?: (raw: string) => string;
  placeholder?: string;
}) {
  const id = useId();
  const hintId = useId();
  const { format = ribuan, inputMode = "numeric" } = props;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-calm-0 font-bold leading-snug">
        {props.label}
      </label>
      {props.hint && (
        <p id={hintId} className="-mt-1 text-calm--1 text-calm-ink-muted">
          {props.hint}
        </p>
      )}
      <div className="calm-field">
        {props.prefix && (
          <span aria-hidden className="text-calm-ink-muted">
            {props.prefix}
          </span>
        )}
        <input
          id={id}
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          placeholder={props.placeholder}
          aria-describedby={props.hint ? hintId : undefined}
          value={props.value}
          onChange={(e) => props.onChange(format(e.target.value))}
          className="calm-num min-w-0 flex-1 bg-transparent text-calm-1 font-bold outline-none"
        />
        {props.suffix && (
          <span aria-hidden className="text-calm-ink-muted">
            {props.suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function ChoiceRow<T extends string>(props: {
  legend: string;
  name: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  srLegend?: boolean;
}) {
  return (
    <fieldset>
      <legend className={props.srLegend ? "sr-only" : "text-calm-0 font-bold mb-2"}>{props.legend}</legend>
      <div className="flex flex-wrap gap-2.5">
        {props.options.map((o) => (
          <label key={o.id} className="calm-chip" data-checked={props.value === o.id || undefined}>
            <input
              type="radio"
              name={props.name}
              checked={props.value === o.id}
              onChange={() => props.onChange(o.id)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* ── Hasil ── */

function Hasil(props: {
  result: ZakatResult;
  terisi: boolean;
  rincian: { label: string; value: ReactNode }[];
  catatan?: string;
  tambahan?: ReactNode;
  /** Pesan bila harga acuan belum diisi; hasil tidak dihitung. */
  acuanKosong?: string | false;
}) {
  const { openDonation } = useDonation();
  const { result } = props;
  const kurangAcuan = props.terisi && props.acuanKosong ? props.acuanKosong : null;
  const terisi = props.terisi && !kurangAcuan;
  return (
    <div className="calm-teak rounded-calm p-2.5 lg:sticky lg:top-28">
      <div className="calm-glass rounded-[3px] px-5 py-6 sm:px-6" data-lit={(terisi && result.wajib) || undefined}>
        {/* Hanya kalimat hasil yang diumumkan pembaca layar, bukan seluruh rincian */}
        <div role="status">
          {kurangAcuan ? (
            <p className="text-calm-1 font-bold leading-snug">{kurangAcuan}</p>
          ) : !terisi ? (
            <p className="text-calm-1 font-bold leading-snug">Isi angkanya, hasilnya muncul di sini.</p>
          ) : result.wajib ? (
            <>
              <p className="text-calm-0 text-calm-ink-muted">Zakat yang dikeluarkan</p>
              <p className="calm-num mt-1 font-calm-display text-calm-4 font-bold leading-none text-calm-ink">
                {formatRupiah(result.zakat)}
              </p>
            </>
          ) : (
            <p className="text-calm-1 font-bold leading-snug">
              Harta Anda belum mencapai nisab, jadi belum wajib zakat.
            </p>
          )}
        </div>
        {terisi && result.wajib && props.tambahan}

        <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-calm-line pt-4 text-calm-0">
          {props.rincian.map((r) => (
            <div key={r.label} className="contents">
              <dt className="text-calm-ink-muted">{r.label}</dt>
              <dd className="calm-num text-right font-bold whitespace-nowrap">{r.value}</dd>
            </div>
          ))}
        </dl>
        {props.catatan && <p className="mt-4 text-calm--1 text-calm-ink-muted">{props.catatan}</p>}

        {terisi && result.wajib && (
          <button
            type="button"
            onClick={() => openDonation({ purposeId: "zakat", amount: result.zakat })}
            className="calm-btn-primary mt-6 w-full"
          >
            Bayar zakat ini
          </button>
        )}
        {terisi && !result.wajib && (
          <div className="mt-6">
            <p className="text-calm-0">Tetap ingin berbagi? Sedekah selalu terbuka.</p>
            <button type="button" onClick={() => openDonation({ purposeId: "infak" })} className="calm-btn-secondary mt-3">
              Bersedekah
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const rp = (n: number) => <span>{formatRupiah(n)}</span>;

/* ── Halaman ── */

export function ZakatPage({ onBack }: { onBack: () => void }) {
  const ids = { main: useId(), dagang: useId() };
  const [jenis, setJenis] = useState<Jenis>("penghasilan");
  const [hargaEmas, setHargaEmas] = useState(ribuan(String(ZAKAT_ACUAN.hargaEmasPerGram)));

  // Penghasilan
  const [gaji, setGaji] = useState("");
  // Maal
  const [tabungan, setTabungan] = useState("");
  const [emasGram, setEmasGram] = useState("");
  const [perak, setPerak] = useState("");
  const [utangMaal, setUtangMaal] = useState("");
  // Fitrah
  const [jiwa, setJiwa] = useState("");
  const [perJiwa, setPerJiwa] = useState(ribuan(String(ZAKAT_ACUAN.fitrahPerJiwaRupiah)));
  // Pertanian
  const [panen, setPanen] = useState("");
  const [hargaGabah, setHargaGabah] = useState(ribuan(String(ZAKAT_ACUAN.hargaGabahPerKg)));
  const [pengairan, setPengairan] = useState<"berbiaya" | "tadah-hujan">("berbiaya");
  // Perdagangan
  const [kas, setKas] = useState("");
  const [persediaan, setPersediaan] = useState("");
  const [piutang, setPiutang] = useState("");
  const [utangDagang, setUtangDagang] = useState("");

  const harga = angka(hargaEmas);
  const hargaEmasField = (
    <Field
      label="Harga emas per gram (bisa Anda ubah)"
      hint={`Acuan: harga emas Antam per ${tanggalBerlaku}.`}
      prefix="Rp"
      value={hargaEmas}
      onChange={setHargaEmas}
    />
  );

  let form: ReactNode;
  let hasil: ReactNode;

  if (jenis === "penghasilan") {
    const r = hitungPenghasilan({ penghasilanBulanan: angka(gaji), nisabBulanan: ZAKAT_ACUAN.nisabPenghasilanBulanan });
    form = (
      <>
        <p className="text-calm-0 text-calm-ink-muted max-w-[60ch]">
          Untuk gaji, honor, atau pendapatan jasa. Zakatnya 2,5% dari penghasilan kotor per bulan bila mencapai nisab
          yang ditetapkan BAZNAS untuk 2026.
        </p>
        <Field label="Penghasilan bruto per bulan" hint="Sebelum dipotong kebutuhan pokok." prefix="Rp" value={gaji} onChange={setGaji} />
      </>
    );
    hasil = (
      <Hasil
        result={r}
        terisi={angka(gaji) > 0}
        rincian={[
          { label: "Penghasilan", value: rp(r.dasar) },
          { label: "Nisab per bulan", value: rp(r.nisab) },
          { label: "Kadar", value: "2,5%" },
        ]}
      />
    );
  } else if (jenis === "maal") {
    const r = hitungMaal({
      tabungan: angka(tabungan),
      emasGram: desimal(emasGram),
      perakRupiah: angka(perak),
      utangJatuhTempo: angka(utangMaal),
      hargaEmasPerGram: harga,
    });
    form = (
      <>
        <p className="text-calm-0 text-calm-ink-muted max-w-[60ch]">
          Untuk simpanan: tabungan, deposito, emas, dan harta lain. Nisabnya senilai {NISAB_EMAS_GRAM} gram emas, kadarnya 2,5%.
        </p>
        <Field label="Tabungan & deposito" prefix="Rp" value={tabungan} onChange={setTabungan} />
        <Field
          label="Emas yang disimpan"
          hint="Dalam gram. Boleh pakai koma, misalnya 2,5."
          suffix="gram"
          inputMode="decimal"
          format={(v) => v.replace(/[^\d.,]/g, "")}
          value={emasGram}
          onChange={setEmasGram}
        />
        <Field label="Perak, saham, dan simpanan lain" prefix="Rp" value={perak} onChange={setPerak} />
        <Field label="Utang jatuh tempo" hint="Utang yang harus dibayar dalam waktu dekat." prefix="Rp" value={utangMaal} onChange={setUtangMaal} />
        {hargaEmasField}
      </>
    );
    hasil = (
      <Hasil
        result={r}
        terisi={angka(tabungan) + desimal(emasGram) + angka(perak) > 0}
        rincian={[
          { label: "Harta dihitung", value: rp(r.dasar) },
          { label: `Nisab (${NISAB_EMAS_GRAM} g emas)`, value: rp(r.nisab) },
          { label: "Kadar", value: "2,5%" },
        ]}
        catatan={HAUL}
        acuanKosong={harga <= 0 && "Isi harga emas per gram dulu untuk menghitung nisab."}
      />
    );
  } else if (jenis === "fitrah") {
    const per = angka(perJiwa);
    const r = hitungFitrah({ jiwa: angka(jiwa), perJiwaRupiah: per });
    const beras = (r.dasar * ZAKAT_ACUAN.fitrahBerasKgPerJiwa).toLocaleString("id-ID");
    form = (
      <>
        <p className="text-calm-0 text-calm-ink-muted max-w-[60ch]">
          Dibayar sebelum shalat Idul Fitri untuk setiap jiwa dalam keluarga: {String(ZAKAT_ACUAN.fitrahBerasKgPerJiwa).replace(".", ",")} kg
          beras, atau uang senilai itu.
        </p>
        <Field label="Jumlah jiwa" hint="Termasuk Anda sendiri." suffix="orang" value={jiwa} onChange={setJiwa} />
        <Field
          label="Nilai per jiwa (bisa Anda ubah)"
          hint="Acuan: ketetapan BAZNAS RI 2026. Ikuti ketetapan BAZNAS Ngawi bila berbeda."
          prefix="Rp"
          value={perJiwa}
          onChange={setPerJiwa}
        />
      </>
    );
    hasil = (
      <Hasil
        result={r}
        terisi={angka(jiwa) > 0}
        acuanKosong={per <= 0 && "Isi nilai zakat fitrah per jiwa dulu."}
        rincian={[
          { label: "Jumlah jiwa", value: `${r.dasar} orang` },
          { label: "Per jiwa", value: rp(per) },
        ]}
        tambahan={<p className="mt-2 text-calm-0">atau {beras} kg beras</p>}
      />
    );
  } else {
    const r = hitungPertanian({ panenKgGabah: angka(panen), hargaGabahPerKg: angka(hargaGabah), pengairan });
    form = (
      <>
        <p className="text-calm-0 text-calm-ink-muted max-w-[60ch]">
          Dikeluarkan setiap panen bila hasilnya mencapai {NISAB_GABAH_KG} kg gabah. Kadarnya 5% untuk sawah berbiaya pengairan,
          10% untuk sawah tadah hujan.
        </p>
        <Field label="Hasil panen" hint="Dalam kilogram gabah kering." suffix="kg" value={panen} onChange={setPanen} />
        <ChoiceRow
          legend="Pengairan sawah"
          name="pengairan"
          value={pengairan}
          onChange={setPengairan}
          options={[
            { id: "berbiaya", label: "Berbiaya (irigasi, pompa): 5%" },
            { id: "tadah-hujan", label: "Tadah hujan: 10%" },
          ]}
        />
        <Field
          label="Harga gabah per kg (bisa Anda ubah)"
          hint="Acuan: harga pembelian pemerintah 2026."
          prefix="Rp"
          value={hargaGabah}
          onChange={setHargaGabah}
        />
      </>
    );
    hasil = (
      <Hasil
        result={r}
        terisi={angka(panen) > 0}
        acuanKosong={angka(hargaGabah) <= 0 && "Isi harga gabah per kg dulu."}
        rincian={[
          { label: "Nilai panen", value: rp(r.dasar) },
          { label: `Nisab (${NISAB_GABAH_KG} kg)`, value: rp(r.nisab) },
          { label: "Kadar", value: pengairan === "tadah-hujan" ? "10%" : "5%" },
        ]}
      />
    );
  }

  const dagang = hitungPerdagangan({
    kas: angka(kas),
    persediaan: angka(persediaan),
    piutangLancar: angka(piutang),
    utangJatuhTempo: angka(utangDagang),
    hargaEmasPerGram: harga,
  });

  return (
    <div className="mjs-calm min-h-screen bg-calm-bg pt-[67px] lg:pt-[87px]">
      <div className="mx-auto max-w-[1160px] px-5 pb-24 pt-10 sm:px-8 lg:pt-14">
        <button type="button" onClick={onBack} className="calm-btn-quiet">
          <ArrowLeft aria-hidden className="size-5" />
          Kembali ke beranda
        </button>

        <header className="mt-6 max-w-[46rem]">
          <h1 className="font-calm-display text-calm-5 font-bold leading-[1.05] tracking-[-0.01em] text-calm-ink text-balance">
            Kalkulator Zakat
          </h1>
          <p className="mt-4 text-calm-1 leading-relaxed text-calm-ink max-w-[60ch]">
            Hitung zakat Anda di sini, lalu salurkan lewat Masjid Jami Sosrohadisewoyo. Bila ragu, pengurus masjid siap
            membantu menghitungnya bersama.
          </p>
        </header>
        <div className="calm-inlay mt-10" />

        <section aria-labelledby={ids.main} className="mt-10">
          <h2 id={ids.main} className="font-calm-display text-calm-3 font-bold text-calm-ink">
            Hitung zakat Anda
          </h2>
          <div className="mt-5">
            <ChoiceRow legend="Jenis zakat" srLegend name="jenis-zakat" options={JENIS} value={jenis} onChange={setJenis} />
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-14">
            <div className="flex flex-col gap-6">{form}</div>
            <div>{hasil}</div>
          </div>
        </section>

        <div className="calm-inlay mt-16" />

        <section aria-labelledby={ids.dagang} className="mt-10">
          <h2 id={ids.dagang} className="font-calm-display text-calm-3 font-bold text-calm-ink">
            Zakat perdagangan
          </h2>
          <p className="mt-3 text-calm-0 text-calm-ink-muted max-w-[60ch]">
            Untuk pemilik toko atau usaha dagang. Hitung dari aset usaha yang berputar, dikurangi utang yang jatuh tempo.
            Nisabnya senilai {NISAB_EMAS_GRAM} gram emas, kadarnya 2,5%.
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-14">
            <div className="flex flex-col gap-6">
              <Field label="Kas & saldo usaha" prefix="Rp" value={kas} onChange={setKas} />
              <Field label="Persediaan barang dagangan" hint="Dihitung dengan harga jual saat ini." prefix="Rp" value={persediaan} onChange={setPersediaan} />
              <Field label="Piutang yang bisa ditagih" prefix="Rp" value={piutang} onChange={setPiutang} />
              <Field label="Utang jatuh tempo" prefix="Rp" value={utangDagang} onChange={setUtangDagang} />
              {hargaEmasField}
            </div>
            <div>
              <Hasil
                result={dagang}
                terisi={angka(kas) + angka(persediaan) + angka(piutang) > 0}
                rincian={[
                  { label: "Aset dihitung", value: rp(dagang.dasar) },
                  { label: `Nisab (${NISAB_EMAS_GRAM} g emas)`, value: rp(dagang.nisab) },
                  { label: "Kadar", value: "2,5%" },
                ]}
                catatan={HAUL}
                acuanKosong={harga <= 0 && "Isi harga emas per gram dulu untuk menghitung nisab."}
              />
            </div>
          </div>
        </section>

        <div className="calm-inlay mt-16" />

        <footer className="mt-10 max-w-[60ch] text-calm-0">
          <h2 className="font-calm-display text-calm-2 font-bold text-calm-ink">Angka acuan</h2>
          <p className="mt-3 text-calm-ink-muted">
            Angka acuan berlaku per {tanggalBerlaku}. Hasil kalkulator ini perkiraan; untuk kepastian, tanyakan kepada pengurus
            masjid atau BAZNAS setempat.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {ZAKAT_ACUAN.sumber.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 text-calm-teak-dark underline"
                >
                  {s.label}
                  <ExternalLink aria-hidden className="mt-1 size-4 flex-none" />
                  <span className="sr-only">(membuka tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </div>
  );
}
