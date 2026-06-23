import React, {
  useState,
} from 'react';

import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

const AddTodo = ({ onAdd }) => {
  const [text, setText] =
    useState('');

  const handleAdd = () => {
    if (!text.trim()) {
      return;
    }

    onAdd(text.trim());

    setText('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Add a new task..."
        placeholderTextColor="#9CA3AF"
        value={text}
        onChangeText={setText}
        style={styles.input}
        returnKeyType="done"
        onSubmitEditing={
          handleAdd
        }
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAdd}
        activeOpacity={0.8}>
        <Text style={styles.addText}>
          Add
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(AddTodo);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 6,
    marginBottom: 15,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,

    elevation: 4,
  },

  input: {
    flex: 1,
    height: 52,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#111827',
  },

  addButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 22,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  addText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});