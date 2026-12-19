// Atom: pressable button. Props only; no data and no navigation.
import { Pressable, Text } from 'react-native'
import { s, colors } from '../../theme'

const TONES = {
  primary: colors.primary,
  secondary: colors.surface,
  destructive: colors.error,
  link: 'transparent',
}

export default function Button({ label, onPress, variant = 'primary', disabled = false, testID }) {
  const textColor =
    variant === 'secondary' || variant === 'link' ? colors.primary : colors.onPrimary
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[
        s.button,
        { backgroundColor: TONES[variant] },
        variant === 'secondary' ? s.buttonSecondary : null,
        variant === 'link' ? s.buttonLink : null,
        disabled ? { opacity: 0.5 } : null,
        { width: '100%', overflow: 'hidden' },
      ]}
    >
      <Text
        numberOfLines={1}
        ellipsizeMode="tail"
        adjustsFontSizeToFit
        minimumFontScale={0.78}
        style={[s.buttonText, { color: textColor, textAlign: 'center', width: '100%', paddingHorizontal: 4 }]}
      >
        {label}
      </Text>
    </Pressable>
  )
}
