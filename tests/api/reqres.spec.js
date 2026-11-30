const { test, expect } = require('@playwright/test');

// reqres.in now requires a free API key (https://reqres.in). export REQRES_API_KEY=xxxx
const KEY = process.env.REQRES_API_KEY;
test.skip(!KEY, 'Set REQRES_API_KEY (free key from reqres.in) to run API tests');
test.use({ extraHTTPHeaders: { 'x-api-key': KEY || '' } });

test.describe('GET', () => {
  test('GET /api/users?page=2 returns paginated list with correct shape', async ({ request }) => {
    const res = await request.get('/api/users?page=2');
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.page).toBe(2);
    expect(body).toEqual(expect.objectContaining({
      per_page: expect.any(Number), total: expect.any(Number), total_pages: expect.any(Number),
    }));
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
    for (const u of body.data) {
      expect(u).toEqual({
        id: expect.any(Number), email: expect.stringMatching(/^[^@\s]+@[^@\s]+$/),
        first_name: expect.any(String), last_name: expect.any(String), avatar: expect.stringMatching(/^https?:\/\//),
      });
    }
  });

  test('GET /api/users/2 returns the single user', async ({ request }) => {
    const res = await request.get('/api/users/2');
    expect(res.status()).toBe(200);
    const { data } = await res.json();
    expect(data.id).toBe(2);
    expect(data).toHaveProperty('email');
    expect(data).toHaveProperty('first_name');
  });

  test('GET /api/users/23 returns 404 with empty object body', async ({ request }) => {
    const res = await request.get('/api/users/23');
    expect(res.status()).toBe(404);
    expect(await res.json()).toEqual({});
  });

  test('GET /api/unknown/23 returns 404', async ({ request }) => {
    const res = await request.get('/api/unknown/23');
    expect(res.status()).toBe(404);
  });
});

test.describe('POST', () => {
  test('POST /api/users creates a user (201) echoing input + id + createdAt', async ({ request }) => {
    const res = await request.post('/api/users', { data: { name: 'morpheus', job: 'leader' } });
    expect(res.status()).toBe(201);
    const body = await res.json();
    expect(body.name).toBe('morpheus');
    expect(body.job).toBe('leader');
    expect(body.id).toBeDefined();
    expect(new Date(body.createdAt).toString()).not.toBe('Invalid Date');
  });

  test('POST /api/register succeeds with known user and returns id + token', async ({ request }) => {
    const res = await request.post('/api/register', { data: { email: 'eve.holt@reqres.in', password: 'pistol' } });
    expect(res.status()).toBe(200);
   expect(await res.json()).toMatchObject({ id: expect.any(Number), token: expect.any(String) });
  });
  test('POST /api/register with missing password returns 400 + error message', async ({ request }) => {
    const res = await request.post('/api/register', { data: { email: 'sydney@fife' } });
    expect(res.status()).toBe(400);
    expect(await res.json()).toEqual({ error: 'Missing password' });
  });

  test('POST /api/login with missing email returns 400 + error message', async ({ request }) => {
    const res = await request.post('/api/login', { data: { password: 'cityslicka' } });
    expect(res.status()).toBe(400);
    expect(await res.json()).toEqual({ error: 'Missing email or username' });
  });

  test('POST /api/login success returns token', async ({ request }) => {
    const res = await request.post('/api/login', { data: { email: 'eve.holt@reqres.in', password: 'cityslicka' } });
    expect(res.status()).toBe(200);
   expect(await res.json()).toMatchObject({ token: expect.any(String) });
  });
});
