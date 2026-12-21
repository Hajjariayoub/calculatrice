const request = require('supertest');
const app = require('../index');

describe('Calculator API', () => {
  test.each([
    ['/add/2/3', 5],
    ['/subtract/5/2', 3],
    ['/multiply/4/3', 12],
    ['/divide/8/2', 4],
    ['/modulus/10/3', 1],
  ])('%s', async (url, expected) => {
    const res = await request(app).get(url);
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBe(expected);
  });

  test('divides 4 / 0', async () => {
    const res = await request(app).get('/divide/4/0');
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Division by zero');
  });

  test('rejects invalid number', async () => {
    const res = await request(app).get('/add/a/3');
    expect(res.statusCode).toBe(400);
  });
});
