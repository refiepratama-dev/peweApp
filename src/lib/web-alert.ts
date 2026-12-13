// Di react-native-web, Alert.alert tidak melakukan apa-apa.
// Shim ini memetakan Alert.alert ke dialog bawaan browser, hanya di web:
// - 0–1 tombol           → window.alert
// - 1 aksi + Batal       → window.confirm
// - beberapa aksi (menu) → window.prompt dengan nomor pilihan
import { Alert, Platform, type AlertButton } from 'react-native';

if (Platform.OS === 'web' && typeof window !== 'undefined') {
  Alert.alert = (title: string, message?: string, buttons?: AlertButton[]) => {
    const text = [title, message].filter(Boolean).join('\n\n');
    const list = buttons ?? [];

    if (list.length <= 1) {
      window.alert(text);
      list[0]?.onPress?.();
      return;
    }

    const cancel = list.find((b) => b.style === 'cancel');
    const actions = list.filter((b) => b !== cancel);

    if (actions.length === 1) {
      if (window.confirm(`${text}\n\nOK = ${actions[0].text ?? 'Lanjut'}`)) actions[0].onPress?.();
      else cancel?.onPress?.();
      return;
    }

    const menu = actions.map((b, i) => `${i + 1}. ${b.text ?? ''}`).join('\n');
    const answer = window.prompt(`${text}\n\n${menu}\n\nKetik nomor pilihan:`);
    const picked = answer ? actions[Number(answer.trim()) - 1] : undefined;
    if (picked) picked.onPress?.();
    else cancel?.onPress?.();
  };
}
