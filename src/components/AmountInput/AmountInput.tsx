/**
 * finn
 * AmountInput.tsx
 * created: 20/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import { useRef } from "react";
import {
  BlurEvent,
  FocusEvent,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

export type AmountInputProps = TextInputProps & {
  inputClassName?: string;
  currencySymbol?: string;
};

export default function AmountInput({
  className,
  inputClassName,
  currencySymbol = "INR(₹)",
  ...props
}: AmountInputProps) {
  const baseClass = ["card flex-row items-center", className]
    .filter(Boolean)
    .join(" ");
  const inputClass = ["flex-1 text-right text", inputClassName]
    .filter(Boolean)
    .join(" ");

  const inputValue = useRef<string>(props.value);

  const onChangeText = (text: string) => {
    inputValue.current = text;
    if (props.onChangeText) {
      props.onChangeText(text);
    }
  };

  const onFocus = (e: FocusEvent) => {
    if (props.onFocus) {
      props.onFocus(e);
    }
  };

  const onBlur = (e: BlurEvent) => {
    if (props.onBlur) {
      props.onBlur(e);
    }
  };

  return (
    <View className={baseClass}>
      <Text className="text">{currencySymbol}</Text>
      <TextInput
        placeholder="0.00"
        {...props}
        className={inputClass}
        onChangeText={onChangeText}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    </View>
  );
}
