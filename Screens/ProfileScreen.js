import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Linking,
  ScrollView,
} from "react-native";

import AntDesign from "react-native-vector-icons/AntDesign";
import Fontisto from "react-native-vector-icons/Fontisto";

function ProfileScreen({ navigation }) {
  const userDetails = {
    name: "Vishnu Choudhary",
    bio: "I'm a Software Engineer with 1+ years of experience in building high-performance mobile and web applications. Skilled in React Native, Next.js, Node.js, Firebase, and C/C++, with a strong focus on user experience, clean architecture, and scalable solutions.",
    skills: [
      "React Native",
      "React.js",
      "Next.js",
      "Node.js",
      "Firebase",
      "JavaScript",
      "TypeScript",
      "C/C++",
      "REST APIs",
      "Git & GitHub",
    ],
    experience: "1+ years",
  };
  const handleOnLink = async (type) => {
    let appUrl = "";
    let fallbackUrl = "";

    switch (type) {
      case "linkedin":
        appUrl = "linkedin://in/vishnu-choudhary-949071274";
        fallbackUrl = "https://www.linkedin.com/in/vishnu-choudhary-949071274";
        break;
      case "github":
        fallbackUrl = "https://github.com/vrcjio";
        break;
      case "email":
        fallbackUrl = `mailto:vrcjio@gmail.com?subject=${encodeURIComponent(
          "Hello Vishnu"
        )}&body=${encodeURIComponent("I saw your profile on the app.")}`;
        break;
      default:
        fallbackUrl = type;
    }

    try {
      // Try opening appUrl first (if defined)
      if (appUrl) {
        const canOpen = await Linking.canOpenURL(appUrl);
        if (canOpen) {
          return Linking.openURL(appUrl);
        } else {
          console.log(`App URL not supported: ${appUrl}`);
        }
      }

      // Try fallback URL
      const canOpenFallback = await Linking.canOpenURL(fallbackUrl);
      if (canOpenFallback) {
        return Linking.openURL(fallbackUrl);
      } else {
        console.log(`Fallback URL not supported: ${fallbackUrl}`);
        Alert.alert(
          "Unable to open link",
          `It seems your device can't open this link. Try visiting manually:\n${fallbackUrl}`,
          [{ text: "OK" }]
        );
      }
    } catch (err) {
      console.log("An error occurred: ", err);
      Alert.alert("Error", "Something went wrong while opening the link.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.profileContainer}>
          <Image
            style={styles.profile}
            source={require("../assets/About.png")}
          />
          <Text style={styles.profileName}>{userDetails.name}</Text>
          <View style={{ flexDirection: "row", padding: 5 }}>
            <TouchableOpacity
              style={styles.socialLinks}
              onPress={() => handleOnLink("email")}
            >
              <Fontisto name="email" color="#f00" size={24} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialLinks}
              onPress={() => handleOnLink("linkedin")}
            >
              <AntDesign name="linkedin-square" size={24} color="#0077b5" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.socialLinks}
              onPress={() => handleOnLink("github")}
            >
              <AntDesign name="github" size={24} color="#000" />
            </TouchableOpacity>
          </View>
          <Text style={styles.experience}>
            {userDetails.experience} experience
          </Text>
        </View>
        <View style={styles.profileContainer}>
          <Text style={styles.bioText}>{userDetails.bio}</Text>
        </View>
        <View style={styles.skillsContainer}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <View style={styles.skillsWrapper}>
            {userDetails.skills.map((skill, index) => (
              <View key={index} style={styles.skillBadge}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },
  profileContainer: {
    alignItems: "center",
    marginVertical: 5,
  },
  profile: {
    borderRadius: 100,
    width: 200,
    height: 200,
    elevation: 6,
    borderColor: "#FFD700",
    borderStyle: "dotted",
    borderWidth: 2,
    //for ios
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  profileName: {
    marginTop: 12,
    fontSize: 22,
    fontWeight: "700",
    color: "#191970", // Gold text
    textAlign: "center",
    letterSpacing: 1.2,
    fontStyle: "italic", // Optional for a soft look
    textShadowColor: "#000",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  socialLinks: {
    marginHorizontal: 10,
  },
  experience: {
    color: "gray",
    fontStyle: "italic",
    fontSize: 12,
  },
  bioText: {
    textAlign: "justify",
    paddingHorizontal: 20,
    paddingVertical: 10,
    fontWeight: "400",
    fontFamily: "Times New Roman",
    fontStyle: "italic",
    fontSize: 14,
    lineHeight: 18,
    color: "#333333",
  },
  skillsContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
    width: "100%",
    justifyContent: "center",
    flex: 1,
    alignItems: "center",
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: "#191970", // Matches your name's text color
  },

  skillsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  skillBadge: {
    backgroundColor: "#e0f7fa",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    margin: 5,
    elevation: 2, // For Android shadow
    shadowColor: "#000", // For iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },

  skillText: {
    fontSize: 13,
    color: "#00796b",
    fontWeight: "500",
  },
});
export default ProfileScreen;
