import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/*
 * The rules for outside contributions are spread over a guide, two issue
 * forms, a pull request template, two build systems and AGENTS.md. No outside
 * contribution has arrived yet, so nothing has ever exercised them: a check
 * that never fails and a form that lost its box would both look fine. These
 * tests run the checks against made-up commits and hold the pieces to each
 * other.
 */

const root = fileURLToPath(new URL('..', import.meta.url))
const read = (path: string) => readFileSync(join(root, path), 'utf-8')
const prose = (path: string) => read(path).replace(/\s+/g, ' ')

const WORKFLOW = '.github/workflows/deploy.yml'

/** The shell script of one named step of the workflow, as the runner receives it. */
function stepScript(name: string): string {
  const lines = read(WORKFLOW).split('\n')
  const start = lines.findIndex((line) => line.trim() === `- name: ${name}`)
  if (start < 0) throw new Error(`${WORKFLOW} has no step named "${name}"`)
  const next = lines.findIndex((line, i) => i > start && /^\s*- /.test(line))
  const run = lines.findIndex((line, i) => i > start && line.trim() === 'run: |')
  if (run < 0 || (next >= 0 && run > next)) throw new Error(`the step "${name}" has no script`)
  const indent = lines[run].indexOf('run:') + 2
  const body: string[] = []
  for (const line of lines.slice(run + 1)) {
    if (line.trim() !== '' && line.search(/\S/) < indent) break
    body.push(line.slice(indent))
  }
  return body.join('\n')
}

/** The `if:` condition of one named step. */
function stepCondition(name: string): string {
  const lines = read(WORKFLOW).split('\n')
  const start = lines.findIndex((line) => line.trim() === `- name: ${name}`)
  const condition = lines.slice(start + 1, start + 3).find((line) => line.trim().startsWith('if: '))
  return condition ? condition.trim().slice(4) : ''
}

const MAINTAINER = { name: 'Maintainer', email: 'maintainer@users.noreply.github.com' }
const CONTRIBUTOR = { name: 'Sam Example', email: '1234567+sam-example@users.noreply.github.com' }
const GITHUB_WEB = { name: 'GitHub', email: 'noreply@github.com' }
const PRIVATE = { name: 'Sam Example', email: 'sam@example.com' }

type Person = { name: string; email: string }

/*
 * A scratch repository, so that the scripts meet real commits. The person's
 * own git settings are kept out of it: a signing key or a commit template
 * there would change what these commits look like.
 */
let repo = ''
let base = ''

function git(args: string[], author: Person = MAINTAINER, committer: Person = author): string {
  return execFileSync('git', args, {
    cwd: repo,
    encoding: 'utf-8',
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      ...process.env,
      GIT_CONFIG_GLOBAL: '/dev/null',
      GIT_CONFIG_NOSYSTEM: '1',
      GIT_AUTHOR_NAME: author.name,
      GIT_AUTHOR_EMAIL: author.email,
      GIT_COMMITTER_NAME: committer.name,
      GIT_COMMITTER_EMAIL: committer.email,
    },
  }).trim()
}

/** Starts a branch at the base commit, as a fork's branch starts from main. */
function branch(name: string): void {
  git(['checkout', '-q', '-b', name, base])
}

function commit(message: string, author: Person, committer: Person = author, flags: string[] = []): string {
  git(['commit', '-q', '--allow-empty', ...flags, '-m', message], author, committer)
  return git(['rev-parse', '--short', 'HEAD'])
}

/**
 * Runs a step's script over the commits between a base and HEAD, as the
 * workflow would for a pull request. GitHub gives the tip of the target branch
 * as the base, so a test that moves the target on passes its new tip.
 */
function runStep(name: string, from: string = base): { status: number | null; output: string } {
  const result = spawnSync('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', stepScript(name)], {
    cwd: repo,
    encoding: 'utf-8',
    env: {
      ...process.env,
      GIT_CONFIG_GLOBAL: '/dev/null',
      GIT_CONFIG_NOSYSTEM: '1',
      BASE_SHA: from,
      HEAD_SHA: git(['rev-parse', 'HEAD']),
    },
  })
  return { status: result.status, output: `${result.stdout}${result.stderr}` }
}

