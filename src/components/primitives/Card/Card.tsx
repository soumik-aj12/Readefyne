import React, { memo } from 'react';
import {
  Pressable,
  View,
} from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

import { createCardStyles } from './Card.styles';
import { CardProps } from './Card.types';

export const Card = memo(function Card(props: CardProps) {
  const { theme } = useTheme();

  const {
    variant = 'filled',
    padding = 'md',
    fullWidth = false,
    children,
  } = props;

  const { styles, variants, paddings } =
    createCardStyles(theme);

  const cardStyle = [
    styles.base,
    variants[variant],
    paddings[padding],
    fullWidth && styles.fullWidth,
  ];

  if (props.pressable) {
    const {
      pressable,
      style,
      children,
      ...pressableProps
    } = props;

    return (
      <Pressable
        android_ripple={{
          color: '#FFFFFF10',
        }}
        style={({ pressed }) => {
          const userStyle =
            typeof style === 'function'
              ? style({ pressed })
              : style;

          return [
            cardStyle,
            pressed && styles.pressed,
            userStyle,
          ];
        }}
        {...pressableProps}
      >
        {children}
      </Pressable>
    );
  }

  const { style, ...viewProps } = props;

  return (
    <View
      style={[cardStyle, style]}
      {...viewProps}
    >
      {children}
    </View>
  );
});