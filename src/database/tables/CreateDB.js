import {openDatabase} from 'react-native-sqlite-storage';

export const db = openDatabase(
  {
    name: 'DeliverAppDB1.db',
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
  console.log('here amad');
  db.transaction(txn => {
    txn.executeSql(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='usersTable'",
      [],
      (tx, res) => {
        console.log('item:', res.rows.length);
        if (res.rows.length == 0) {
          txn.executeSql('DROP TABLE IF EXISTS usersTable', []);
          txn.executeSql(
            'CREATE TABLE IF NOT EXISTS usersTable (user_id INTEGER PRIMARY KEY AUTOINCREMENT, name VARCHAR(20), email VARCHAR(50))',
            [],
            (tx, result) => {
              console.log('Table created successfully', result);
            },
            error => {
              console.error('Error creating table:', error);
            },
          );
        }
      },
      error => {
        console.error('Error checking for table existence:', error);
      },
    );
  });
};

export default CreateDB;
