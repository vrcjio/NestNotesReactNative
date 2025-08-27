import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AntDesign from "react-native-vector-icons/AntDesign";
import Entypo from "react-native-vector-icons/Entypo";
import { useGlobalContext } from "../API's/GlabalContext";
import { Snackbar } from "react-native-paper";

const screenWidth = Dimensions.get("window").width;
const numOfColumns = 2;
const itemMargin = 10;
const itemWidth =
  (screenWidth - itemMargin * (numOfColumns + 1)) / numOfColumns;

function HomeScreen({ navigation }) {
  const {
    data: { notes, removeNote, searchNoteById, loadData },
  } = useGlobalContext();
  const [showSnackbar, setShowSnackbar] = React.useState(false);
  const [tempNotes, setTempNotes] = React.useState(notes);
  const deleteTimer = React.useRef(null);
  const penddingDeleteNote = React.useRef(null);

  const deleteNotes = (id) => {
    const noteDelete = searchNoteById(id);
    if (!noteDelete) return;

    // setTempNotes(leftNotes);
    setTempNotes((prev) => prev.filter((n) => n.id !== id));

    //store the note temprary
    penddingDeleteNote.current = noteDelete;
    setShowSnackbar(true);

    deleteTimer.current = setTimeout(() => {
      if (penddingDeleteNote.current) {
        removeNote(penddingDeleteNote.current.id);
        penddingDeleteNote.current = null;
        setShowSnackbar(false);
      }
    }, 3000);
  };

  const getRemoveNote = () => {
    if (deleteTimer.current) clearTimeout(deleteTimer.current);
    if (penddingDeleteNote.current) {
      setTempNotes(notes);
      penddingDeleteNote.current = null;
    }
  };

  const sortText = (text, limit = 50, suffix = "...") => {
    return text.length > limit ? text.slice(0, limit).trim() + suffix : text;
  };

  React.useEffect(() => {
    console.log(notes);
    setTempNotes(notes);
  }, [notes]);

  React.useEffect(() => {
    const fetchData = async () => {
      await loadData();
    };
    fetchData();
  }, []);

  const renderItem = ({ item }) => {
    return (
      <View style={styles.itemContainer}>
        <View style={styles.moreBtns}>
          <TouchableOpacity onPress={() => deleteNotes(item.id)}>
            <Entypo name="trash" color="#fc7373ff" size={18} />
          </TouchableOpacity>
        </View>

        <View style={styles.cardBtn}>
          <TouchableOpacity
            style={{ flex: 1, paddingEnd: 24 }}
            onPress={() => {
              navigation.navigate("Add Note", { mode: "edit", id: item.id });
            }}
          >
            <Text
              style={styles.itemText}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {sortText(item.title, 20, "...")}
            </Text>
            <Text
              style={[styles.itemText, { fontSize: 12, fontWeight: "400" }]}
              numberOfLines={3}
              ellipsizeMode="tail"
            >
              {sortText(item.description, 40, "...")}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={tempNotes}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={numOfColumns}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.row}
      />
      <TouchableOpacity
        style={styles.profileBtn}
        onPress={() =>
          navigation.navigate("Add Note", { mode: "new", id: null })
        }
      >
        <AntDesign name="addfile" color="#aaa" size={24} />
      </TouchableOpacity>
      <Snackbar
        visible={showSnackbar}
        action={{ label: "Undo", onPress: getRemoveNote }}
        onDismiss={() => setShowSnackbar(false)}
      >
        Note removed
      </Snackbar>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eee",
  },

  profileBtn: {
    backgroundColor: "#fff9c0ff",
    padding: 5,
    margin: itemMargin,
    borderRadius: "100%",
    width: 52,
    height: 53,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5, //For Android
    //IOS settings.
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    shadowOffset: { width: 0, height: 2 },
  },

  listContent: {
    padding: itemMargin,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: itemMargin,
  },
  itemContainer: {
    backgroundColor: "#fff9c0ff",
    width: itemWidth,
    height: "140",
    padding: 0,
    borderRadius: 8,
    paddingVertical: 0,
    marginVertical: 0,
  },
  cardBtn: {
    flex: 1,
  },
  itemText: {
    fontWeight: "bold",
    paddingHorizontal: 10,
    paddingVertical: 1,
    flex: 1,
    fontSize: 14,
  },
  moreBtns: {
    padding: 5,
    position: "absolute",
    right: 0,
    zIndex: 1,
  },
});

export default HomeScreen;
