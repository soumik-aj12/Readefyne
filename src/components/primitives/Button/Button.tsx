import React, { forwardRef, memo } from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';
import { Text } from '@components/primitives/Text';

import {
  buttonSizeStyles,
  buttonVariantStyles,
  createButtonStyles,
} from './Button.styles';
import { ButtonProps } from './Button.types';

export const Button = memo(
  forwardRef<View, ButtonProps>(function Button(
    {
      variant = 'filled',
      size = 'md',
      loading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      style,
      ...props
    },
    ref,
  ) {
    const { theme } = useTheme();

    const styles = createButtonStyles(theme);

    const variants = buttonVariantStyles(theme);

    const sizes = buttonSizeStyles(theme);

    const textVariant =
      variant === 'filled'
        ? styles.filledText
        : variant === 'outlined'
        ? styles.outlinedText
        : variant === 'tonal'
        ? styles.tonalText
        : styles.textText;

    return (
      <Pressable
        ref={ref}
        accessibilityRole="button"
        accessibilityState={{
          disabled: !!disabled,
          busy: loading,
        }}
        disabled={disabled || loading}
        android_ripple={{
          color: '#FFFFFF22',
          borderless: false,
        }}
        style={state => {
          const userStyle = typeof style === 'function' ? style(state) : style;

          return [
            styles.base,
            variants[variant],
            sizes[size],
            fullWidth && styles.fullWidth,
            disabled && styles.disabled,
            state.pressed && { opacity: 0.9 },
            userStyle,
          ];
        }}
        {...props}
      >
        {loading ? (
          <ActivityIndicator
            color={
              variant === 'filled' ? theme.colors.white : theme.colors.primary
            }
          />
        ) : (
          <View style={styles.content}>
            {leftIcon}

            <Text variant="bodyLarge" style={textVariant}>
              {children}
            </Text>

            {rightIcon}
          </View>
        )}
      </Pressable>
    );
  }),
);
