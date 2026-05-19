export const dummyTickets = [
  {
    id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    customer_name: 'Sarah Mitchell',
    customer_email: 'sarah.mitchell@acmecorp.com',
    subject: 'Unable to access billing portal',
    description:
      'I have been trying to access the billing portal for the past 3 days but keep getting a 403 error. I need to update our payment method before the end of the month to avoid service interruption.',
    status: 'open',
    created_at: '2026-05-17T09:15:00Z',
    updated_at: '2026-05-17T09:15:00Z',
  },
  {
    id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
    customer_name: 'James Rodriguez',
    customer_email: 'j.rodriguez@techflow.io',
    subject: 'Feature request: Dark mode support',
    description:
      'Our team would greatly benefit from a dark mode option in the dashboard. Many of us work late hours and the bright interface causes eye strain.',
    status: 'in_progress',
    created_at: '2026-05-16T14:30:00Z',
    updated_at: '2026-05-17T11:00:00Z',
  },
  {
    id: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
    customer_name: 'Emily Chen',
    customer_email: 'emily.chen@startupxyz.com',
    subject: 'Data export taking too long',
    description:
      'When I try to export our quarterly report as CSV, the process takes over 15 minutes and sometimes times out.',
    status: 'open',
    created_at: '2026-05-15T10:45:00Z',
    updated_at: '2026-05-15T10:45:00Z',
  },
  {
    id: 'd4e5f6a7-b8c9-0123-defa-234567890123',
    customer_name: 'Michael Park',
    customer_email: 'mpark@globalind.com',
    subject: 'SSO integration not working with Okta',
    description:
      'After configuring SSO with Okta following the documentation, users are unable to log in.',
    status: 'in_progress',
    created_at: '2026-05-14T16:20:00Z',
    updated_at: '2026-05-16T09:30:00Z',
  },
  {
    id: 'e5f6a7b8-c9d0-1234-efab-345678901234',
    customer_name: 'Lisa Thompson',
    customer_email: 'lisa.t@designco.com',
    subject: 'Incorrect invoice amount for April',
    description:
      'Our April invoice shows $2,450 but our contract specifies a rate of $1,800/month.',
    status: 'closed',
    created_at: '2026-05-10T08:00:00Z',
    updated_at: '2026-05-14T15:45:00Z',
  },
];

export const dummyNotes = {
  'a1b2c3d4-e5f6-7890-abcd-ef1234567890': [
    {
      id: 'n1',
      ticket_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      content:
        'Verified the issue and escalated to the permissions team.',
      author: 'Agent',
      created_at: '2026-05-17T10:00:00Z',
    },
    {
      id: 'n2',
      ticket_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
      content:
        'Permissions team confirmed this is a known issue.',
      author: 'Agent',
      created_at: '2026-05-17T14:30:00Z',
    },
  ],

  'b2c3d4e5-f6a7-8901-bcde-f12345678901': [
    {
      id: 'n3',
      ticket_id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
      content:
        'Added to roadmap. Design team is working on mockups.',
      author: 'Agent',
      created_at: '2026-05-17T11:00:00Z',
    },
  ],

  'd4e5f6a7-b8c9-0123-defa-234567890123': [
    {
      id: 'n4',
      ticket_id: 'd4e5f6a7-b8c9-0123-defa-234567890123',
      content:
        'Requested SAML trace logs from the customer.',
      author: 'Agent',
      created_at: '2026-05-15T09:00:00Z',
    },
  ],
};