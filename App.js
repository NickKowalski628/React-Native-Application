/*
  Nicholas Kowalski
  CEN 4360C
  23Nov2025
  To-Do List Application
  This is the main that allows the users to navigate between adding a task and clearing all current tasks. 
*/

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import { useTasks } from "./hooks";

const { Navigator, Screen } = createNativeStackNavigator();

export default function App() {
const { tasks, addTask, clearAllTasks, deleteTask } = useTasks();


  return (
    <NavigationContainer>
      <Navigator>
        <Screen name="Home">
          {props => <TaskList {...props} tasks={tasks} clearAllTasks={clearAllTasks} deleteTask={deleteTask} />}
        </Screen>
        <Screen name="Add Task">
          {props => <TaskForm {...props} onNewTask={addTask} />}
        </Screen>
      </Navigator>
    </NavigationContainer>
  );
}
