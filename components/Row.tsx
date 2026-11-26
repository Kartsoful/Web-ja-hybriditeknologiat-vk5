import { Pressable, StyleSheet, Text, View } from "react-native";
import { Task } from "../types/Task";
import { Ionicons } from "@expo/vector-icons";

interface TodoItemProps {
  item: Task;
  onPress: (item: Task) => void;
  onDelete: (item: Task) => void;
}

export default function Row({ item, onPress, onDelete }: TodoItemProps) {
//   console.log("Row component:", item);

  return (
    <View style={styles.todoItem}>
      <Pressable style={styles.pressable} onPress={() => onPress(item)}>
        <Text
          style={
            item.completed
              ? styles.completedTodoText
              : styles.unCompletedTodoText
          }
        >
          {item.text}
        </Text>
      </Pressable>
      <Ionicons
      style={styles.trashIcon}
      name="trash-outline"
      size={24}
      color="red"
      onPress={() => onDelete(item)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f5f5f5",
    padding: 4,
    margin: 8,
    borderColor: "#c1c0c0",
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: "center",
  },
  unCompletedTodoText: {
    flex: 1,
    color: "black",
    fontSize: 16,
    marginLeft: 8,
  },
  completedTodoText: {
    flex: 1,
    color: "#808080",
    textDecorationLine: "line-through",
    textDecorationStyle: "solid",
    textDecorationColor: "#000",
    fontSize: 16,
    marginLeft: 8,
  },
  pressable: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  trashIcon: {
    marginRight: 8,
  },
});
