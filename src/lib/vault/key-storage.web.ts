// Versi web: browser tidak punya Keychain/Keystore + biometrik seperti HP.
// Jadi DEK tidak disimpan sama sekali di web; vault selalu dibuka dengan passphrase.
// Signature sama dengan key-storage.ts supaya pemanggil tidak perlu diubah.

export async function canUseBiometric(): Promise<boolean> {
  return false;
}

export async function isHardwareBiometric(_workspaceId: string): Promise<boolean> {
  return false;
}

export async function isBiometricEnabled(_workspaceId: string): Promise<boolean> {
  return false;
}

export async function saveDataKey(_workspaceId: string, _dataKey: Uint8Array): Promise<void> {
  throw new Error('Buka vault pakai biometrik belum tersedia di versi web');
}

export async function loadDataKey(_workspaceId: string): Promise<Uint8Array | null> {
  return null;
}

export async function clearDataKey(_workspaceId: string): Promise<void> {
  // tidak ada yang disimpan di web
}
