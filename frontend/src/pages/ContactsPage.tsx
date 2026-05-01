import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Mail, Phone, Search, Star, Trash2, UserRoundPlus } from "lucide-react";
import { createContact, deleteContact, getContacts, toggleFavorite } from "../api/contacts";

function initials(firstName: string, lastName?: string) {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
}

export default function ContactsPage() {
  const queryClient = useQueryClient();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const contactsQuery = useQuery({
    queryKey: ["contacts", page, query],
    queryFn: () => getContacts({ page, size: 10, search: query || undefined }),
  });

  const createMutation = useMutation({
    mutationFn: () =>
      createContact({
        firstName: "New",
        lastName: "Contact",
        company: "Nexus",
        jobTitle: "Add details",
        favorite: false,
        emailAddresses: [],
        phoneNumbers: [],
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });

  const favoriteMutation = useMutation({
    mutationFn: (id: number) => toggleFavorite(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["contacts"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteContact(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
      setSelectedId(null);
    },
  });

  const filteredContacts = contactsQuery.data?.contacts ?? [];

  useEffect(() => {
    setPage(0);
  }, [query]);

  useEffect(() => {
    if (!filteredContacts.length) {
      setSelectedId(null);
      return;
    }
    if (!filteredContacts.some((c) => c.id === selectedId)) {
      setSelectedId(filteredContacts[0].id);
    }
  }, [filteredContacts, selectedId]);

  const selectedContact = filteredContacts.find((item) => item.id === selectedId) ?? null;

  return (
    <section className="contacts-page">
      <div className="contacts-list-panel">
        <header className="contacts-list-header">
          <div>
            <h2 className="page-title contacts-title">Contacts</h2>
            <p className="contacts-count">{contactsQuery.data?.totalElements ?? 0} total</p>
          </div>
          <button type="button" className="btn-primary" onClick={() => createMutation.mutate()}>
            <UserRoundPlus size={16} />
            New
          </button>
        </header>

        <label className="search-bar" htmlFor="contact-search">
          <Search size={16} className="search-icon" />
          <input
            id="contact-search"
            className="search-input"
            placeholder="Search contacts..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <div className="contact-list-scroll">
          {contactsQuery.isLoading ? (
            <div className="empty-state">
              <p className="empty-state-title">Loading contacts...</p>
            </div>
          ) : null}
          {filteredContacts.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state-title">No results found</p>
              <p className="empty-state-text">Try searching by name, email, company, or phone number.</p>
            </div>
          ) : (
            filteredContacts.map((contact) => (
              <button
                key={contact.id}
                type="button"
                className={`contact-card ${selectedId === contact.id ? "active" : ""}`}
                onClick={() => setSelectedId(contact.id)}
              >
                <div className="contact-avatar">{initials(contact.firstName, contact.lastName)}</div>
                <div className="contact-copy">
                  <div className="contact-name-row">
                    <p className="contact-name">{contact.firstName} {contact.lastName}</p>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={(event) => {
                        event.stopPropagation();
                        favoriteMutation.mutate(contact.id);
                      }}
                    >
                      <Star
                        size={14}
                        className="contact-star"
                        fill={contact.favorite ? "currentColor" : "none"}
                      />
                    </button>
                  </div>
                  <p className="contact-meta">{contact.company ?? "No company"}{contact.jobTitle ? `, ${contact.jobTitle}` : ""}</p>
                  <p className="contact-meta mono">{contact.emailAddresses[0]?.value}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      <div className="contact-detail-panel">
        {selectedContact ? (
          <>
            <header className="detail-header">
              <div className="detail-avatar">
                {initials(selectedContact.firstName, selectedContact.lastName)}
              </div>
              <div>
                <h3 className="detail-name">
                  {selectedContact.firstName} {selectedContact.lastName}
                </h3>
                <p className="page-subtitle">
                  {selectedContact.jobTitle ?? "No title"}{selectedContact.company ? `, ${selectedContact.company}` : ""}
                </p>
              </div>
            </header>

            <div className="detail-section">
              <p className="detail-section-title">Contact Info</p>
              {selectedContact.phoneNumbers.map((phone) => (
                <div key={`${phone.label}-${phone.value}`} className="detail-row">
                  <Phone size={16} />
                  <span className="mono">{phone.value}</span>
                  <span className="tag">{phone.label}</span>
                </div>
              ))}
              {selectedContact.emailAddresses.map((email) => (
                <div key={`${email.label}-${email.value}`} className="detail-row">
                  <Mail size={16} />
                  <span className="mono">{email.value}</span>
                  <span className="tag">{email.label}</span>
                </div>
              ))}
            </div>

            <div className="detail-actions">
              <button type="button" className="btn-primary">Edit Contact</button>
              <button
                type="button"
                className="btn-danger-text"
                onClick={() => selectedContact && deleteMutation.mutate(selectedContact.id)}
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </>
        ) : (
          <div className="detail-empty">
            <p className="empty-state-title">Select a contact</p>
            <p className="empty-state-text">Choose a contact from the list to see details.</p>
          </div>
        )}
      </div>
      <div className="contacts-pagination">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
          disabled={page === 0}
        >
          Previous
        </button>
        <span className="page-indicator">
          Page {(contactsQuery.data?.currentPage ?? 0) + 1} of {Math.max(contactsQuery.data?.totalPages ?? 1, 1)}
        </span>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => setPage((prev) => prev + 1)}
          disabled={Boolean(contactsQuery.data && page + 1 >= contactsQuery.data.totalPages)}
        >
          Next
        </button>
      </div>
    </section>
  );
}
