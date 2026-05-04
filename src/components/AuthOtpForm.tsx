import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { theme } from "../theme/theme";

type AuthOtpFormProps = {
  mode: "login" | "signup";
  onVerified: (payload: { name?: string; mobileNumber: string }) => void;
};

const MOCK_OTP = "1234";

export default function AuthOtpForm({ mode, onVerified }: AuthOtpFormProps) {
  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [otpDigits, setOtpDigits] = useState(["", "", "", ""]);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [error, setError] = useState("");
  const otpInputRefs = useRef<(TextInput | null)[]>([]);

  const canSendOtp =
    mobileNumber.trim().length === 10 &&
    (mode === "login" || name.trim().length > 0);
  const otp = otpDigits.join("");
  const canVerify = otp.length === 4;

  const handleSendOtp = () => {
    if (!canSendOtp) {
      setError(
        mode === "signup"
          ? "Enter your name and mobile number."
          : "Enter your mobile number.",
      );
      return;
    }

    setError("");
    setOtpDigits(["", "", "", ""]);
    setIsOtpSent(true);
    setTimeout(() => otpInputRefs.current[0]?.focus(), 100);
  };

  const handleVerify = () => {
    if (otp !== MOCK_OTP) {
      setError("Use mock OTP 1234 to continue.");
      return;
    }

    onVerified({
      name: mode === "signup" ? name.trim() : undefined,
      mobileNumber: mobileNumber.trim(),
    });
  };

  const handleOtpChange = (value: string, index: number) => {
    const nextValue = value.replace(/\D/g, "");

    if (nextValue.length > 1) {
      const pastedDigits = nextValue.slice(0, 4).split("");
      const nextDigits = ["", "", "", ""];

      pastedDigits.forEach((digit, digitIndex) => {
        nextDigits[digitIndex] = digit;
      });

      setOtpDigits(nextDigits);
      otpInputRefs.current[Math.min(pastedDigits.length, 3)]?.focus();
      return;
    }

    const nextDigits = [...otpDigits];
    nextDigits[index] = nextValue;
    setOtpDigits(nextDigits);

    if (nextValue && index < 3) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyPress = (key: string, index: number) => {
    if (key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.card}>
      {mode === "signup" && (
        <TextInput
          style={styles.input}
          placeholder="Full name"
          placeholderTextColor={theme.colors.muted}
          value={name}
          onChangeText={setName}
        />
      )}

      <View style={styles.mobileInputWrap}>
        <Text style={styles.countryCode}>+91</Text>
        <TextInput
          style={styles.mobileInput}
          keyboardType="phone-pad"
          placeholder="Mobile number"
          placeholderTextColor={theme.colors.muted}
          value={mobileNumber}
          onChangeText={(text) => {
            const numeric = text.replace(/\D/g, ""); // ✅ ONLY CHANGE
            setMobileNumber(numeric);
          }}
        />
      </View>

      {isOtpSent && (
        <View>
          <Text style={styles.otpHint}>Mock OTP sent. Use 1234.</Text>
          <View style={styles.otpRow}>
            {otpDigits.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => {
                  otpInputRefs.current[index] = ref;
                }}
                style={[styles.otpBox, digit && styles.activeOtpBox]}
                keyboardType="number-pad"
                maxLength={1}
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={({ nativeEvent }) =>
                  handleOtpKeyPress(nativeEvent.key, index)
                }
                textAlign="center"
                selectTextOnFocus
              />
            ))}
          </View>
        </View>
      )}

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity
        activeOpacity={0.85}
        style={[
          styles.primaryButton,
          !(isOtpSent ? canVerify : canSendOtp) && styles.disabledButton,
        ]}
        disabled={isOtpSent ? !canVerify : !canSendOtp}
        onPress={isOtpSent ? handleVerify : handleSendOtp}
      >
        <Text style={styles.primaryButtonText}>
          {isOtpSent ? "Verify OTP" : "Send OTP"}
        </Text>
        <Ionicons name="arrow-forward" size={18} color={theme.colors.surface} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.14,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: 14,
    fontSize: 16,
    color: theme.colors.text,
    backgroundColor: theme.colors.background,
    marginBottom: 12,
  },
  mobileInputWrap: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 52,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    marginBottom: 12,
  },
  countryCode: {
    paddingHorizontal: 14,
    fontSize: 16,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  mobileInput: {
    flex: 1,
    minHeight: 52,
    paddingRight: 14,
    fontSize: 16,
    color: theme.colors.text,
  },
  otpHint: {
    marginBottom: 10,
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.accent,
  },
  otpRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },
  otpBox: {
    flex: 1,
    height: 58,
    width: 10,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.background,
    fontSize: 22,
    fontWeight: "bold",
    color: theme.colors.text,
    textAlignVertical: "center",
    textAlign: "center",
  },
  activeOtpBox: {
    borderColor: theme.colors.primary,
    backgroundColor: theme.colors.primarySoft,
  },
  errorText: {
    marginBottom: 12,
    fontSize: 13,
    color: theme.colors.danger,
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: theme.radius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: theme.colors.primary,
  },
  disabledButton: {
    opacity: 0.55,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: theme.colors.surface,
  },
});
