import { AutomationAction } from '../types/workflow';

// Mock automation actions available for Automated nodes
const MOCK_AUTOMATIONS: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject'],
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient'],
  },
  {
    id: 'slack_notify',
    label: 'Send Slack Notification',
    params: ['channel', 'message'],
  },
  {
    id: 'create_ticket',
    label: 'Create JIRA Ticket',
    params: ['project', 'summary', 'assignee'],
  },
  {
    id: 'update_hris',
    label: 'Update HRIS Record',
    params: ['employeeId', 'field', 'value'],
  },
];

/** GET /automations — returns available automation actions */
export async function fetchAutomations(): Promise<AutomationAction[]> {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_AUTOMATIONS;
}

/** Find a single automation by ID */
export function getAutomationById(id: string): AutomationAction | undefined {
  return MOCK_AUTOMATIONS.find((a) => a.id === id);
}
