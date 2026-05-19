import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export async function fetchTickets(params = {}) {
  const { data } = await API.get('/tickets', {
    params,
  });

  return data;
}

export async function fetchTicketById(id) {
  const { data } = await API.get(`/tickets/${id}`);

  return data;
}

export async function createTicket(input) {
  const { data } = await API.post(
    '/tickets',
    input
  );

  return data;
}

export async function updateTicket(
  id,
  input
) {
  const { data } = await API.put(
    `/tickets/${id}`,
    input
  );

  return data;
}

export async function fetchNotes(ticketId) {
  const { data } = await API.get(
    `/notes/${ticketId}`
  );

  return data;
}

export async function createNote(input) {
  const { data } = await API.post(
    '/notes',
    input
  );

  return data;
}

export async function updateTicketStatus(
  ticketId,
  status
) {
  const response = await fetch(
    `http://localhost:5000/api/tickets/${ticketId}/status`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status }),
    }
  );

  if (!response.ok) {
    throw new Error('Failed to update status');
  }

  return response.json();
}