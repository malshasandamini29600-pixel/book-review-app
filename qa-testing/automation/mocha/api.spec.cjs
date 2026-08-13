const { expect } = require('chai');
const request = require('supertest');
const api = request(process.env.TEST_API_BASE_URL || 'http://127.0.0.1:3001');
const email = `qa.mocha.${Date.now()}@example.test`;
const password = 'QaPassw0rd!';
let token; let reviewId; let bookId;

describe('Leaf & Letter API critical workflow', function () {
  it('returns healthy service status', async () => { const r = await api.get('/health'); expect(r.status).to.equal(200); expect(r.body).to.deep.equal({ status: 'healthy' }); });
  it('registers and logs in an isolated user', async () => {
    let r = await api.post('/api/users/register').send({ name: 'Mocha QA', email, password }); expect(r.status).to.equal(201);
    r = await api.post('/api/users/login').send({ email, password }); expect(r.status).to.equal(200); expect(r.body).to.have.nested.property('user.id'); expect(r.body).not.to.have.nested.property('user.password'); token = r.body.token;
  });
  it('requires a bearer token to create review', async () => { const r = await api.post('/api/reviews').send({ bookId: 1, comment: 'No token', rating: 5 }); expect(r.status).to.equal(401); });
  it('creates, updates, and deletes an owned review', async () => {
    const books = await api.get('/api/books'); expect(books.status).to.equal(200); bookId = books.body[0].id;
    let r = await api.post('/api/reviews').set('Authorization', `Bearer ${token}`).send({ bookId, comment: 'Mocha QA review', rating: 5 }); expect(r.status).to.equal(201); reviewId = r.body.review.id;
    r = await api.put(`/api/reviews/${reviewId}`).set('Authorization', `Bearer ${token}`).send({ comment: 'Mocha QA edited review', rating: 4 }); expect(r.status).to.equal(200); expect(r.body.review.rating).to.equal(4);
    r = await api.delete(`/api/reviews/${reviewId}`).set('Authorization', `Bearer ${token}`); expect(r.status).to.equal(200);
  });
});
