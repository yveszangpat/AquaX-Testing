// GENERATED DRAFT from test-tasks/TT-3212-04-choosing-the-channel-to-send-login.md - #3212 §4.4 Choosing the channel to send login details
// Every test fails with NOT AUTOMATED YET until its steps are written. Then remove notAutomated() and @draft.
import { test, expect } from '../fixtures';
import { webLogin, apiLogin, api, auth, shot, saveExchange, notAutomated } from '../support/aquax';
import { account, attachment, uniqueName } from '../support/aquax';
import { ApiClient, Call, Json, anonymous, apiAs, dataOf, expectDenied, expectDeniedOrFiltered, expectNoLeak, expectOk,
  expectOwnContextOnly, expectRejected, expectValidation, idOf, items, keysMatching, mentions, message, need, needAccount,
  record, sleep, today, tokenExpiry, withToken } from '../support/api';
import { Pond, World, activeCrop, createFeeding, createSupportMember, createTicket, creatorOf, deleteIfCreated,
  deleteTicketIfCreated, feedingBody, mergeNamed, named, removeIfCreated, removeSupportMember, supportMember,
  supportMemberBody, testEmail, testPhone, ticket, ticketBody } from '../support/api-world';

const TASK = 'TT-3212-04';
void expect; void api; void auth; void saveExchange;

test('TC-3212-CHANNEL-10 [API] 1. Modify the request to send both phone and email channels as active.', { tag: ['@P0', '@writes-data', '@api'] }, async ({ request, cleanup }) => {
  // 1. Modify the request to send both phone and email channels as active.
  // Expected: Backend/client enforce a single channel; credentials are not sent to both unless the user chose so.
  // Account: O1 (OWNER)
  const o1 = await apiAs(request, 'O1');
  record(TASK, '10-channel-10-modify-the-request-to-send.json', o1);
  for (const channel of [['EMAIL', 'PHONE'], 'PHONE']) {
    const c = await o1.post('/api/users/owner/support-team', supportMemberBody({ deliveryChannel: channel }));
    removeIfCreated(o1, cleanup, c, `support member created with channel ${JSON.stringify(channel)}`);
    expectValidation(c, /deliveryChannel/, `delivery channel ${JSON.stringify(channel)}`);
  }
});
