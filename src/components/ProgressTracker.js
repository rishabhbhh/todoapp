import React from 'react';
import * as Progress from 'react-native-progress';

const ProgressTracker = ({
  completed,
  total,
}) => {
  const progress =
    total === 0
      ? 0
      : completed / total;

  return (
    <Progress.Bar
      progress={progress}
      width={300}
    />
  );
};

export default ProgressTracker;