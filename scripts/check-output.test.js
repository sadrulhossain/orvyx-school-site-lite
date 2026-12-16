import assert from 'node:assert/strict'
import { test } from 'node:test'
import { problemsIn } from './check-output.js'

const hosts = { own: new Set(['school.test']), linked: new Set(['video.test']) }

test('a link to a listed host passes; loading from it, forms and unknown hosts do not', () => {
  assert.deepEqual(problemsIn('a.html', '<a href="https://video.test/x">v</a><img src="https://school.test/a.webp">', hosts), [])
  assert.match(problemsIn('a.html', '<script src="https://video.test/x.js"></script>', hosts)[0], /loads from video\.test/)
  assert.match(problemsIn('a.html', '<input type="text">', hosts)[0], /<input>/)
  assert.match(problemsIn('a.js', 'fetch("https://other.test/")', hosts)[0], /unknown host other\.test/)
})
