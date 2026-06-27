import ExcelJS from 'exceljs';

export class ExcelGenerator {
  static async generateTestCasesExcel(filePath: string) {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Test Cases');

    // Define columns
    worksheet.columns = [
      { header: 'Test Case ID', key: 'id', width: 15 },
      { header: 'Test Scenario', key: 'scenario', width: 40 },
      { header: 'Pre-conditions', key: 'preconditions', width: 30 },
      { header: 'Test Steps', key: 'steps', width: 50 },
      { header: 'Expected Result', key: 'expectedResult', width: 40 },
      { header: 'Priority', key: 'priority', width: 15 },
      { header: 'Status', key: 'status', width: 15 }
    ];

    // Add header styling
    worksheet.getRow(1).font = { bold: true, size: 12 };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: '4472C4' }
    };
    worksheet.getRow(1).alignment = { vertical: 'middle', horizontal: 'center' };

    // Add test case data
    const testCases = [
      {
        id: 'TC001',
        scenario: 'Successful user registration and login',
        preconditions: 'User is on ParaBank homepage',
        steps: '1. Click Register link\n2. Fill registration form with valid data\n3. Submit registration\n4. Navigate to login page\n5. Enter registered credentials\n6. Submit login',
        expectedResult: 'User is registered successfully, logged in, and sees account balance on overview page',
        priority: 'High',
        status: 'Ready'
      },
      {
        id: 'TC002',
        scenario: 'Registration with missing required fields',
        preconditions: 'User is on ParaBank homepage',
        steps: '1. Click Register link\n2. Fill registration form with missing required fields\n3. Submit registration',
        expectedResult: 'Validation error message is displayed',
        priority: 'Medium',
        status: 'Ready'
      },
      {
        id: 'TC003',
        scenario: 'Registration with invalid email format',
        preconditions: 'User is on ParaBank homepage',
        steps: '1. Click Register link\n2. Fill registration form with invalid email\n3. Submit registration',
        expectedResult: 'Validation error message is displayed',
        priority: 'Medium',
        status: 'Ready'
      },
      {
        id: 'TC004',
        scenario: 'Login with valid credentials',
        preconditions: 'User is registered and on login page',
        steps: '1. Enter registered username\n2. Enter registered password\n3. Submit login',
        expectedResult: 'User is logged in successfully and redirected to overview page',
        priority: 'High',
        status: 'Ready'
      },
      {
        id: 'TC005',
        scenario: 'Login with invalid credentials',
        preconditions: 'User is on login page',
        steps: '1. Enter invalid username\n2. Enter invalid password\n3. Submit login',
        expectedResult: 'Login error message is displayed',
        priority: 'High',
        status: 'Ready'
      },
      {
        id: 'TC006',
        scenario: 'Account balance verification post-login',
        preconditions: 'User is logged into ParaBank',
        steps: '1. Navigate to accounts overview\n2. Verify account balance is displayed\n3. Log account balance to console',
        expectedResult: 'Account balance is displayed and logged to console',
        priority: 'High',
        status: 'Ready'
      },
      {
        id: 'TC007',
        scenario: 'Verify account details after login',
        preconditions: 'User is logged into ParaBank',
        steps: '1. Navigate to accounts overview\n2. Verify account number is displayed\n3. Verify account type is displayed\n4. Verify account balance is displayed',
        expectedResult: 'Account number, type, and balance are all displayed',
        priority: 'Medium',
        status: 'Ready'
      }
    ];

    testCases.forEach(testCase => {
      worksheet.addRow(testCase);
    });

    // Add border to all cells
    worksheet.eachRow((row, rowNumber) => {
      row.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' }
        };
      });
    });

    // Save the workbook
    await workbook.xlsx.writeFile(filePath);
    console.log(`Excel file generated successfully: ${filePath}`);
  }
}
