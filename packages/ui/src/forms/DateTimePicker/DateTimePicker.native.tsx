import { useState } from 'react';
import { View, Text, Pressable, Modal, Platform, StyleSheet } from 'react-native';
import RNDateTimePicker from '@react-native-community/datetimepicker';
import { CalendarDays } from 'lucide-react-native';
import { palette, spacing, fontSize, fontWeight, radii } from '../../tokens/tokens';
import { useAppTheme } from '../../tokens/ThemeProvider';
import type { DateTimePickerProps } from './DateTimePicker.types';
import { fieldBox, FieldErrorText, FieldLabel, fieldTextStyle } from '../fieldKit.native';
import { toISOLocal } from './DateTimePicker.utils';

function toDate(value: string): Date {
  return value ? new Date(value) : new Date();
}

function formatDisplay(value: string): string {
  if (!value) return '';
  const d = new Date(value);
  return d.toLocaleString('es-ES', { dateStyle: 'medium', timeStyle: 'short' });
}

export function DateTimePicker({
  label,
  value,
  onChange,
  placeholder,
  error,
  disabled,
  required,
  minDate,
  maxDate,
}: DateTimePickerProps) {
  const t = useAppTheme();
  const [show, setShow] = useState(false);
  const [androidMode, setAndroidMode] = useState<'date' | 'time'>('date');
  const [tempDate, setTempDate] = useState<Date>(toDate(value));


  function open() {
    if (disabled) return;
    setTempDate(toDate(value));
    setAndroidMode('date');
    setShow(true);
  }

  function handleChange(_event: unknown, selected?: Date) {
    if (!selected) {
      setShow(false);
      return;
    }

    if (Platform.OS === 'android') {
      if (androidMode === 'date') {
        const withDate = new Date(selected);
        const current = toDate(value);
        withDate.setHours(current.getHours(), current.getMinutes());
        setTempDate(withDate);
        setAndroidMode('time');
      } else {
        const final = new Date(tempDate);
        final.setHours(selected.getHours(), selected.getMinutes());
        setShow(false);
        onChange(toISOLocal(final));
      }
    } else {
      setTempDate(selected);
    }
  }

  function confirmIOS() {
    setShow(false);
    onChange(toISOLocal(tempDate));
  }

  return (
    <View style={styles.container}>
      {label ? <FieldLabel t={t} label={label} required={required} /> : null}

      <Pressable
        onPress={open}
        accessibilityRole="button"
        accessibilityLabel={label}
        style={[fieldBox(t, { error: !!error, disabled, focused: show }), styles.field]}
      >
        <Text style={[fieldTextStyle(t, !!value), { flex: 1 }]}>
          {value ? formatDisplay(value) : (placeholder ?? 'Seleccionar fecha y hora')}
        </Text>
        <CalendarDays size={18} color={t.text.muted} />
      </Pressable>

      <FieldErrorText t={t} message={error} />

      {/* iOS — bottom sheet con spinner */}
      {show && Platform.OS === 'ios' && (
        <Modal transparent animationType="slide" onRequestClose={() => setShow(false)}>
          <View style={styles.overlay}>
            <View style={[styles.sheet, { backgroundColor: t.surface.bgCard }]}>
              <View style={styles.sheetHeader}>
                <Pressable onPress={() => setShow(false)} hitSlop={8}>
                  <Text style={[styles.sheetAction, { color: t.text.secondary }]}>Cancelar</Text>
                </Pressable>
                <Text style={[styles.sheetTitle, { color: t.text.primary }]}>Fecha y hora</Text>
                <Pressable onPress={confirmIOS} hitSlop={8}>
                  <Text style={[styles.sheetAction, { color: palette.brand[700] }]}>Confirmar</Text>
                </Pressable>
              </View>
              <RNDateTimePicker
                value={tempDate}
                mode="datetime"
                display="spinner"
                minimumDate={minDate ? new Date(minDate) : undefined}
                maximumDate={maxDate ? new Date(maxDate) : undefined}
                onChange={(_e, d) => d && setTempDate(d)}
                locale="es-CO"
                themeVariant={t.mode}
                textColor={t.text.primary}
                style={styles.spinner}
              />
            </View>
          </View>
        </Modal>
      )}

      {/* Android — diálogo nativo en dos pasos: primero fecha, luego hora */}
      {show && Platform.OS === 'android' && (
        <RNDateTimePicker
          value={tempDate}
          mode={androidMode}
          display="default"
          is24Hour={false}
          minimumDate={minDate ? new Date(minDate) : undefined}
          maximumDate={maxDate ? new Date(maxDate) : undefined}
          onChange={handleChange}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1],
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    padding: spacing[4],
    paddingBottom: spacing[8],
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[2],
  },
  sheetTitle: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  sheetAction: {
    fontSize: fontSize.base,
  },
  spinner: {
    width: '100%',
    height: 216,
  },
});
