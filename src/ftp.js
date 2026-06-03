/**
 * FTP client for macman.ae (Hostinger). Credentials from .env only.
 */

require('dotenv').config();
const ftp = require('basic-ftp');
const path = require('path');
const fs = require('fs');

function getFtpConfig() {
  const host = (process.env.FTP_HOST || '').replace(/^ftp:\/\//, '');
  const user = process.env.FTP_USER || '';
  const password = process.env.FTP_PASS || '';
  const port = parseInt(process.env.FTP_PORT || '21', 10);
  const root = (process.env.FTP_ROOT || 'public_html').replace(/^\/+|\/+$/g, '');

  if (!host || !user || !password) {
    throw new Error('Missing .env: set FTP_HOST, FTP_USER, FTP_PASS (and optionally FTP_PORT, FTP_ROOT)');
  }

  return { host, user, password, port, root };
}

async function withClient(fn) {
  const config = getFtpConfig();
  const client = new ftp.Client(30000);
  client.ftp.verbose = false;
  try {
    await client.access({
      host: config.host,
      user: config.user,
      password: config.password,
      port: config.port,
      secure: false,
    });
    if (config.root && config.root !== '.') {
      try {
        await client.ensureDir(config.root);
        await client.cd(config.root);
      } catch {
        // Hostinger often lands in web root already; public_html may not exist as subfolder
      }
    }
    return await fn(client, config);
  } finally {
    client.close();
  }
}

/** List files in remote path (relative to FTP_ROOT). */
async function listRemote(remotePath = '.') {
  return withClient(async (client) => {
    return client.list(remotePath);
  });
}

/** Download remote file to local path. Paths relative to FTP_ROOT unless absolute on server. */
async function downloadRemote(remotePath, localPath) {
  return withClient(async (client) => {
    const dir = path.posix.dirname(remotePath);
    const base = path.posix.basename(remotePath);
    if (dir && dir !== '.') await client.cd(dir);
    await client.downloadTo(localPath, base);
    return localPath;
  });
}

/** Upload local file to remote path (relative to FTP_ROOT). */
async function uploadLocal(localPath, remotePath) {
  return withClient(async (client) => {
    const dir = path.posix.dirname(remotePath);
    const base = path.posix.basename(remotePath);
    if (dir && dir !== '.') {
      await client.ensureDir(dir);
      await client.cd(dir);
    }
    await client.uploadFrom(localPath, base);
    return remotePath;
  });
}

/** Upload string/buffer content to remote file. */
async function uploadContent(content, remotePath) {
  const tmp = path.join(require('os').tmpdir(), `macman-ftp-${Date.now()}`);
  fs.writeFileSync(tmp, content, typeof content === 'string' ? 'utf8' : undefined);
  try {
    return await uploadLocal(tmp, remotePath);
  } finally {
    try { fs.unlinkSync(tmp); } catch (_) {}
  }
}

module.exports = {
  getFtpConfig,
  listRemote,
  downloadRemote,
  uploadLocal,
  uploadContent,
};
