
import type {
  TextInputProps,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';

export interface InputProps extends Omit<
  TextInputProps,
  'style'
> {
  label?: string;
  error?: string;
  helperText?: string;

  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;

  fullWidth?: boolean;
}
