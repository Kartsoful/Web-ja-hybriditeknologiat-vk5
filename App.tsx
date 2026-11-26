import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Row from "./components/Row";
import { useTask } from "./hooks/useTask";
import { Task } from "./reducers/TaskReducer";

export default function App() {
  const { taskListFromUseTask, addTodo, handlePress, deleteTodo } = useTask();
  const [input, setInput] = useState<string>("");

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Text style={styles.title}>Todo list</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            onSubmitEditing={() => addTodo(input)}
            placeholder="Add a new task"
          />
          <Button
            title="Add"
            onPress={() => {
              addTodo(input);
            }}
          />
        </View>
      </View>
      <FlatList
        data={taskListFromUseTask}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Row 
          item={item} 
          onPress={handlePress} 
          onDelete={deleteTodo}
          />
        )}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "stretch",
    marginTop: 50,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    alignSelf: "center",
  },
  input: {
    flex: 1,
    borderColor: "#c1c0c0",
    borderWidth: 2,
    borderRadius: 8,
    padding: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    padding: 8,
  },
});
