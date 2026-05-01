export type ContactItem = {
  label: string;
  value: string;
  primary: boolean;
};

export type Contact = {
  id: number;
  firstName: string;
  lastName?: string;
  title?: string;
  company?: string;
  jobTitle?: string;
  notes?: string;
  profilePictureUrl?: string;
  birthday?: string;
  favorite: boolean;
  emailAddresses: ContactItem[];
  phoneNumbers: ContactItem[];
};

export type PagedContacts = {
  contacts: Contact[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
};
