import test from 'node:test'
import assert from 'node:assert/strict'
import {
  ABOUT_DATA,
  ENTERPRISE_CASE_STUDIES,
  EXPERIENCE,
  HERO_HIGHLIGHTS,
  PRINCIPLES,
  PROFILE,
  PROJECTS,
  TECH_GROUPS,
} from '../src/data/portfolioData.js'

const FORBIDDEN_STRINGS = [
  'Name Here',
  '[Company Name]',
  '[YYYY - YYYY]',
  'your-handle',
  'hello@seniorportfolio.dev',
  'sub-200ms',
  'video networking',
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

test('ENTERPRISE_CASE_STUDIES includes RTMS and CES with all 6 required sections', () => {
  assert.equal(ENTERPRISE_CASE_STUDIES.length, 2)
  const ids = new Set()

  for (const study of ENTERPRISE_CASE_STUDIES) {
    assert.ok(!ids.has(study.id), `Duplicate study id: ${study.id}`)
    ids.add(study.id)
    assert.equal(study.company, 'Unicode Systems')
    assert.equal(study.role, 'Software Developer')
    assert.ok(study.title && study.domain)
    assert.ok(study.businessOverview)
    assert.ok(Array.isArray(study.businessObjectives) && study.businessObjectives.length >= 3)
    assert.ok(Array.isArray(study.functionalAreas) && study.functionalAreas.length >= 5)
    assert.ok(Array.isArray(study.contributions) && study.contributions.length >= 3)
    assert.ok(Array.isArray(study.stack) && study.stack.length >= 5)
    assert.ok(study.verificationNote)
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

test('portfolioData contains no forbidden placeholders or unverified claims', () => {
  const serialized = JSON.stringify({
    PROFILE,
    HERO_HIGHLIGHTS,
    ABOUT_DATA,
    TECH_GROUPS,
    ENTERPRISE_CASE_STUDIES,
    PROJECTS,
    EXPERIENCE,
    PRINCIPLES,
  }).toLowerCase()

  for (const forbidden of FORBIDDEN_STRINGS) {
    assert.ok(
      !serialized.includes(forbidden.toLowerCase()),
      `Unexpected string found in portfolioData: ${forbidden}`
    )
  }
})
