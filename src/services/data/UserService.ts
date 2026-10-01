import { MOCK_USERS } from '../../authentication/mock/mockUsers';
import { MockApiSimulator } from './MockApiSimulator';

export class UserService {
  public static async getCurrentUser() {
    // In a real app, this would get the authenticated user session from a token.
    // For now, we simulate returning the logged-in user (e.g. Org Owner or whoever is in context)
    return MockApiSimulator.delay(MOCK_USERS[0]); 
  }

  public static async getAllUsers() {
    return MockApiSimulator.delay([...MOCK_USERS]);
  }

  public static async getUserById(id: string) {
    const user = MOCK_USERS.find(u => u.id === id);
    if (!user) throw new Error(`User not found: ${id}`);
    return MockApiSimulator.delay(user);
  }

  public static async getUsersByRole(role: string) {
    return MockApiSimulator.delay(MOCK_USERS.filter(u => u.currentOrganization?.role === role));
  }
}
