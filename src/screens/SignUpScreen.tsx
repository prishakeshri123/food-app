import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import AuthOtpForm from "../components/AuthOtpForm";
import BrandHeader from "../components/BrandHeader";
import { useAuthStore } from "../store/authStore";
import { theme } from "../theme/theme";

export default function SignUpScreen({ navigation }: any) {
  const login = useAuthStore((state) => state.login);

  return (
    <View style={styles.container}>
      <BrandHeader />

      <View style={styles.hero}>
        <Text style={styles.eyebrow}>Join Desi Haat</Text>
        <Text style={styles.title}>Create your account</Text>
        <Text style={styles.subtitle}>
          Sign up with your mobile number and mock OTP verification.
        </Text>
      </View>

      <AuthOtpForm
        mode="signup"
        onVerified={(payload) => {
          login(payload);
          navigation.replace("Home");
        }}
      />

      <TouchableOpacity
        style={styles.switchButton}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.switchText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.page,
    backgroundColor: theme.colors.background,
  },
  hero: {
    paddingVertical: 28,
  },
  eyebrow: {
    marginBottom: 8,
    fontSize: 13,
    fontWeight: "bold",
    textTransform: "uppercase",
    color: theme.colors.primary,
  },
  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: theme.colors.text,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: theme.colors.muted,
  },
  switchButton: {
    alignItems: "center",
    marginTop: 20,
  },
  switchText: {
    fontSize: 15,
    fontWeight: "bold",
    color: theme.colors.primary,
  },
});
