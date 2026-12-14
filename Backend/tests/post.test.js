
const request = require('supertest');
const app = require('../src/app');

jest.mock('../src/models/post.model', () => {
    const actual = jest.requireActual('../src/models/post.model');

    return {
        ...actual,
        find: jest.fn().mockReturnValue({
            sort: jest.fn().mockReturnThis(),
            skip: jest.fn().mockReturnThis(),
            limit: jest.fn().mockResolvedValue([])
        }),
        countDocuments: jest.fn().mockResolvedValue(0),
        create: jest.fn().mockResolvedValue({})
    };
});
jest.mock('../src/services/storage.service', () => {
    return jest.fn().mockResolvedValue({
        url: 'https://example.com/test-image.png'
    });
});

describe('POST API tests', () => {
    it('should return all posts successfully', async () => {
        const response = await request(app)
            .get('/api/post/getPosts');

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('posts');
        expect(Array.isArray(response.body.posts)).toBe(true);
    });
    it('should reject an empty caption', async () => {
    const response = await request(app)
        .post('/api/post/upload')
        .field('caption', '');

    expect(response.status).toBe(400);
    expect(response.body.msg).toBe(
        'Caption must be between 1 and 100 characters'
    );
});
it('should reject a caption longer than 100 characters', async () => {
    const response = await request(app)
        .post('/api/post/upload')
        .field('caption', 'a'.repeat(101));

    expect(response.status).toBe(400);
    expect(response.body.msg).toBe(
        'Caption must be between 1 and 100 characters'
    );
});
it('should reject a missing caption', async () => {
    const response = await request(app)
        .post('/api/post/upload')
        .attach('image', './tests/cf.png');

    expect(response.status).toBe(400);
    expect(response.body.msg).toBe(
        'Caption must be between 1 and 100 characters'
    );
});
it('should reject a missing image', async () => {
    const response = await request(app)
        .post('/api/post/upload')
        .field('caption', 'A test caption');

    expect(response.status).toBe(400);
    expect(response.body.msg).toBe('Image is required');
});
it('should upload a post successfully', async () => {
    const response = await request(app)
        .post('/api/post/upload')
        .field('caption', 'My first tested post')
        .attach('image', './tests/cf.png');

    expect(response.status).toBe(201);
    expect(response.body.msg).toBe('Post is uploaded');
});
});
