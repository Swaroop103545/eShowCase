import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { updateProfile, logout } from "../store/authSlice";
import { COLORS } from "../helpers/colors";
import { scale } from "../helpers/scale";
import { Header, CustomModal } from "../components";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const ProfileScreen = ({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<"success" | "error" | "info">("success");
  const [modalTitle, setModalTitle] = useState("");
  const [modalMessage, setModalMessage] = useState("");

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      setModalType("error");
      setModalTitle("Error");
      setModalMessage("Name and Email cannot be empty.");
      setModalVisible(true);
      return;
    }

    dispatch(updateProfile({ name, email }));
    setEditMode(false);

    setModalType("success");
    setModalTitle("Profile Updated");
    setModalMessage("Your profile has been updated successfully.");
    setModalVisible(true);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigation.reset({
      index: 0,
      routes: [{ name: "SignIn" }],
    });

  };

  const stats = [
    {
      id: 1,
      title: "Orders",
      icon: <MaterialIcons name="shopping-bag" size={scale(24)} color={COLORS.primary} />,
      count: 12,
    },
    {
      id: 2,
      title: "Favorites",
      icon: <Ionicons name="heart" size={scale(24)} color={COLORS.primary} />,
      count: 8,
    },
    {
      id: 3,
      title: "Notifications",
      icon: <Ionicons name="notifications" size={scale(24)} color={COLORS.primary} />,
      count: 3,
    },
  ];

  return (
    <SafeAreaView>
      <Header
        title="Profile"
        isBack
        rightButtons={[
          {
            icon: "notifications",
            onPress: () => console.log("Notofication Pressed"),
            color: COLORS.primary,
          },
        ]}
        customStyles={{
          height: scale(80),
        }}
      />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.profilePicContainer}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            style={styles.profilePic}
          />
          <TouchableOpacity style={styles.editPicBtn}>
            <Ionicons name="camera" size={scale(20)} color={COLORS.background} />
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Name</Text>
          {editMode ? (
            <TextInput value={name} onChangeText={setName} style={styles.input} />
          ) : (
            <Text style={styles.value}>{user?.name}</Text>
          )}

          <Text style={styles.label}>Email</Text>
          {editMode ? (
            <TextInput value={email} onChangeText={setEmail} style={styles.input} />
          ) : (
            <Text style={styles.value}>{user?.email}</Text>
          )}

          <TouchableOpacity
            style={[
              styles.button,
              { backgroundColor: editMode ? COLORS.primary : COLORS.secondary },
            ]}
            onPress={editMode ? handleSave : () => setEditMode(true)}
          >
            <Text style={styles.buttonText}>
              {editMode ? "Save" : "Edit Info"}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          {stats.map((item) => (
            <TouchableOpacity key={item.id} style={styles.statCard}>
              <View style={styles.statIcon}>{item.icon}</View>
              <Text style={styles.statCount}>{item.count}</Text>
              <Text style={styles.statTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: COLORS.error, marginTop: scale(24) }]}
          onPress={handleLogout}
        >
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>

        <CustomModal
          visible={modalVisible}
          type={modalType}
          title={modalTitle}
          message={modalMessage}
          onClose={() => setModalVisible(false)}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: scale(16),
    backgroundColor: COLORS.background,
  },
  profilePicContainer: {
    alignSelf: "center",
    marginVertical: scale(24),
  },
  profilePic: {
    width: scale(120),
    height: scale(120),
    borderRadius: scale(60),
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  editPicBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    padding: scale(8),
    borderRadius: scale(20),
    borderWidth: 1,
    borderColor: COLORS.background,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: scale(16),
    padding: scale(16),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: scale(12),
    color: COLORS.textSecondary,
    marginTop: scale(12),
  },
  value: {
    fontSize: scale(16),
    fontWeight: "600",
    color: COLORS.text,
    marginTop: scale(4),
  },
  input: {
    fontSize: scale(16),
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: scale(4),
    marginTop: scale(4),
    color: COLORS.text,
  },
  button: {
    paddingVertical: scale(12),
    borderRadius: scale(12),
    alignItems: "center",
    marginTop: scale(24),
  },
  buttonText: {
    color: COLORS.background,
    fontWeight: "700",
    fontSize: scale(16),
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: scale(24),
  },
  statCard: {
    flex: 1,
    alignItems: "center",
    backgroundColor: COLORS.surface,
    padding: scale(16),
    marginHorizontal: scale(4),
    borderRadius: scale(16),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  statIcon: {
    marginBottom: scale(8),
  },
  statCount: {
    fontSize: scale(18),
    fontWeight: "700",
    color: COLORS.text,
  },
  statTitle: {
    fontSize: scale(12),
    color: COLORS.textSecondary,
    marginTop: scale(4),
  },
});

export default ProfileScreen;
