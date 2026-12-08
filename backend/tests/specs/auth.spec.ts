import { test, expect } from '@playwright/test';
import { AuthAPI } from '../api/AuthAPI';
import { PropertyAPI } from '../api/PropertyAPI';

test.describe('Authentication & Security', () => {
  
  test('Should register a new user and receive a token', async ({ request }) => {
    const authAPI = new AuthAPI(request);
    
    // Generate a random email so the test can run multiple times
    const randomEmail = `testuser_${Date.now()}@example.com`;
    
    const response = await authAPI.register({
      name: 'Playwright Tester',
      email: randomEmail,
      password: 'password123',
    });

    // 1. Verify status code is 201 Created
    expect(response.status()).toBe(201);

    // 2. Parse the JSON response
    const body = await response.json();

    // 3. Verify the body has the data we expect
    expect(body.name).toBe('Playwright Tester');
    expect(body.email).toBe(randomEmail);
    expect(body.token).toBeDefined(); // The token must exist!
  });

  test('Should not register with invalid data', async ({ request }) => {
    const authAPI = new AuthAPI(request);
    
    // Generate a random email so the test can run multiple times
    const randomEmail = `testuser_${Date.now()}@example.com`;
    
    const response = await authAPI.register({
      name: 'Playwright Tester',
      password: 'password123'
    });

    // 1. Verify status code is 201 Created
    expect(response.status()).toBe(400);

  });

  test('Should not register with name and email without password', async ({ request }) => {
    const authAPI = new AuthAPI(request);
    
    // Generate a random email so the test can run multiple times
    const randomEmail = `testuser_${Date.now()}@example.com`;
    
    const response = await authAPI.register({
      name: 'Playwright Tester',
      email: randomEmail,

    });

    // 1. Verify status code is 201 Created
    expect(response.status()).toBe(400);

  });

 test.only('Should not register with password and email without name', async ({ request }) => {
    const authAPI = new AuthAPI(request);
    
    // Generate a random email so the test can run multiple times
    const randomEmail = `testuser_${Date.now()}@example.com`;
    
    const response = await authAPI.register({
      email: randomEmail,
      password:'abcdefgh'
    });

    // 1. Verify status code is 201 Created
    expect(response.status()).toBe(400);

  });




  test('Should NOT allow creating a property without a token', async ({ request }) => {
    const propertyAPI = new PropertyAPI(request);

    const response = await propertyAPI.createProperty({
      title: 'Hacker House',
      description: 'Trying to break in',
      price: 1,
      address: 'Nowhere',
    });

    // Verify status is 401 Unauthorized
    expect(response.status()).toBe(401);
    
    const body = await response.json();
    expect(body.message).toBe('Not authorized, no token');
  });

  test('Should allow creating a property WITH a valid token', async ({ request }) => {
    const authAPI = new AuthAPI(request);
    const propertyAPI = new PropertyAPI(request);

    // 1. First, login to get a token
    // (Using the john@example.com user we created earlier via REST Client)
    const loginResponse = await authAPI.login({
      email: 'john@example.com',
      password: 'secret123',
    });
    
    const loginBody = await loginResponse.json();
    const token = loginBody.token;

    // 2. Now, create a property using that token
    const propertyResponse = await propertyAPI.createProperty({
      title: 'Playwright Villa',
      description: 'A house created by a robot',
      price: 999000,
      address: '123 Automation Ave',
      propertyType: 'House'
    }, token);

    // 3. Verify success
    expect(propertyResponse.status()).toBe(201);
    
    const propertyBody = await propertyResponse.json();
    expect(propertyBody.title).toBe('Playwright Villa');
  });

});