// The scripts are for the Linux machines that run the checks. A Mac runs them
// too. On Windows there may be no bash to run them with.
describe.skipIf(process.platform === 'win32')('the checks a pull request meets', () => {
  beforeAll(() => {
    repo = mkdtempSync(join(tmpdir(), 'fareleaf-contributing-'))
    git(['init', '-q', '-b', 'main'])
    base = commit('Start', MAINTAINER) && git(['rev-parse', 'HEAD'])
  })

  afterAll(() => {
    rmSync(repo, { recursive: true, force: true })
  })

  describe('commit addresses', () => {
    it('passes commits made with GitHub no-reply addresses', () => {
      branch('addresses-good')
      commit('A fix', CONTRIBUTOR)
      commit('Another fix', MAINTAINER)
      expect(runStep('Commit addresses')).toEqual({ status: 0, output: '' })
    })

    it('passes a commit made on github.com, which GitHub commits itself', () => {
      branch('addresses-web')
      commit('Edited in the browser', CONTRIBUTOR, GITHUB_WEB)
      expect(runStep('Commit addresses').status).toBe(0)
    })

    it.each([
      ['author', PRIVATE, CONTRIBUTOR],
      ['committer', CONTRIBUTOR, PRIVATE],
    ])('fails a commit whose %s address is not a no-reply one, and names it', (_, author, committer) => {
      branch(`addresses-private-${_}`)
      commit('A good commit first', CONTRIBUTOR)
      const bad = commit('A fix', author, committer)
      commit('A good commit after', CONTRIBUTOR)
      const { status, output } = runStep('Commit addresses')
      expect(status).toBe(1)
      expect(output).toContain(`::error::Commit ${bad} `)
      expect(output.match(/::error::/g)).toHaveLength(1)
    })

    // The log of a check is public, and the point of the rule is that the
    // address is not.
    it('does not print the address it objects to', () => {
      branch('addresses-quiet')
      commit('A fix', PRIVATE)
      const { output } = runStep('Commit addresses')
      expect(output).not.toContain(PRIVATE.email)
      expect(output).not.toContain('example.com')
    })

    it('is not fooled by an address that only looks like a no-reply one', () => {
      branch('addresses-lookalike')
      commit('One', { name: 'Sam', email: 'sam@users.noreply.github.com.example.com' })
      commit('Two', { name: 'Sam', email: 'sam@notusers.noreply.github.com' })
      commit('Three', { name: 'Sam', email: 'noreply@github.com.example.com' })
      const { status, output } = runStep('Commit addresses')
      expect(status).toBe(1)
      expect(output.match(/::error::/g)).toHaveLength(3)
    })

    it('runs on every pull request', () => {
      expect(stepCondition('Commit addresses')).toBe("github.event_name == 'pull_request'")
    })

    // Jenkins never builds a pull request from a fork, so the two checks meet
    // different people. They must not disagree about what an address may be.
    it('applies the same rule as the Jenkins build', () => {
      const rule = 'if ($i !~ /@users[.]noreply[.]github[.]com$/ && $i != "noreply@github.com") ok = 0'
      expect(stepScript('Commit addresses')).toContain(rule)
      expect(read('Jenkinsfile')).toContain(rule)
    })
  })

  describe('sign-off', () => {
    it('passes commits that are signed off', () => {
      branch('signoff-good')
      commit('A fix', CONTRIBUTOR, CONTRIBUTOR, ['-s'])
      commit('A fix with a longer message\n\nIt says why.', CONTRIBUTOR, CONTRIBUTOR, ['-s'])
      expect(git(['log', '-1', '--format=%B'])).toContain(`Signed-off-by: ${CONTRIBUTOR.name} <${CONTRIBUTOR.email}>`)
      expect(runStep('Sign-off')).toEqual({ status: 0, output: '' })
    })

    it('fails a commit with no sign-off, and names it', () => {
      branch('signoff-missing')
      commit('Signed', CONTRIBUTOR, CONTRIBUTOR, ['-s'])
      const bad = commit('Not signed', CONTRIBUTOR)
      commit('Signed again', CONTRIBUTOR, CONTRIBUTOR, ['-s'])
      const { status, output } = runStep('Sign-off')
      expect(status).toBe(1)
      expect(output).toContain(`::error::Commit ${bad} has no Signed-off-by line`)
      expect(output.match(/::error::/g)).toHaveLength(1)
    })

    // Git reads the line only from the last paragraph of a message, and so
    // does everything that later looks for it.
    it('does not count a line that is not at the end of the message', () => {
      branch('signoff-misplaced')
      commit(`A fix\n\nSigned-off-by: ${CONTRIBUTOR.name} <${CONTRIBUTOR.email}>\n\nMore about the fix.`, CONTRIBUTOR)
      commit('Another fix\n\nSigned-off-by:', CONTRIBUTOR)
      const { status, output } = runStep('Sign-off')
      expect(status).toBe(1)
      expect(output.match(/::error::/g)).toHaveLength(2)
    })

    it('counts a sign-off typed by hand or followed by other closing lines', () => {
      branch('signoff-by-hand')
      commit(`A fix\n\nsigned-off-by: ${CONTRIBUTOR.name} <${CONTRIBUTOR.email}>`, CONTRIBUTOR)
      commit(
        `A fix\n\nSigned-off-by: ${CONTRIBUTOR.name} <${CONTRIBUTOR.email}>\nCo-authored-by: ${MAINTAINER.name} <${MAINTAINER.email}>`,
        CONTRIBUTOR,
      )
      expect(runStep('Sign-off').status).toBe(0)
    })

    // "Update branch" on GitHub merges main into the pull request, and nobody
    // can sign that commit. What it brings in is already on main.
    it('skips the merge commit that brings a pull request up to date', () => {
      branch('signoff-moved-main')
      const moved = commit('Main moved on, unsigned as always', MAINTAINER) && git(['rev-parse', 'HEAD'])
      branch('signoff-merge')
      commit('A fix', CONTRIBUTOR, CONTRIBUTOR, ['-s'])
      git(['merge', '-q', '--no-ff', '-m', 'Merge branch main', moved], CONTRIBUTOR, GITHUB_WEB)
      expect(git(['rev-list', '--merges', '--count', `${moved}..HEAD`])).toBe('1')
      expect(runStep('Sign-off', moved)).toEqual({ status: 0, output: '' })
    })

    it('does not print the sign-off line', () => {
      branch('signoff-quiet')
      commit('Signed', CONTRIBUTOR, CONTRIBUTOR, ['-s'])
      commit('Not signed', CONTRIBUTOR)
      expect(runStep('Sign-off').output).not.toContain(CONTRIBUTOR.email)
    })

    // The maintainer's own commits and Dependabot's make no such statement,
    // so the step must stay off for pull requests from this repository.
    it('runs only on a pull request from a fork', () => {
      expect(stepCondition('Sign-off')).toBe(
        "github.event_name == 'pull_request' && github.event.pull_request.head.repo.full_name != github.repository",
      )
    })

    it('looks at the same commits as the address check', () => {
      const range = '"$BASE_SHA..$HEAD_SHA"'
      expect(stepScript('Commit addresses')).toContain(range)
      expect(stepScript('Sign-off')).toContain(range)
    })
  })
})

