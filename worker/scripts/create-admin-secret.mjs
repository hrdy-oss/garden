import { stdin, stdout } from 'node:process'
import { pbkdf2, randomBytes } from 'node:crypto'

const derive = (password, salt, iterations) => new Promise((resolve, reject) => {
  pbkdf2(password, salt, iterations, 32, 'sha256', (error, hash) => error ? reject(error) : resolve(hash))
})

if (!stdin.isTTY || typeof stdin.setRawMode !== 'function') {
  throw new Error('Jalankan script ini langsung dari terminal interaktif.')
}

stdin.setRawMode(true)
stdin.resume()
let skipLineFeed = false
function ask(prompt, hidden = false) {
  stdout.write(prompt)
  return new Promise((resolve, reject) => {
    let value = ''
    const onData = chunk => {
      for (const byte of chunk) {
        if (skipLineFeed && byte === 10) { skipLineFeed = false; continue }
        skipLineFeed = false
        if (byte === 3) {
          stdin.off('data', onData)
          reject(new Error('Dibatalkan.'))
          return
        }
        if (byte === 13 || byte === 10) {
          if (byte === 13) skipLineFeed = true
          stdin.off('data', onData)
          stdout.write('\n')
          resolve(value)
          return
        }
        if (byte === 127 || byte === 8) {
          if (value.length) {
            value = value.slice(0, -1)
            if (!hidden) stdout.write('\b \b')
          }
        } else if (byte >= 32) {
          value += String.fromCharCode(byte)
          if (!hidden) stdout.write(String.fromCharCode(byte))
        }
      }
    }
    stdin.on('data', onData)
  })
}

try {
  const admins = []
  for (let index = 1; index <= 2; index++) {
    const email = (await ask(`Email admin ${index}: `)).trim().toLowerCase()
    const password = await ask(`Password admin ${index} (min 12 karakter, tidak ditampilkan): `, true)
    if (!email.includes('@') || password.length < 12) throw new Error('Email harus valid dan password minimal 12 karakter.')
    const salt = randomBytes(16)
    const iterations = 100000
    const hash = await derive(password, salt, iterations)
    admins.push({ email, salt: salt.toString('base64url'), hash: hash.toString('base64url'), iterations })
  }
  if (admins[0].email === admins[1].email) throw new Error('Gunakan dua alamat email yang berbeda.')
  console.log('\nSimpan output berikut ke secret ADMIN_USERS di Cloudflare (hanya berisi hash password):')
  console.log(JSON.stringify(admins))
} finally {
  stdin.setRawMode(false)
  stdin.pause()
}
