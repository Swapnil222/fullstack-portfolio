import test from 'node:test'
import assert from 'node:assert/strict'
import {
  ABOUT_DATA,
  EXPERIENCE,
  HERO_HIGHLIGHTS,
  PRINCIPLES,
  PROFILE,
  PROJECTS,
  TECH_GROUPS,
} from '../src/data/portfolioData.js'

const FORBIDDEN_PLACEHOLDERS = [
  'Name Here',
  '[Company Name]',
  '[YYYY - YYYY]',
  'your-handle',
  'hello@seniorportfolio.dev',
  'sub-200ms',
]

test('PROFILE has verified identity and valid links', () => {
  assert.equal(PROFILE.name, 'Swapnil Sahu')
  assert.ok(PROFILE.email.includes('@'))
  assert.ok(PROFILE.githubUrl.startsWith('https://github.com/'))
  assert.equal(PROFILE.linkedinUrl, '')
})

test('HERO_HIGHLIGHTS and ABOUT_DATA are well-formed', () => {
  assert.equal(HERO_HIGHLIGHTS.length, 3)
  assert.ok(ABOUT_DATA.story.length >= 2)
  assert.ok(ABOUT_DATA.pillars.length >= 3)
  assert.ok(ABOUT_DATA.coreTags.length >= 5)
})

test('TECH_GROUPS and PRINCIPLES have non-empty entries', () => {
  assert.equal(TECH_GROUPS.length, 3)
  for (const group of TECH_GROUPS) {
    assert.ok(group.id && group.title && group.items.length > 0)
  }

  assert.equal(PRINCIPLES.length, 6)
  for (const principle of PRINCIPLES) {
    assert.ok(principle.icon && principle.title && principle.description)
  }
})

test('PROJECTS have unique IDs, valid categories, and complete fields', () => {
  const ids = new Set()
  const validCategories = new Set(['Frontend', 'Full Stack'])

  for (const project of PROJECTS) {
    assert.ok(!ids.has(project.id), `Duplicate project id: ${project.id}`)
    ids.add(project.id)
    assert.ok(validCategories.has(project.category), `Invalid category: ${project.category}`)
    assert.ok(project.title && project.tagline && project.problem && project.outcome)
    assert.ok(Array.isArray(project.decisions) && project.decisions.length >= 2)
    assert.ok(Array.isArray(project.stack) && project.stack.length >= 2)
  }
})

test('EXPERIENCE has verified timeline entries', () => {
  assert.ok(EXPERIENCE.length >= 1)
  for (const item of EXPERIENCE) {
    assert.ok(item.role && item.company && item.period && item.summary)
    assert.ok(Array.isArray(item.highlights) && item.highlights.length >= 1)
  }
})

test('portfolioData contains no leftover placeholder strings', () => {
  const serialized = JSON.stringify({
    PROFILE,
    HERO_HIGHLIGHTS,
    ABOUT_DATA,
    TECH_GROUPS,
    PROJECTS,
    EXPERIENCE,
    PRINCIPLES,
  })

  for (const placeholder of FORBIDDEN_PLACEHOLDERS) {
    assert.ok(
      !serialized.includes(placeholder),
      `Unexpected placeholder found in portfolioData: ${placeholder}`
    )
  }
})
