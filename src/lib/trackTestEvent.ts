import { supabase } from '@/integrations/supabase/client';

function visitId(): string {
  let id = sessionStorage.getItem('hdit_visit_id');
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem('hdit_visit_id', id);
  }
  return id;
}

/** Logs a test start/finish once per visit per test. Never throws. */
export async function trackTestEvent(testType: string, event: 'started' | 'completed') {
  try {
    const key = `hdit_evt_${testType}_${event}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
    const { data } = await supabase.auth.getSession();
    await supabase.from('test_events').insert({
      visit_id: visitId(),
      test_type: testType,
      event,
      user_id: data.session?.user.id ?? null,
    });
  } catch {
    /* tracking must never break the app */
  }
}
