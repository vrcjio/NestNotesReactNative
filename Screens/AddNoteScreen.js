import React from "react";

import {
  View,
  TextInput,
  StyleSheet,
  SafeAreaView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { useGlobalContext } from "../API's/GlabalContext";
import { useNavigation } from "@react-navigation/native";
import { Button } from "react-native-paper";

function AddNoteScreen({ route }) {
  const {
    data: { addNote, editNotes, searchNoteById },
  } = useGlobalContext();

  const { mode, id } = route.params || {};

  const [title, setTitle] = React.useState("");
  const [desc, setDesc] = React.useState("");

  const [keyboardHieght, setKeybaordHight] = React.useState(0);

  const navigation = useNavigation();

  React.useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      if (title.trim() !== "" || desc.trim() !== "") {
        mode === "new" ? addNote(title, desc) : editNotes(id, title, desc);
        console.log("save your node.");
      }
    });
    return unsubscribe;
  }, [title, desc]);

  React.useEffect(() => {
    if (mode !== "new") {
      const note = searchNoteById(id);
      if (note) {
        setTitle(note.title);
        setDesc(note.description);
      }
      console.log("notes is: ", note);
    }
    const subscription = Keyboard.addListener("keyboardDidShow", (e) => {
      setKeybaordHight(e?.endCoordinates?.height);
    });
    const unsubscription = Keyboard.addListener("keyboardDidHide", (e) => {
      setKeybaordHight(e?.endCoordinates?.height);
    });

    console.log("your mode is: ", mode, " id is : ", id);
    console.log(
      "type of  mode is: ",
      typeof mode,
      "type of id is : ",
      typeof id
    );
    return () => {
      subscription.remove();
      unsubscription.remove();
    };
  }, []);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.outerContainer}>
        <KeyboardAwareScrollView
          style={styles.container}
          // behavior={Platform.OS === "ios" ? "padding" : undefined}
          keyboardVerticalOffset={keyboardHieght}
          keyboardShouldPersistTaps="handled"
          extraScrollHeight={150}
          enableOnAndroid={true}
          enableAutomaticScroll={false}
          contentContainerStyle={{
            flex: 1,
            paddingBottom: keyboardHieght + 64,
          }}
        >
          <View style={styles.header}>
            <TextInput
              style={styles.titleStyle}
              placeholder="Tital"
              value={title}
              onChangeText={setTitle}
              placeholderTextColor="#555"
            />
          </View>
          <View style={styles.descStyle}>
            <TextInput
              style={styles.descInput}
              placeholder="Description"
              multiline={true}
              value={desc}
              onChangeText={setDesc}
              scrollEnabled={true}
              placeholderTextColor="#555"
            />
          </View>
        </KeyboardAwareScrollView>
        <View style={[styles.bootom, { bottom: keyboardHieght }]}>
          {(title.trim().length > 0 || desc.trim().length > 0) && (
            <Button
              mode="contained"
              icon="check"
              onPress={() => navigation.goBack()}
            >
              Save
            </Button>
          )}
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: "#f0f",
    marginBottom: 50,
  },
  container: {
    backgroundColor: "#fff9c0ff",
    flex: 1,
    padding: 6,
  },
  header: {
    height: 80,
  },
  titleStyle: {
    backgroundColor: "transparent",
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 10,
    fontSize: 18,
    fontWeight: "bold",
  },

  descStyle: {
    flex: 1,
  },
  descInput: {
    flexGrow: 1,
    backgroundColor: "transparent",
    width: "100%",
    padding: 10,
    textAlign: "left",
    textAlignVertical: "top",
  },
  bootom: {
    backgroundColor: "transparent",
    height: 64,
    position: "absolute",
    left: 0,
    right: 0, // optional: or transparent
    paddingHorizontal: 10,
    justifyContent: "center",
  },
});

export default AddNoteScreen;
