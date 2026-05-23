import request from 'supertest';
import app from '../src/app.js';
import User from '../src/modules/users/user.model.js';
import { generateToken } from '../src/utils/token.util.js';

jest.mock('../src/modules/users/user.model.js');

describe('User Endpoints', () => {
  let adminToken;
  let userToken;

  beforeAll(() => {
    adminToken = generateToken({ id: 'admin123', role: 'admin' });
    userToken = generateToken({ id: 'user123', role: 'user' });
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/users', () => {
    it('should return all users if user is admin', async () => {
      const mockAdmin = { _id: 'admin123', role: 'admin', name: 'Admin User' };
      const mockUsers = [
        mockAdmin,
        { _id: 'user123', role: 'user', name: 'Regular User' }
      ];

      User.findById.mockResolvedValue(mockAdmin);
      User.find.mockResolvedValue(mockUsers);

      const res = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data).toHaveLength(2);
    });

    it('should return 403 if user is not admin', async () => {
      const mockRegularUser = { _id: 'user123', role: 'user', name: 'Regular User' };
      
      User.findById.mockResolvedValue(mockRegularUser);

      const res = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toEqual(403);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('not authorized');
    });
  });

  describe('GET /api/users/:id', () => {
    it('should return user details by id', async () => {
      const mockRegularUser = { _id: 'user123', role: 'user', name: 'Regular User', email: 'user@example.com' };

      // First call for auth protection, second for retrieval in service
      User.findById.mockResolvedValueOnce(mockRegularUser);
      User.findById.mockResolvedValueOnce(mockRegularUser);

      const res = await request(app)
        .get('/api/users/user123')
        .set('Authorization', `Bearer ${userToken}`);

      expect(res.statusCode).toEqual(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toEqual('user@example.com');
    });
  });
});