/** The options of a form's checkbox groups, with whether each one must be ticked. */
function checkboxes(form: string): { label: string; required: boolean }[] {
  return read(`.github/ISSUE_TEMPLATE/${form}`)
    .split(/^ {2}- type: /m)
    .filter((element) => element.startsWith('checkboxes'))
    .flatMap((element) =>
      [...element.matchAll(/^ {8}- label: (.+)\n(?: {10}required: (true|false)\n?)?/gm)].map((option) => ({
        label: option[1],
        required: option[2] === 'true',
      })),
    )
}

describe('the forms a contributor fills in', () => {
  const FORMS = ['1-bug.yml', '2-receipt.yml']

  it.each(FORMS)('%s opens with the warning that the page is public', (form) => {
    const first = read(`.github/ISSUE_TEMPLATE/${form}`).split(/^ {2}- type: /m)[1]
    expect(first).toMatch(/^markdown\n/)
    expect(first).toContain('**This page is public.')
  })

  it.each(FORMS)('%s cannot be sent without the "nothing real" box', (form) => {
    const required = checkboxes(form).filter((box) => box.required)
    expect(required.some((box) => /real receipt/.test(box.label))).toBe(true)
  })

  // AGENTS.md rule 26: a sample is used only if its sender said it may be
  // used under Apache 2.0. On the receipt form the sample is the point, so the
  // box is required. On the other form most reports send nothing to use.
  it('a receipt sample cannot be sent without the Apache 2.0 box', () => {
    expect(checkboxes('2-receipt.yml')).toContainEqual({
      label: "This sample may be used in the project's tests under the Apache License 2.0.",
      required: true,
    })
  })

  it('the bug form offers the Apache 2.0 box without requiring it', () => {
    expect(checkboxes('1-bug.yml')).toContainEqual({
      label: 'What I typed here may be used in the project under the Apache License 2.0.',
      required: false,
    })
  })

  // A blank issue has neither the warning nor the boxes.
  it('blank issues stay off', () => {
    expect(read('.github/ISSUE_TEMPLATE/config.yml')).toMatch(/^blank_issues_enabled: false$/m)
  })

  it('the pull request template has the Apache 2.0 box, not yet ticked, and links the guide', () => {
    const template = read('.github/pull_request_template.md')
    expect(template).toContain(
      '- [ ] I have the right to submit this, and I submit it under the Apache License 2.0, as [CONTRIBUTING.md](',
    )
    const link = /\]\(https:\/\/github\.com\/[^/]+\/[^/]+\/blob\/main\/([^)]+)\)/.exec(template)
    expect(link?.[1]).toBe('CONTRIBUTING.md')
  })
})

