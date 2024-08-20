import {openDatabase} from 'react-native-sqlite-storage';

export const db = openDatabase(
  {
    name: 'DeliveryApp.db',
    location: 'default',
  },
  () => {
    console.log('Database opened successfully', db);
  },
  error => {
    console.log('Error opening database: ', error);
  },
);

const CreateDB = () => {
  console.log('Creating tables');
  db.transaction(txn => {
    txn.executeSql(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='Tables'",
      [],
      (tx, res) => {
        if (res.rows.length === 0) {
          console.log('Tables not found, creating new tables...');

          // Drop tables if they exist
          txn.executeSql(
            'DROP TABLE IF EXISTS usersTable',
            [],
            () => console.log('Dropped usersTable'),
            error => console.error('Error dropping usersTable:', error),
          );

          txn.executeSql(
            'DROP TABLE IF EXISTS stockTable',
            [],
            () => console.log('Dropped stockTable'),
            error => console.error('Error dropping stockTable:', error),
          );

          txn.executeSql(
            'DROP TABLE IF EXISTS lineItems',
            [],
            () => console.log('Dropped lineItems'),
            error => console.error('Error dropping lineItems:', error),
          );

          txn.executeSql(
            'DROP TABLE IF EXISTS shopTable',
            [],
            () => console.log('Dropped shopTable'),
            error => console.error('Error dropping shopTable:', error),
          );

          txn.executeSql(
            'DROP TABLE IF EXISTS invoiceTable',
            [],
            () => console.log('Dropped invoiceTable'),
            error => console.error('Error dropping invoiceTable:', error),
          );

          txn.executeSql(
            'DROP TABLE IF EXISTS cashListTable',
            [],
            () => console.log('Dropped cashListTable'),
            error => console.error('Error dropping cashListTable:', error),
          );

          txn.executeSql(
            'DROP TABLE IF EXISTS transactionTable',
            [],
            () => console.log('Dropped transactionTable'),
            error => console.error('Error dropping transactionTable:', error),
          );

          txn.executeSql(
            'DROP TABLE IF EXISTS cashNomaintionTable',
            [],
            () => console.log('Dropped cashNomaintionTable'),
            error =>
              console.error('Error dropping cashNomaintionTable:', error),
          );

          txn.executeSql(
            'DROP TABLE IF EXISTS logsTable',
            [],
            () => console.log('Dropped logsTable'),
            error => console.error('Error dropping logsTable:', error),
          );

          txn.executeSql(
            'DROP TABLE IF EXISTS ErrorLogs',
            [],
            () => console.log('Dropped ErrorLogs'),
            error => console.error('Error dropping ErrorLogs:', error),
          );

          // Users tables
          txn.executeSql(
            'CREATE TABLE IF NOT EXISTS usersTable (user_id INTEGER PRIMARY KEY AUTOINCREMENT, name VARCHAR(20), email VARCHAR(50))',
            [],
            (tx, result) => {
              console.log('Table usersTable created successfully', result);
            },
            error => {
              console.error('Error creating usersTable:', error);
            },
          );
          // STOCK TABLE
          txn.executeSql(
            `CREATE TABLE IF NOT EXISTS stockTable (
              stock_id INTEGER PRIMARY KEY AUTOINCREMENT,
              material_no INTEGER NOT NULL, 
              quantity REAL NOT NULL,
              status TEXT NOT NULL,
              timeStamp TEXT NOT NULL,
              stockType TEXT NOT NULL
            )`,
            [],
            (tx, result) => {
              console.log('Table stockTable created successfully', result);
            },
            error => {
              console.error('Error creating stockTable:', error);
            },
          );
          // LINE ITEMS TABLE
          txn.executeSql(
            `CREATE TABLE IF NOT EXISTS lineItems (
              items_id INTEGER PRIMARY KEY AUTOINCREMENT,
              material_no TEXT NOT NULL,
              qyt REAL NOT NULL,
              unitPrice REAL NOT NULL,
              subTotal REAL NOT NULL,
              discount REAL NOT NULL,
              total REAL NOT NULL,
              invoice_id INTEGER,
              shopUser_id INTEGER,
              FOREIGN KEY(invoice_id) REFERENCES invoiceTable(invoice_id),
              FOREIGN KEY(shopUser_id) REFERENCES shopTable(shopUser_id)
            )`,
            [],
            (tx, result) => {
              console.log('Table lineItems created successfully', result);
            },
            error => {
              console.error('Error creating lineItems:', error);
            },
          );
          // SHOP ITEMS TABLE
          txn.executeSql(
            `CREATE TABLE IF NOT EXISTS shopTable (
              shopUser_id INTEGER PRIMARY KEY AUTOINCREMENT,
              name TEXT NOT NULL,
              latitude REAL NOT NULL,
              longitude REAL NOT NULL,
              status TEXT NOT NULL,
              payStatus TEXT NOT NULL,
              timeStamp TEXT NOT NULL,
              accountReceivable REAL NOT NULL
            )`,
            [],
            (tx, result) => {
              console.log('Table shopTable created successfully', result);
            },
            error => {
              console.error('Error creating shopTable:', error);
            },
          );
          // INVOICE TABLE
          txn.executeSql(
            `CREATE TABLE IF NOT EXISTS invoiceTable (
              invoice_id INTEGER PRIMARY KEY AUTOINCREMENT,
              shopUser_id INTEGER,
              amount REAL NOT NULL,
              paidAmount REAL NOT NULL,
              status TEXT NOT NULL,
              timeStamp TEXT NOT NULL,
              payType TEXT NOT NULL,
              FOREIGN KEY(shopUser_id) REFERENCES shopTable(shopUser_id)
            )`,
            [],
            (tx, result) => {
              console.log('Table invoiceTable created successfully', result);
            },
            error => {
              console.error('Error creating invoiceTable:', error);
            },
          );
          // CASH LIST TABLE
          txn.executeSql(
            `CREATE TABLE IF NOT EXISTS cashListTable (
              cash_id INTEGER PRIMARY KEY AUTOINCREMENT,
              cashValue REAL NOT NULL,
              timestamp TEXT NOT NULL
            )`,
            [],
            (tx, result) => {
              console.log('Table cashListTable created successfully', result);
            },
            error => {
              console.error('Error creating cashListTable:', error);
            },
          );
          // TRANSACTION TABLE
          txn.executeSql(
            `CREATE TABLE IF NOT EXISTS transactionTable (
              transaction_id INTEGER PRIMARY KEY AUTOINCREMENT,
              shopUser_id INTEGER,
              invoice_id INTEGER,
              user_id INTEGER,
              status TEXT NOT NULL,
              paymentType TEXT NOT NULL,
              amount REAL NOT NULL,
              totalPaid REAL NOT NULL,
              totalDue REAL NOT NULL,
              timestamp TEXT NOT NULL,
              FOREIGN KEY(shopUser_id) REFERENCES shopTable(shopUser_id),
              FOREIGN KEY(invoice_id) REFERENCES invoiceTable(invoice_id),
              FOREIGN KEY(user_id) REFERENCES usersTable(user_id)
            )`,
            [],
            (tx, result) => {
              console.log(
                'Table transactionTable created successfully',
                result,
              );
            },
            error => {
              console.error('Error creating transactionTable:', error);
            },
          );
          // CASH NOMINATON TABLE
          txn.executeSql(
            `CREATE TABLE IF NOT EXISTS cashNomaintionTable (
              cashNomination_id INTEGER PRIMARY KEY AUTOINCREMENT,
              datetime TEXT NOT NULL,
              nominationList TEXT NOT NULL,
              totalCash REAL NOT NULL,
              totalCheque REAL NOT NULL,
              totalBankTransfer REAL NOT NULL,
              user_id INTEGER,
              FOREIGN KEY(user_id) REFERENCES usersTable(user_id)
            )`,
            [],
            (tx, result) => {
              console.log(
                'Table cashNomaintionTable created successfully',
                result,
              );
            },
            error => {
              console.error('Error creating cashNomaintionTable:', error);
            },
          );
          // LOGS TABLE
          txn.executeSql(
            `CREATE TABLE IF NOT EXISTS logsTable (
              logs_id INTEGER PRIMARY KEY AUTOINCREMENT,
              datetime TEXT NOT NULL,
              type TEXT NOT NULL,
              status TEXT NOT NULL,
              timestamp TEXT NOT NULL,
              invoice_id INTEGER,
              cashNomination_id INTEGER,
              FOREIGN KEY(invoice_id) REFERENCES invoiceTable(invoice_id),
              FOREIGN KEY(cashNomination_id) REFERENCES cashNomaintionTable(cashNomination_id)
            )`,
            [],
            (tx, result) => {
              console.log('Table logsTable created successfully', result);
            },
            error => {
              console.error('Error creating logsTable:', error);
            },
          );
          // LOGS ERROR TABLE
          txn.executeSql(
            `CREATE TABLE IF NOT EXISTS ErrorLogs (
              ErrorLogs_id INTEGER PRIMARY KEY AUTOINCREMENT,
              timestamp TEXT NOT NULL,
              error TEXT NOT NULL CHECK(LENGTH(error) <= 255)
            )`,
            [],
            (tx, result) => {
              console.log('Table ErrorLogs created successfully', result);
            },
            error => {
              console.error('Error creating ErrorLogs table:', error);
            },
          );
        } else {
          console.log('Tables already exist.');
        }
      },
      error => {
        console.error('Error checking for table existence:', error);
      },
    );
  });
};

export default CreateDB;
