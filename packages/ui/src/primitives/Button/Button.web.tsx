"use client";
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { radii, spacing, fontSize, fontWeight, fontFamily, motion } from '../../tokens/tokens';
import type { ButtonProps, ButtonVariant, ButtonSize } from './Button.types';

/**
 * v3 (A + C, MASTER §7). Colores con variables CSS (`--color-*`), así sigue el modo oscuro.
 * Un solo color de acción: `success` y `streak` son alias del primario. Sin canto: al presionar,
 * escala 0,97 y −8 % de brillo (100 ms al bajar, 150 ms al soltar).
 */
type VariantStyle = { bg: string; fg: string; border?: string };

const primary: VariantStyle = { bg: 'var(--color-brand-solid)', fg: 'var(--color-text-on-solid)' };
const white: VariantStyle = { bg: 'var(--color-surface)', fg: 'var(--color-text-label)', border: '1px solid var(--color-border-button)' };

const variantStyles: Record<ButtonVariant, VariantStyle> = {
  primary,
  success: primary,
  streak: primary,
  danger: { bg: 'var(--color-danger-solid)', fg: 'var(--color-text-on-solid)' },
  secondary: white,
  ghost: white,
};

const minHeightBySize: Record<ButtonSize, number> = { sm: 44, md: 48, lg: 52 };
const paddingXBySize: Record<ButtonSize, number> = { sm: spacing[4], md: spacing[5], lg: spacing[6] };
const fontSizeBySize: Record<ButtonSize, number> = { sm: 14, md: fontSize.base, lg: fontSize.base };
const loaderSizeBySize: Record<ButtonSize, number> = { sm: 14, md: 16, lg: 18 };

/* Keyframes injected once for loading indicator (works without app globals.css). */
if (typeof document !== 'undefined' && !document.getElementById('helu-ui-btn-spin-kf')) {
  const el = document.createElement('style');
  el.id = 'helu-ui-btn-spin-kf';
  el.textContent = '@keyframes helu-ui-btn-spin{to{transform:rotate(360deg)}}';
  document.head.appendChild(el);
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  loadingLabel,
  icon,
  iconPosition = 'start',
  accessibilityLabel,
  onPress,
  type = 'button',
  form,
}: ButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const isDisabled = disabled || loading;
  const v = variantStyles[variant];
  const down = pressed && !isDisabled;
  const shade = isDisabled ? 1 : down ? 0.92 : hovered ? 0.96 : 1;

  return (
    <button
      type={type}
      form={form}
      onClick={onPress}
      disabled={isDisabled}
      aria-label={accessibilityLabel}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing[2],
        width: fullWidth ? '100%' : undefined,
        minHeight: minHeightBySize[size],
        padding: `0 ${paddingXBySize[size]}px`,
        background: v.bg,
        color: v.fg,
        border: v.border ?? 'none',
        borderRadius: size === 'sm' ? radii.md : radii.button,
        transform: down ? `scale(${motion.pressScale})` : undefined,
        filter: shade < 1 ? `brightness(${shade})` : undefined,
        fontSize: fontSizeBySize[size],
        fontWeight: fontWeight.semibold,
        fontFamily: fontFamily.body,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.5 : 1,
        transition: `transform ${down ? motion.instant : motion.fast}ms, filter ${motion.fast}ms, opacity ${motion.fast}ms`,
        boxSizing: 'border-box',
      }}
    >
      {loading ? (
        <Loader2
          size={loaderSizeBySize[size]}
          strokeWidth={2.5}
          aria-hidden
          style={{ color: v.fg, animation: 'helu-ui-btn-spin 0.65s linear infinite' }}
        />
      ) : iconPosition === 'start' ? (
        icon
      ) : null}
      {loading && loadingLabel ? loadingLabel : children}
      {!loading && iconPosition === 'end' ? icon : null}
    </button>
  );
}
