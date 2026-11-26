import { useState } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme';
import { Item, NOTE_MAX } from '../types';

type Props = {
  item: Item | null;
  onClose: () => void;
  /** Called with the trimmed note ('' clears it). */
  onSave: (note: string) => void;
};

/** Small popup for an item's note. Parent remounts it per item (via `key`). */
export function NoteSheet({ item, onClose, onSave }: Props) {
  const [text, setText] = useState(item?.note ?? '');

  const save = () => {
    onSave(text.trim());
    onClose();
  };

  return (
    <Modal visible={!!item} animationType="fade" transparent onRequestClose={onClose}>
      <KeyboardAvoidingView style={styles.wrap} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.card}>
          <Text style={styles.title} numberOfLines={1}>
            Note · {item?.name}
          </Text>
          <TextInput
            value={text}
            onChangeText={setText}
            maxLength={NOTE_MAX}
            multiline
            autoFocus
            placeholder="Brand, size, where to find it…"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />
          <Text style={styles.count}>
            {text.length}/{NOTE_MAX}
          </Text>
          <View style={styles.actions}>
            {!!item?.note || text ? (
              <Pressable onPress={() => setText('')} hitSlop={8}>
                <Text style={styles.clear}>Clear</Text>
              </Pressable>
            ) : (
              <View />
            )}
            <View style={styles.right}>
              <Pressable onPress={onClose} style={styles.cancelBtn}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable onPress={save} style={styles.saveBtn}>
                <Text style={styles.saveText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'center', padding: 24 },
  card: { backgroundColor: colors.bg, borderRadius: 18, padding: 18 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 10 },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: colors.text,
    minHeight: 90,
    maxHeight: 160,
    textAlignVertical: 'top',
  },
  count: { alignSelf: 'flex-end', fontSize: 12, color: colors.muted, marginTop: 4 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  clear: { color: colors.danger, fontSize: 16, fontWeight: '600' },
  cancelBtn: { paddingVertical: 10, paddingHorizontal: 14 },
  cancelText: { color: colors.muted, fontSize: 16, fontWeight: '600' },
  saveBtn: { backgroundColor: colors.primary, borderRadius: 12, paddingVertical: 10, paddingHorizontal: 22 },
  saveText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
