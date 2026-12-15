import test from 'node:test';
import assert from 'node:assert/strict';
import { generateAtsResumePdfBytes } from './resumePdf';

test('generateAtsResumePdfBytes produces a valid PDF 1.4 binary with verified personal data', () => {
  const bytes = generateAtsResumePdfBytes();
  assert.ok(bytes instanceof Uint8Array);
  assert.ok(bytes.byteLength > 1500);

  const text = new TextDecoder().decode(bytes);
  assert.ok(text.startsWith('%PDF-1.4\n'), 'Must start with PDF 1.4 header');
  assert.ok(text.trimEnd().endsWith('%%EOF'), 'Must terminate with %%EOF');
  assert.ok(text.includes('BINGI KARTHIK'), 'Must include verified name');
  assert.ok(text.includes('MLR Institute of Technology'), 'Must include verified college');
  assert.ok(text.includes('docker-ecr'), 'Must include verified GitHub project');
  assert.ok(text.includes('jenkins-nodejs-cicd'), 'Must include verified Jenkins project');
  assert.ok(!text.includes('CERTIFICATIONS'), 'Must automatically omit empty certifications section');
});
