import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loginSchema, registerOrgSchema, addMemberSchema } from '../src/lib/validators.ts';

describe('SocietyVault Zod Validators', () => {
  it('validates loginSchema correctly', () => {
    assert.equal(loginSchema.safeParse({ email: 'user@example.com', password: 'secret12' }).success, true);
    assert.equal(loginSchema.safeParse({ email: 'bad-email', password: 'secret12' }).success, false);
    assert.equal(loginSchema.safeParse({ email: 'user@example.com', password: '123' }).success, false);
  });

  it('normalizes orgCode to uppercase in registerOrgSchema', () => {
    const res = registerOrgSchema.safeParse({
      orgName: 'Acme Society',
      orgCode: 'acme',
      adminName: 'Harsha',
      adminEmail: 'admin@acme.org',
      adminPassword: 'Password123',
      adminEmployeeId: 'EMP001',
    });
    assert.equal(res.success, true);
    if (res.success) {
      assert.equal(res.data.orgCode, 'ACME');
    }
  });

  it('enforces allowed roles in addMemberSchema', () => {
    const ok = addMemberSchema.safeParse({
      name: 'Member One',
      email: 'm1@acme.org',
      employeeId: 'EMP002',
      role: 'TREASURER',
      payGradeId: 'pg-1',
    });
    assert.equal(ok.success, true);

    const bad = addMemberSchema.safeParse({
      name: 'Member One',
      email: 'm1@acme.org',
      employeeId: 'EMP002',
      role: 'GUEST',
      payGradeId: 'pg-1',
    });
    assert.equal(bad.success, false);
  });
});
