import { APIRequestContext } from '@playwright/test';

export class PropertyAPI {
  private request: APIRequestContext;
  private readonly basePath = '/api/properties';

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  async createProperty(propertyData: any, token?: string) {
    // Create an empty object explicitly typed as string-to-string map
    const headers: Record<string, string> = {};
    
    // Only add the Authorization header if a token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    return await this.request.post(this.basePath, {
      data: propertyData,
      headers: headers,
    });
  }

  async getAllProperties() {
    return await this.request.get(this.basePath);
  }
}