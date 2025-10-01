import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  SectionList,
} from "react-native";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { updateProfile, logout } from "../store/authSlice";
import { COLORS } from "../helpers/colors";
import { scale } from "../helpers/scale";
import { Header, CustomModal, CustomCard } from "../components";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { TYPO } from "../helpers/typography";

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

  const ProfileData = [
    {
      title: 'Preferences',
      data: [
        { id: '1', title: 'Currency', subTitle: 'INR', icon: 'currency-rupee' },
        { id: '2', title: 'Appearance', subTitle: 'Dark', icon: 'brightness-7' },
      ],
    },
    {
      title: 'Security',
      data: [
        { id: '3', title: 'Change Password', icon: 'security' },
      ],
    },
    {
      title: 'Data',
      data: [
        { id: '4', title: 'Export Data', subTitle: 'PDF', icon: 'file-pdf-box' },
      ],
    },
  ];
  

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: COLORS.background}}>
      <Header
        title="Profile"
        isHeader
        isBack
        // rightButtons={[
        //   {
        //     icon: "notifications",
        //     onPress: () => console.log("Notofication Pressed"),
        //     color: COLORS.primary,
        //   },
        // ]}
      />
      

      <ScrollView style={{paddingHorizontal: scale(14)}}>
        <View style={{flexDirection: 'row', alignItems: 'center', gap: scale(10)}}>
          <View>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            style={styles.profilePic}
          />
          </View>
          <View>
            <Text style={[TYPO.subheading, {color: COLORS.white, fontWeight: '800'}]}>Swaroop Prataparao</Text>
            <Text style={[TYPO.small, {color: COLORS.white}]}>swaroop@email.com</Text>
          </View>
        </View>

        <SectionList
          sections={ProfileData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CustomCard
              title={item.title}
              subTitle={item.subTitle}
              icon={item.icon}
              variant="profile"
            />
          )}
          renderSectionHeader={({ section: { title } }) => (
          <View style={{flexDirection: 'row', marginTop: scale(10), justifyContent: 'space-between', alignItems: 'center'}}>
            <Text
              style={[
                TYPO.subheading,
                {
                  paddingVertical: scale(8),
                  fontWeight: '700',
                  fontSize: TYPO.body.fontSize,
                  color: COLORS.surface,
                },
              ]}
              >
              {title}
            </Text>
          </View>
          )}
          contentContainerStyle={{ paddingHorizontal: scale(10) }}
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
  
  profilePic: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
});

export default ProfileScreen;
