/**
 * finn
 * AmountInput.tsx
 * created: 20/10/2025
 * Fuad Mohd. Firoz
 *
 * @format
 */

import { formatAmount, parseAmount } from "@/utils/formatAmount";
import { useState } from "react";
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
  value?: number;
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
  const inputClass = ["flex-1 text", inputClassName].filter(Boolean).join(" ");

  const [inputValue, setInputValue] = useState<string>(() =>
    formatAmount(props.value ?? 0),
  );

  const onChangeText = (text: string) => {
    setInputValue(text);
    if (props.onChangeText) {
      props.onChangeText(text);
    }
  };

  const onFocus = (e: FocusEvent) => {
    setInputValue((value) => parseAmount(value).toString());
    if (props.onFocus) {
      props.onFocus(e);
    }
  };

  const onBlur = (e: BlurEvent) => {
    setInputValue((value) => formatAmount(Number(value)));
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
        value={inputValue}
        keyboardType="decimal-pad"
        textAlign="right"
        clearTextOnFocus={Number(inputValue) === 0}
      />
    </View>
  );
}
