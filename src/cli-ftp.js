#!/usr/bin/env node
/**
 * FTP CLI for macman.ae
 * Usage:
 *   node src/cli-ftp.js list [remote/path]
 *   node src/cli-ftp.js get <remote/path> [local/path]
 *   node src/cli-ftp.js put <local/path> <remote/path>
 */

const fs = require('fs');
const path = require('path');
const { listRemote, downloadRemote, uploadLocal } = require('./ftp.js');

const cmd = process.argv[2];
const arg1 = process.argv[3];
const arg2 = process.argv[4];

async function main() {
  if (cmd === 'list') {
    const items = await listRemote(arg1 || '.');
    console.log(JSON.stringify(items.map((i) => ({
      name: i.name,
      type: i.isDirectory ? 'dir' : 'file',
      size: i.size,
      modified: i.modifiedAt,
    })), null, 2));
    return;
  }

  if (cmd === 'get') {
    if (!arg1) {
      console.error('Usage: node src/cli-ftp.js get <remote/path> [local/path]');
      process.exit(1);
    }
    const local = arg2 || path.basename(arg1);
    await downloadRemote(arg1, local);
    console.log('Downloaded to', local);
    return;
  }

  if (cmd === 'put') {
    if (!arg1 || !arg2) {
      console.error('Usage: node src/cli-ftp.js put <local/path> <remote/path>');
      process.exit(1);
    }
    if (!fs.existsSync(arg1)) {
      console.error('Local file not found:', arg1);
      process.exit(1);
    }
    await uploadLocal(arg1, arg2);
    console.log('Uploaded to', arg2);
    return;
  }

  console.error('Usage: list [path] | get <remote> [local] | put <local> <remote>');
  process.exit(1);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
