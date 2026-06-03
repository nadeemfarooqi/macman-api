/**
 * One-off FTP smoke test: upload → verify → delete.
 * Run: node scripts/ftp-test.js
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const { uploadContent, listRemote, downloadRemote } = require('../src/ftp.js');
const ftp = require('basic-ftp');
require('dotenv').config();

const REMOTE = '.macman-ftp-test.txt';
const CONTENT = `MacMan FTP test ${new Date().toISOString()}\nSafe to delete.\n`;

async function deleteRemote(remotePath) {
  const client = new ftp.Client(30000);
  try {
    await client.access({
      host: process.env.FTP_HOST,
      user: process.env.FTP_USER,
      password: process.env.FTP_PASS,
      port: parseInt(process.env.FTP_PORT || '21', 10),
      secure: false,
    });
    await client.remove(remotePath);
  } finally {
    client.close();
  }
}

async function main() {
  console.log('1. Uploading', REMOTE, '...');
  await uploadContent(CONTENT, REMOTE);
  console.log('   OK');

  console.log('2. Listing root to confirm file exists ...');
  const items = await listRemote('.');
  const found = items.find((i) => i.name === REMOTE);
  if (!found) throw new Error('File not found after upload');
  console.log('   OK — found', REMOTE, `(${found.size} bytes)`);

  console.log('3. Downloading and checking content ...');
  const tmp = path.join(os.tmpdir(), REMOTE);
  await downloadRemote(REMOTE, tmp);
  const downloaded = fs.readFileSync(tmp, 'utf8');
  fs.unlinkSync(tmp);
  if (downloaded !== CONTENT) throw new Error('Downloaded content mismatch');
  console.log('   OK — content matches');

  console.log('4. Deleting', REMOTE, '...');
  await deleteRemote(REMOTE);
  console.log('   OK');

  console.log('5. Confirming file is gone ...');
  const after = await listRemote('.');
  if (after.some((i) => i.name === REMOTE)) throw new Error('File still present after delete');
  console.log('   OK — removed from server');

  console.log('\nFTP test passed (upload, list, download, delete).');
}

main().catch((e) => {
  console.error('\nFTP test FAILED:', e.message);
  process.exit(1);
});
