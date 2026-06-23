import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const TodoItem = ({
  item,
  onDelete,
  onToggle,
  onEdit
}) => {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={[
          styles.checkbox,
          item.completed &&
            styles.checkboxActive,
        ]}
        onPress={() => onToggle(item.id)}>
        {item.completed && (
          <View style={styles.innerDot} />
        )}
      </TouchableOpacity>

      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            item.completed &&
              styles.completedTitle,
          ]}>
          {item.title}
        </Text>

        <Text
          style={[
            styles.status,
            item.completed
              ? styles.completedStatus
              : styles.pendingStatus,
          ]}>
          {item.completed
            ? 'Completed'
            : 'Pending'}
        </Text>
      </View>

<TouchableOpacity
  style={styles.editButton}
  onPress={() =>
    onEdit(item.id, item.title)
  }>
  <Text style={styles.editText}>
    Edit
  </Text>
</TouchableOpacity>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => onDelete(item.id)}>
        <Text style={styles.actionText}>
          Delete
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(TodoItem);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 5,

    elevation: 4,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  checkboxActive: {
    borderColor: '#2563EB',
  },

  innerDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2563EB',
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },

  completedTitle: {
    textDecorationLine: 'line-through',
    color: '#9CA3AF',
  },

  status: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
  },

  completedStatus: {
    color: '#16A34A',
  },

  pendingStatus: {
    color: '#F59E0B',
  },
editButton: {
  backgroundColor: '#DBEAFE',
  paddingHorizontal: 14,
  paddingVertical: 8,
  borderRadius: 10,
  marginRight: 8,
},

editText: {
  color: '#2563EB',
  fontSize: 13,
  fontWeight: '700',
},
  actionButton: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },

  actionText: {
    color: '#DC2626',
    fontSize: 13,
    fontWeight: '700',
  },
});