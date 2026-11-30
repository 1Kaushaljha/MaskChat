import { describe, it, expect } from 'vitest';

// Every lazy page must at least import cleanly (catches missing imports after refactors).
const pages = ['Dashboard', 'MatchingQueue', 'GroupSessions', 'OperationsDashboard', 'Mentors', 'Sessions', 'Conversations', 'Notifications', 'AccountPage', 'Moderation', 'Forum', 'MentorApplicationPage', 'MentorReview', 'AIStudyAssistant'];
describe('page modules', () => {
  for (const name of pages) it(`${name} exports a component`, async () => { const mod = await import(`./pages/${name}.jsx`); expect(typeof mod[name]).toBe('function'); });
});
