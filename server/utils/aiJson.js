const parseAiJson = (content, label = 'AI response') => {
  if (!content || typeof content !== 'string') {
    throw new Error(`${label} was empty`);
  }

  try {
    return JSON.parse(content);
  } catch (error) {
    const objectStart = content.indexOf('{');
    const objectEnd = content.lastIndexOf('}');
    if (objectStart !== -1 && objectEnd > objectStart) {
      return JSON.parse(content.slice(objectStart, objectEnd + 1));
    }

    const arrayStart = content.indexOf('[');
    const arrayEnd = content.lastIndexOf(']');
    if (arrayStart !== -1 && arrayEnd > arrayStart) {
      return JSON.parse(content.slice(arrayStart, arrayEnd + 1));
    }

    throw error;
  }
};

const requiredString = (value, fieldName) => {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`AI response is missing required field: ${fieldName}`);
  }

  return value.trim();
};

const stringArray = (value) => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => (typeof item === 'string' ? item.trim() : String(item || '').trim()))
    .filter(Boolean);
};

export { parseAiJson, requiredString, stringArray };
