import {
  Text as RNText,
  TextProps,
  StyleSheet,
} from 'react-native';

import { useTheme } from '@/hooks/useTheme';
import { typography } from 'android/app/theme';

type Variant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodySmall'
  | 'caption';

interface Props extends TextProps {
    variant? : Variant;
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false,
  },
});

export function Text({ variant ='body', style, ...props} :Props){
    const {theme} = useTheme();
    return (
    <RNText
        {...props}
        style = {[
            styles.base,
            typography[variant],
            {
                color: theme.colors.text,
            },
            style
        ]}
    />)
}