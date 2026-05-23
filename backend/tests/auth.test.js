import request from 'supertest';
import app from '../src/app.js';
import User from '../src/modules/users/user.model.js';

jest.mock('../src/modules/users/user.model.js');

describe('Auth Endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user successfully', async () => {
      const mockUser = {
        _id: 'userid123',
        name: 'John Doe',
        email: 'john@example.com',
        role: 'user',
        toObject: function () { return this; }
      };

      User.findOne.mockResolvedValue(null);
      User.create.mockResolvedValue(mockUser);

      const res = await request(app)
        .post('/api/auth/register')
        .send({
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toEqual(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.name).toEqual('John Doe');
      expect(res.body.data.user.email).toEqual('john@example.com');
      expect(res.body.data.token).toBeDefined();
    });

    it('should return 400 validation error if parameters are missing', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'john@example.com'
        });

      expect(res.statusCode).toEqual(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('Validation failed');
    });
  });

  describe('POST /api/auth/login', () => {
    it('should login successfully with correct credentials', async () => {
      const mockUser = {
        _id: 'userid123',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedpassword',
        role: 'user',
        comparePassword: jest.fn().mockResolvedValue(true),
        toObject: function () { return this; }
      };

      User.findOne.mockReturnValue({
        select: jest.fn().mockResolvedValue(mockUser)
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'john@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.user.email).toEqual('john@example.com');
      expect(res.body.data.token).toBeDefined();
    });

    it('should return 401 if invalid credentials', async () => {
      User.findOne.mockReturnValue({
        select: jest.fn().mockResolvedValue(null)
      });

      const res = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'wrong@example.com',
          password: 'password123'
        });

      expect(res.statusCode).toEqual(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('Invalid email or password');
    });
  });
});
