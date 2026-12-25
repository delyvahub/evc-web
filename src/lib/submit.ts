/** Posts a form to one of the site's API routes. Throws with a readable message on failure. */
export async function submitForm(endpoint: '/api/contact' | '/api/newsletter', data: Record<string, string>) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!response.ok || !result.ok) throw new Error(result.error || 'Something went wrong');
}
