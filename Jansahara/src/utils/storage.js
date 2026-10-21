const STORAGE_KEYS = {
  CONTACTS: "jansahara_trusted_contacts",
  COMPLAINTS: "jansahara_complaints",
};

function readData(key) {
  try {
    const storedData = localStorage.getItem(key);

    if (!storedData) {
      return [];
    }

    const parsedData = JSON.parse(storedData);

    return Array.isArray(parsedData) ? parsedData : [];
  } catch (error) {
    console.error(`Unable to read ${key}:`, error);
    return [];
  }
}

function writeData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Unable to save ${key}:`, error);
    return false;
  }
}

export function getTrustedContacts() {
  return readData(STORAGE_KEYS.CONTACTS);
}

export function saveTrustedContacts(contacts) {
  if (!Array.isArray(contacts)) {
    return false;
  }

  return writeData(STORAGE_KEYS.CONTACTS, contacts);
}

export function addTrustedContact(contact) {
  const contacts = getTrustedContacts();

  const newContact = {
    ...contact,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };

  const saved = saveTrustedContacts([...contacts, newContact]);

  return saved ? newContact : null;
}

export function updateTrustedContact(id, updates) {
  const contacts = getTrustedContacts();

  const updatedContacts = contacts.map((contact) =>
    contact.id === id
      ? { ...contact, ...updates, id: contact.id }
      : contact
  );

  return saveTrustedContacts(updatedContacts);
}

export function deleteTrustedContact(id) {
  const contacts = getTrustedContacts();

  const updatedContacts = contacts.filter(
    (contact) => contact.id !== id
  );

  return saveTrustedContacts(updatedContacts);
}

export function getComplaints() {
  return readData(STORAGE_KEYS.COMPLAINTS);
}

export function saveComplaints(complaints) {
  if (!Array.isArray(complaints)) {
    return false;
  }

  return writeData(STORAGE_KEYS.COMPLAINTS, complaints);
}

export function addComplaint(complaint) {
  const complaints = getComplaints();

  const newComplaint = {
    ...complaint,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "Saved locally",
  };

  const saved = saveComplaints([...complaints, newComplaint]);

  return saved ? newComplaint : null;
}

export function deleteComplaint(id) {
  const complaints = getComplaints();

  const updatedComplaints = complaints.filter(
    (complaint) => complaint.id !== id
  );

  return saveComplaints(updatedComplaints);
}