describe('the contributing guide', () => {
  const guide = prose('CONTRIBUTING.md')

  /** The anchor GitHub gives a heading. */
  const anchor = (heading: string) =>
    heading
      .toLowerCase()
      .replace(/[^\w\- ]/g, '')
      .replace(/ /g, '-')

  it('links only to files and headings that exist', () => {
    const links = [...read('CONTRIBUTING.md').matchAll(/\]\(\.\/([^)#]+)(?:#([^)]+))?\)/g)]
    expect(links.length).toBeGreaterThan(3)
    for (const [, file, heading] of links) {
      expect(existsSync(join(root, file)), file).toBe(true)
      if (!heading) continue
      const headings = [...read(file).matchAll(/^#+ (.+)$/gm)].map((match) => anchor(match[1]))
      expect(headings, `${file}#${heading}`).toContain(heading)
    }
  })

  it('says what cannot be merged, and both automatic checks back it', () => {
    expect(guide).toContain(
      "I can't merge a pull request until the Apache 2.0 box in the template is ticked and every commit is signed off.",
    )
    expect(guide).toContain('Sign off each commit with `git commit -s`.')
    expect(guide).toContain('Commit with your GitHub no-reply address.')
    expect(stepScript('Sign-off')).toContain('Signed-off-by')
    expect(stepScript('Commit addresses')).toContain('noreply')
  })

  // The guide once asked for a sign-off address that reaches the person,
  // which the address check then refused.
  it('does not ask for an address the address check refuses', () => {
    expect(guide).toContain('A name you go by and your no-reply address are enough.')
    expect(guide).not.toMatch(/address (that|which) reaches you/i)
  })

  it('names one repository in every link a contributor follows', () => {
    const files = [
      'CONTRIBUTING.md',
      'README.md',
      'SECURITY.md',
      ...readdirSync(join(root, 'translations')).map((file) => `translations/${file}`),
      '.github/pull_request_template.md',
      '.github/ISSUE_TEMPLATE/1-bug.yml',
      '.github/ISSUE_TEMPLATE/2-receipt.yml',
      '.github/ISSUE_TEMPLATE/config.yml',
    ]
    const repositories = files.flatMap((file) =>
      [...read(file).matchAll(/github\.com\/(Jwtc2000\/[\w.-]+?)(?:\.git)?(?=[/)\s"'`]|$)/gim)].map((match) => match[1]),
    )
    expect(repositories.length).toBeGreaterThan(3)
    expect([...new Set(repositories)]).toHaveLength(1)
  })
})

describe('what a session checks before copying outside work (AGENTS.md rule 25)', () => {
  const agents = read('AGENTS.md')
  const rule = agents.slice(agents.indexOf('\n25. **'), agents.indexOf('\n26. **'))
  const listed = [...rule.slice(0, rule.indexOf('**and adds no file outside')).matchAll(/`([^`]+)`/g)].map(
    (match) => match[1],
  )
  const covers = (path: string) => listed.some((entry) => (entry.endsWith('/') ? path.startsWith(entry) : path === entry))

  it('lists files and folders that exist', () => {
    expect(listed.length).toBeGreaterThan(10)
    for (const entry of listed) expect(existsSync(join(root, entry)), entry).toBe(true)
  })

  // Cloudflare builds the site from main with the deploy credentials at hand,
  // so whatever the build settings load runs there. A source file they import
  // is as sensitive as they are.
  it('covers the build settings and every local file they load', () => {
    for (const config of ['vite.config.ts', 'vite.old-address.config.ts']) {
      expect(covers(config), config).toBe(true)
      for (const [, path] of read(config).matchAll(/from '(\.\.?\/[^']+)'/g)) {
        const file = join(dirname(config), path).replace(/\\/g, '/')
        expect(covers(`${file}.ts`), `${config} loads ${file}`).toBe(true)
      }
    }
  })

  it('covers every script that npm runs', () => {
    const scripts = Object.values(JSON.parse(read('package.json')).scripts as Record<string, string>)
    const run = scripts.flatMap((script) => [...script.matchAll(/node (\S+)/g)].map((match) => match[1]))
    expect(run.length).toBeGreaterThan(0)
    for (const file of run) expect(covers(file), file).toBe(true)
    expect(covers('package.json')).toBe(true)
    expect(covers('package-lock.json')).toBe(true)
  })

  it('also stops a new file outside src/', () => {
    expect(rule.replace(/\s+/g, ' ')).toContain('**and adds no file outside `src/`**')
  })

  // The guide tells a contributor which of these not to change. It may name
  // fewer than the rule, never one the rule does not have.
  it('covers every file the guide says it will decline changes to', () => {
    const guide = prose('CONTRIBUTING.md')
    const declined = /the files that build, check and deploy the app \(([^)]+)\)/.exec(guide)
    const named = [...(declined?.[1] ?? '').matchAll(/`([^`]+)`/g)].map((match) => match[1])
    expect(named).toEqual(['.github/', 'ci/', 'scripts/', 'Jenkinsfile', 'wrangler.jsonc'])
    for (const entry of named) expect(listed, entry).toContain(entry)
  })
})
