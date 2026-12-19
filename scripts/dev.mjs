import { spawn } from 'node:child_process'

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const forwardedArgs = process.argv.slice(2)
const children = [
  spawn(npm, ['run', 'start:dev', '--prefix', 'server'], { stdio: 'inherit' }),
  spawn(npm, ['run', 'dev', '--prefix', 'client', '--', ...forwardedArgs], { stdio: 'inherit' }),
]

let stopping = false

function stop() {
  if (stopping) return
  stopping = true
  for (const child of children) {
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM')
  }
}

process.on('SIGINT', stop)
process.on('SIGTERM', stop)

for (const child of children) {
  child.on('error', (error) => {
    console.error(error)
    stop()
    process.exitCode = 1
  })
  child.on('exit', (code) => {
    if (!stopping) {
      process.exitCode = code ?? 0
      stop()
    }
  })
}
