export class DataGenerator {
  static generateRandomString(length: number): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  }

  static generateRandomEmail(): string {
    const username = this.generateRandomString(8);
    const domains = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com'];
    const domain = domains[Math.floor(Math.random() * domains.length)];
    return `${username}@${domain}`;
  }

  static generateRandomPhoneNumber(): string {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
  }

  static generateRandomSSN(): string {
    return Math.floor(100000000 + Math.random() * 900000000).toString();
  }

  static generateRandomZipCode(): string {
    return Math.floor(10000 + Math.random() * 90000).toString();
  }

  static generateUserData() {
    const timestamp = Date.now();
    return {
      firstName: 'Test',
      lastName: 'User',
      address: '123 Test Street',
      city: 'Test City',
      state: 'TS',
      zip: this.generateRandomZipCode(),
      phone: this.generateRandomPhoneNumber(),
      ssn: this.generateRandomSSN(),
      username: `testuser_${timestamp}`,
      password: 'Test@12345'
    };
  }
}
