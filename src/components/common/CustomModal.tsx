import React, { useEffect } from "react";
import { View, Text, StyleSheet, Modal, TouchableOpacity, Animated, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../helpers/colors";
import { scale } from "../../helpers/scale";

interface CustomModalProps {
  visible: boolean;
  type: "success" | "error" | "info";
  title: string;
  message: string;
  onClose: () => void;
}

const { height } = Dimensions.get("window");

const CustomModal: React.FC<CustomModalProps> = ({ visible, type, title, message, onClose }) => {
  const slideAnim = new Animated.Value(height);

  useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  const getIcon = () => {
    switch (type) {
      case "success":
        return <Ionicons name="checkmark-circle" size={scale(60)} color={COLORS.success} />;
      case "error":
        return <Ionicons name="close-circle" size={scale(60)} color={COLORS.error} />;
      case "info":
        return <Ionicons name="information-circle" size={scale(60)} color={COLORS.primary} />;
      default:
        return null;
    }
  };

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.iconContainer}>{getIcon()}</View>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Close</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: scale(16),
  },
  container: {
    width: "100%",
    backgroundColor: COLORS.background,
    borderRadius: scale(16),
    padding: scale(24),
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  iconContainer: {
    marginBottom: scale(16),
  },
  title: {
    fontSize: scale(20),
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: scale(8),
    textAlign: "center",
  },
  message: {
    fontSize: scale(14),
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: scale(24),
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: scale(12),
    paddingHorizontal: scale(32),
    borderRadius: scale(12),
  },
  buttonText: {
    color: COLORS.background,
    fontWeight: "700",
    fontSize: scale(16),
  },
});

export default CustomModal;
