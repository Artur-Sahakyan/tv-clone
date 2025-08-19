// Removed remote logging. Keep a no-op console-based logger to avoid breaking imports.
export const elasticLog = ({ json, type }) => {
  if (type && json) {
    console.debug("log:", { type, json });
  }
};
