import type { ComponentRef } from "react";
import { useRef, useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { radii } from '../../tokens/tokens';
import { useAppTheme } from '../../tokens/ThemeProvider';
import type { SearchFieldProps } from './SearchField.types';
import { fieldBox, FieldFocusRing, fieldTextStyle } from '../fieldKit.native';
import { Spinner } from '../../primitives/Spinner/Spinner.native';

// ── Inline icons (no lucide dependency) ────────────────────────────────────

function SearchIcon({ color }: { color: string }) {
  return (
    <View style={[iconStyles.root, { width: 18, height: 18 }]} pointerEvents="none">
      <View style={[iconStyles.circle, { borderColor: color }]} />
      <View style={[iconStyles.handle, { backgroundColor: color }]} />
    </View>
  );
}

function ClearIcon({ color }: { color: string }) {
  return (
    <View style={[iconStyles.root, { width: 10, height: 10 }]} pointerEvents="none">
      <View style={[iconStyles.xLine, { backgroundColor: color, transform: [{ rotate: '45deg' }] }]} />
      <View style={[iconStyles.xLine, { backgroundColor: color, transform: [{ rotate: '-45deg' }] }]} />
    </View>
  );
}

const iconStyles = StyleSheet.create({
  root:    { position: 'relative', alignItems: 'center', justifyContent: 'center' },
  circle:  { position: 'absolute', top: 0, left: 0, width: 13, height: 13, borderRadius: 7, borderWidth: 2 },
  handle:  { position: 'absolute', bottom: 0, right: 0, width: 2, height: 7, borderRadius: 1, transform: [{ rotate: '45deg' }] },
  xLine:   { position: 'absolute', width: 10, height: 1.5, borderRadius: 1 },
});

// ── SearchField ─────────────────────────────────────────────────────────────

export function SearchField({
  value,
  onChange,
  placeholder = 'Buscar...',
  accessibilityLabel,
  loading = false,
}: SearchFieldProps) {
  const t = useAppTheme();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [focused, setFocused] = useState(false);

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() => inputRef.current?.focus()}
      // A + C `.search`: la misma caja que un campo, con su foco
      style={[fieldBox(t, {}), styles.container]}
      accessibilityRole="search"
    >
      <FieldFocusRing t={t} visible={focused} />
      <SearchIcon color={t.text.secondary} />

      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={t.text.muted}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[fieldTextStyle(t, true), styles.input]}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        accessibilityLabel={accessibilityLabel ?? placeholder}
      />

      {loading ? (
        <View style={styles.clearBtn} accessibilityLabel="Buscando" accessibilityLiveRegion="polite">
          <Spinner size="sm" />
        </View>
      ) : value.trim().length > 0 && (
        <TouchableOpacity
          onPress={() => onChange('')}
          style={[styles.clearBtn, { backgroundColor: t.border.medium }]}
          accessibilityRole="button"
          accessibilityLabel="Limpiar búsqueda"
        >
          <ClearIcon color={t.text.secondary} />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
    gap: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 0,
  },
  clearBtn: {
    width: 28,
    height: 28,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
