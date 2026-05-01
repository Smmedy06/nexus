import { apiClient } from "./client";
import type { ApiResponse } from "../types/auth";
import type { Contact, PagedContacts } from "../types/contact";

export type ContactPayload = {
  firstName: string;
  lastName?: string;
  title?: string;
  company?: string;
  jobTitle?: string;
  notes?: string;
  profilePictureUrl?: string;
  birthday?: string;
  favorite: boolean;
  emailAddresses: Array<{ label: string; value: string; primary: boolean }>;
  phoneNumbers: Array<{ label: string; value: string; primary: boolean }>;
};

export async function getContacts(params: { page: number; size: number; search?: string; favorite?: boolean }) {
  const response = await apiClient.get<ApiResponse<PagedContacts>>("/contacts", { params });
  return response.data.data;
}

export async function createContact(payload: ContactPayload) {
  const response = await apiClient.post<ApiResponse<Contact>>("/contacts", payload);
  return response.data.data;
}

export async function updateContact(id: number, payload: ContactPayload) {
  const response = await apiClient.put<ApiResponse<Contact>>(`/contacts/${id}`, payload);
  return response.data.data;
}

export async function deleteContact(id: number) {
  await apiClient.delete(`/contacts/${id}`);
}

export async function toggleFavorite(id: number) {
  const response = await apiClient.patch<ApiResponse<Contact>>(`/contacts/${id}/favorite`);
  return response.data.data;
}
