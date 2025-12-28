/*
  Nicholas Kowalski
  CEN 4360C
  23Nov2025
  To-Do List Application
  This hook manages the users tasks, allowing for adding, and clearing all tasks. 
*/

import { useState, useEffect } from 'react';
import { generate } from 'shortid';
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useTasks() {
    const [tasks, setTasks] = useState([]);


    const loadTasks = async () => {
        const taskData = await AsyncStorage.getItem("@TaskListStore:tasks");
        if (taskData) {
            const tasks = JSON.parse(taskData);
            setTasks(tasks);
        }
    };

    //loads tasks on first run
    useEffect(() => {
        if (tasks.length) return;
        loadTasks();
    }, []);

    //saves tasks whenever they change
    useEffect(() => {
        AsyncStorage.setItem("@TaskListStore:tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = task => {
        const newTask = { id: generate(), task, createdAt: new Date().toISOString() };
        setTasks([newTask, ...tasks]);
    };

    const clearAllTasks = () => {
        setTasks([]);
    }
    const sortedTasks = [...tasks].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt) );
    
    const deleteTask = (id) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    };

    return { tasks: sortedTasks, addTask, clearAllTasks, deleteTask };
}
