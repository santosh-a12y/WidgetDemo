/**
 * Deep comparison of two arrays of objects
 */
export const hasDataChanged = (oldData, newData) => {
  if (!oldData || !newData) return true;
  if (oldData.length !== newData.length) return true;
  
  return JSON.stringify(oldData) !== JSON.stringify(newData);
};
