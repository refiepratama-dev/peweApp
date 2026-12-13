// Helper file untuk versi web (browser). Hanya dipanggil saat Platform.OS === 'web'.

/** Baca isi file dari URI hasil picker di browser (blob: / data:) */
export async function readUriBytes(uri: string): Promise<Uint8Array> {
  const res = await fetch(uri);
  if (!res.ok) throw new Error('Gagal membaca file');
  return new Uint8Array(await res.arrayBuffer());
}

function toBlob(bytes: Uint8Array, mimeType: string) {
  const copy = bytes.slice().buffer as ArrayBuffer;
  return new Blob([copy], { type: mimeType });
}

function download(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Buka file hasil dekripsi di tab baru. Kalau popup diblokir, file diunduh. */
export function openBytes(bytes: Uint8Array, fileName: string, mimeType: string) {
  const blob = toBlob(bytes, mimeType);
  const url = URL.createObjectURL(blob);
  const win = window.open(url, '_blank', 'noopener');
  if (!win) download(blob, fileName);
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Bagikan lewat Web Share API (iOS Safari / Android Chrome). Kalau tidak ada, file diunduh. */
export async function shareBytes(bytes: Uint8Array, fileName: string, mimeType: string) {
  const blob = toBlob(bytes, mimeType);
  const file = new File([blob], fileName, { type: mimeType });
  if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: fileName });
      return;
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') return;
    }
  }
  download(blob, fileName);
}
