import KeyRound from 'lucide-react-native/icons/key-round';
import Lock from 'lucide-react-native/icons/lock';
import { useRef, useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { AuthShell } from '@/components/auth-shell';
import { PassphraseStrength } from '@/components/passphrase-strength';
import { Button } from '@/components/ui/button';
import { TextField, type TextFieldRef } from '@/components/ui/text-field';
import { useAuth } from '@/lib/auth/auth-provider';
import { validatePassphrase } from '@/lib/crypto';
import { useVault } from '@/lib/vault/vault-provider';
import { colors, spacing, typography } from '@/theme';

type Errors = { name?: string; passphrase?: string; confirm?: string; form?: string };

/** Muncul sekali setelah login pertama: buat vault pribadi + passphrase */
export function SetupWorkspaceScreen() {
  const { signOut } = useAuth();
  const { createWorkspace } = useVault();
  const [name, setName] = useState('Vault pribadi');
  const [passphrase, setPassphrase] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const passRef = useRef<TextFieldRef>(null);
  const confirmRef = useRef<TextFieldRef>(null);

  function validate(): boolean {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = 'Nama vault minimal 2 karakter';
    const check = validatePassphrase(passphrase);
    if (!check.ok) next.passphrase = check.message;
    if (confirm !== passphrase) next.confirm = 'Konfirmasi passphrase tidak sama';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleCreate() {
    if (!validate()) return;
    Alert.alert(
      'Simpan passphrase ini baik-baik',
      'Passphrase tidak bisa dipulihkan. Kalau lupa, semua data di vault tidak bisa dibuka oleh siapa pun, termasuk kamu.',
      [
        { text: 'Batal', style: 'cancel' },
        { text: 'Sudah saya simpan', onPress: submit },
      ],
    );
  }

  async function submit() {
    setLoading(true);
    try {
      await createWorkspace(name.trim(), passphrase);
    } catch (e) {
      setErrors({ form: e instanceof Error ? e.message : 'Gagal membuat vault' });
      setLoading(false);
    }
  }

  return (
    <AuthShell
      title="Buat vault"
      subtitle="Satu vault pribadi, dikunci dengan satu passphrase."
      heroText="Passphrase mengunci semua data. Server tidak pernah tahu isinya."
      footer={<Button title="Keluar akun" variant="ghost" onPress={signOut} />}
    >
      <View style={{ gap: 14 }}>
        <TextField
          label="Nama vault"
          placeholder="Contoh: Vault pribadi"
          icon={<Lock size={18} color={colors.textSecondary} />}
          value={name}
          onChangeText={setName}
          error={errors.name}
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => passRef.current?.focus()}
        />
        <View style={{ gap: spacing.sm }}>
          <TextField
            ref={passRef}
            label="Passphrase"
            placeholder="Contoh: kopi pagi di palembang"
            icon={<KeyRound size={18} color={colors.textSecondary} />}
            value={passphrase}
            onChangeText={setPassphrase}
            error={errors.passphrase}
            secret
            autoComplete="off"
            returnKeyType="next"
            onSubmitEditing={() => confirmRef.current?.focus()}
          />
          <PassphraseStrength passphrase={passphrase} />
        </View>
        <TextField
          ref={confirmRef}
          label="Ulangi passphrase"
          placeholder="Ketik ulang passphrase"
          icon={<KeyRound size={18} color={colors.textSecondary} />}
          value={confirm}
          onChangeText={setConfirm}
          error={errors.confirm}
          secret
          autoComplete="off"
          returnKeyType="go"
          onSubmitEditing={handleCreate}
        />
      </View>

      {errors.form && <Text style={[typography.caption, { color: colors.danger }]}>{errors.form}</Text>}

      <Button title={loading ? 'Membuat vault…' : 'Buat vault'} loading={loading} onPress={handleCreate} />
    </AuthShell>
  );
}
