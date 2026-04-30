import { useMemo, useState } from "react";
import { Mail, Phone, Search, Star, Trash2, UserRoundPlus } from "lucide-react";

type Contact = {
  id: number;
  firstName: string;
  lastName: string;
  company?: string;
  jobTitle?: string;
  emails: Array<{ label: string; value: string }>;
  phones: Array<{ label: string; value: string }>;
  isFavorite?: boolean;
};

const CONTACTS: Contact[] = [
  {
    id: 1,
    firstName: "John",
    lastName: "Smith",
    company: "Acme Corp",
    jobTitle: "Senior Engineer",
    emails: [
      { label: "WORK", value: "john@acme.com" },
      { label: "PERSONAL", value: "john.smith@gmail.com" },
    ],
    phones: [{ label: "WORK", value: "+1 530-957-6934" }],
    isFavorite: true,
  },
  {
    id: 2,
    firstName: "Maya",
    lastName: "Patel",
    company: "Nexa Studio",
    jobTitle: "Product Designer",
    emails: [{ label: "WORK", value: "maya@nexa.studio" }],
    phones: [{ label: "MOBILE", value: "+44 7700 900123" }],
  },
  {
    id: 3,
    firstName: "Aditya",
    lastName: "Sharma",
    company: "Vertex Systems",
    jobTitle: "Tech Lead",
    emails: [{ label: "WORK", value: "aditya@vertex.io" }],
    phones: [{ label: "MOBILE", value: "+91 98765 43210" }],
  },
];

function initials(firstName: string, lastName: string) {
  return `${firstName[0] ?? ""}${lastName[0] ?? ""}`.toUpperCase();
}

export default function ContactsPage() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(CONTACTS[0]?.id ?? null);

  const filteredContacts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return CONTACTS;
    return CONTACTS.filter((contact) => {
      const fullName = `${contact.firstName} ${contact.lastName}`.toLowerCase();
      const company = contact.company?.toLowerCase() ?? "";
      const email = contact.emails.some((item) => item.value.toLowerCase().includes(normalized));
      const phone = contact.phones.some((item) => item.value.toLowerCase().includes(normalized));
      return (
        fullName.includes(normalized) ||
        company.includes(normalized) ||
        email ||
        phone
      );
    });
  }, [query]);

  const selectedContact = filteredContacts.find((item) => item.id === selectedId) ?? null;

  return (
    <section className="contacts-page">
      <div className="contacts-list-panel">
        <header className="contacts-list-header">
          <div>
            <h2 className="page-title contacts-title">Contacts</h2>
            <p className="contacts-count">{filteredContacts.length} total</p>
          </div>
          <button type="button" className="btn-primary">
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
                    {contact.isFavorite ? <Star size={14} className="contact-star" fill="currentColor" /> : null}
                  </div>
                  <p className="contact-meta">{contact.company ?? "No company"}{contact.jobTitle ? `, ${contact.jobTitle}` : ""}</p>
                  <p className="contact-meta mono">{contact.emails[0]?.value}</p>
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
              {selectedContact.phones.map((phone) => (
                <div key={phone.value} className="detail-row">
                  <Phone size={16} />
                  <span className="mono">{phone.value}</span>
                  <span className="tag">{phone.label}</span>
                </div>
              ))}
              {selectedContact.emails.map((email) => (
                <div key={email.value} className="detail-row">
                  <Mail size={16} />
                  <span className="mono">{email.value}</span>
                  <span className="tag">{email.label}</span>
                </div>
              ))}
            </div>

            <div className="detail-actions">
              <button type="button" className="btn-primary">Edit Contact</button>
              <button type="button" className="btn-danger-text">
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
    </section>
  );
}
