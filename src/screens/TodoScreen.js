import React, {
  useEffect,
  useCallback,
  useMemo,
  useState,
} from 'react';

import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Modal,
  TextInput

} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';

import AddTodo from '../components/AddTodo';
import TodoItem from '../components/TodoItem';
import ProgressTracker from '../components/ProgressTracker';

import {
  addTodo,
  deleteTodo,
  toggleTodo,
  undoDelete,
  setTodos,
  editTodo
} from '../redux/todoSlice';

import {
  saveTodos,
  loadTodos,
} from '../utils/storage';

const TodoScreen = () => {
  const dispatch = useDispatch();

  const { todos } = useSelector(
    state => state.todo,
  );

  const [modalVisible, setModalVisible] =
    useState(false);

  const [editText, setEditText] =
    useState('');

  const [selectedTodoId, setSelectedTodoId] =
    useState(null);


  useEffect(() => {
    const getTodos = async () => {
      const data = await loadTodos();
      dispatch(setTodos(data));
    };

    getTodos();
  }, [dispatch]);

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);


  const handleAdd = useCallback(
    title => {
      const isDuplicate = todos.some(
        item =>
          item.title.toLowerCase() ===
          title.toLowerCase(),
      );

      if (isDuplicate) {
        return;
      }

      const newTodo = {
        id: Date.now().toString(),
        title,
        completed: false,
      };

      dispatch(addTodo(newTodo));
    },
    [dispatch, todos],
  );

  const completedCount = useMemo(
    () =>
      todos.filter(
        item => item.completed,
      ).length,
    [todos],
  );

  const handleEdit = useCallback(
    (id, title) => {
      setSelectedTodoId(id);
      setEditText(title);
      setModalVisible(true);
    },
    [],
  );
  const handleSaveEdit = useCallback(() => {
    if (!editText.trim()) {
      return;
    }

    dispatch(
      editTodo({
        id: selectedTodoId,
        title: editText.trim(),
      }),
    );

    setModalVisible(false);
    setEditText('');
    setSelectedTodoId(null);
  }, [
    dispatch,
    editText,
    selectedTodoId,
  ]);

  const pendingCount =
    todos.length - completedCount;

  const renderItem = useCallback(
    ({ item }) => (
      <TodoItem
        item={item}
        onDelete={id =>
          dispatch(deleteTodo(id))
        }
        onToggle={id =>
          dispatch(toggleTodo(id))
        }
        onEdit={handleEdit}
      />
    ),
    [dispatch, handleEdit],
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
      />

      <Text style={styles.heading}>
        Todo Tracker
      </Text>

      <Text style={{
        fontSize: 14,
        color: '#6B7280',
        marginTop: 5,
        marginBottom: 20,
      }}>
        Manage your daily tasks
      </Text>

      <AddTodo onAdd={handleAdd} />

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text
            style={styles.statNumber}>
            {todos.length}
          </Text>

          <Text style={styles.statLabel}>
            Total
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text
            style={[
              styles.statNumber,
              { color: '#16A34A' },
            ]}>
            {completedCount}
          </Text>

          <Text style={styles.statLabel}>
            Completed
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text
            style={[
              styles.statNumber,
              { color: '#DC2626' },
            ]}>
            {pendingCount}
          </Text>

          <Text style={styles.statLabel}>
            Pending
          </Text>
        </View>
      </View>

      <View style={styles.progressBox}>
        <ProgressTracker
          completed={completedCount}
          total={todos.length}
        />

        <Text style={styles.progressText}>
          {completedCount} of{' '}
          {todos.length} tasks completed
        </Text>
      </View>

      <FlatList
        data={todos}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={
          false
        }
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews
        ListEmptyComponent={() => (
          <View
            style={styles.emptyContainer}>

            <Text
              style={styles.emptyTitle}>
              No Todos Found
            </Text>

            <Text
              style={styles.emptyText}>
              Add your first task and
              stay productive.
            </Text>
          </View>
        )}
      />


      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() =>
          setModalVisible(false)
        }>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            backgroundColor:
              'rgba(0,0,0,0.5)',
            padding: 20,
          }}>
          <View
            style={{
              backgroundColor: '#fff',
              borderRadius: 20,
              padding: 20,
            }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '700',
                marginBottom: 15,
              }}>
              Edit Todo
            </Text>

            <TextInput
              value={editText}
              onChangeText={setEditText}
              placeholder="Enter task"
              style={{
                borderWidth: 1,
                borderColor: '#D1D5DB',
                borderRadius: 12,
                paddingHorizontal: 15,
                height: 50,
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                marginTop: 20,
              }}>
              <TouchableOpacity
                onPress={() =>
                  setModalVisible(false)
                }
                style={{
                  flex: 1,
                  backgroundColor: '#E5E7EB',
                  padding: 14,
                  borderRadius: 12,
                  alignItems: 'center',
                  marginRight: 10,
                }}>
                <Text>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleSaveEdit}
                style={{
                  flex: 1,
                  backgroundColor: '#2563EB',
                  padding: 14,
                  borderRadius: 12,
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    color: '#fff',
                    fontWeight: '700',
                  }}>
                  Save
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <TouchableOpacity
        style={styles.undoButton}
        onPress={() =>
          dispatch(undoDelete())
        }>
        <Text style={styles.undoText}>
          Undo Delete
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 20,
    paddingTop: 50,
  },

  heading: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
  },


  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    marginHorizontal: 4,
    borderRadius: 16,
    padding: 15,
    alignItems: 'center',
    elevation: 3,
  },

  statNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2563EB',
  },

  statLabel: {
    marginTop: 5,
    color: '#6B7280',
    fontSize: 12,
  },

  progressBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    elevation: 3,
  },

  progressText: {
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '600',
    color: '#2563EB',
  },

  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },

  emptyEmoji: {
    fontSize: 60,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 10,
  },

  emptyText: {
    color: '#6B7280',
    marginTop: 5,
    textAlign: 'center',
  },

  undoButton: {
    position: 'absolute',
    bottom: 55,
    left: 20,
    right: 20,
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 5,
  },

  undoText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});