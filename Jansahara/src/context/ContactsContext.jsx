import { createContext, useContext, useEffect, useState } from "react";

const ContactsContext = createContext();

export function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState(() => {
    try {
      const savedContacts = localStorage.getItem("jansahara-contacts");
      return savedContacts ? JSON.parse(savedContacts) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "jansahara-contacts",
        JSON.stringify(contacts)
      );
    } catch (error) {
      console.error("Unable to save trusted contacts:", error);
    }
  }, [contacts]);

  const addContact = (contact) => {
  setContacts((previous) => [
    ...previous,
    {
      ...contact,
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    },
  ]);
};

  const deleteContact = (id) => {
    setContacts((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  return (
    <ContactsContext.Provider
      value={{ contacts, addContact, deleteContact }}
    >
      {children}
    </ContactsContext.Provider>
  );
}

export function useContacts() {
  return useContext(ContactsContext);
}