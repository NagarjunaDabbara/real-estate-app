import { APIRequestContext } from '@playwright/test';

export class AuthAPI {
  private request: APIRequestContext;
  private readonly basePath = '/api/auth';

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // Method to register a user
  async register(userData: any) {
    return await this.request.post(`${this.basePath}/register`, {
      data: userData,
    });
  }

  // Method to login a user
  async login(credentials: any) {
    return await this.request.post(`${this.basePath}/login`, {
      data: credentials,
    });
  }
}