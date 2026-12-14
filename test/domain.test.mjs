import assert from 'node:assert/strict';
import test from 'node:test';
import {
  assignDuplicateMarkers,
  canonicalPayloadHash,
  classifyAttendanceAt,
  normalizeStudentName,
} from '../dist/server/attendance/domain.js';

test('17:45:00 stays on time and later arrivals are late', () => {
  const session = {
    opensAt: '2026-12-12T17:00:00+07:00',
    lateAt: '2026-12-12T17:45:00+07:00',
    closesAt: '2026-12-12T18:45:00+07:00',
  };

  for(const [time,value] of [['17:00:00','present'],['17:00:01','present'],['17:45:00.001','late'],['18:44:59','late'],['18:45:01','closed']]) {
    assert.equal(classifyAttendanceAt('2026-12-12T'+time+'+07:00',session),value);
  }
  assert.equal(classifyAttendanceAt('2026-12-12T17:44:59+07:00', session), 'present');
  assert.equal(classifyAttendanceAt('2026-12-12T17:45:00+07:00', session), 'present');
  assert.equal(classifyAttendanceAt('2026-12-12T17:45:01+07:00', session), 'late');
  assert.equal(classifyAttendanceAt('2026-12-12T18:45:00+07:00', session), 'closed');
  assert.equal(classifyAttendanceAt('2026-12-12T16:59:59+07:00', session), 'not-open');
});

test('same-name groups receive only the approved markers', () => {
  assert.deepEqual(assignDuplicateMarkers(['student-b']), [null]);
  assert.deepEqual(assignDuplicateMarkers(['student-b', 'student-a']), [
    { kind: 'badge', label: '02', shape: 'square', color: '#7825B5' },
    { kind: 'badge', label: '01', shape: 'circle', color: '#0055C7' },
  ]);
  assert.deepEqual(assignDuplicateMarkers(['a','b','c'])[2],{kind:'badge',label:'03',shape:'hexagon',color:'#665019'});
  assert.deepEqual(assignDuplicateMarkers(['a', 'b', 'c']).map((item) => item.label), ['01', '02', '03']);
  assert.deepEqual(assignDuplicateMarkers(['a', 'b', 'c', 'd']), [
    { kind: 'id', label: 'a' }, { kind: 'id', label: 'b' },
    { kind: 'id', label: 'c' }, { kind: 'id', label: 'd' },
  ]);
});

test('student name comparison folds spaces and case without merging Vietnamese accents', () => {
  assert.equal(normalizeStudentName('  Nguyễn   Văn An '), normalizeStudentName('nguyễn văn an'));
  assert.notEqual(normalizeStudentName('Nguyen Van An'), normalizeStudentName('Nguyễn Văn An'));
});

test('operation payload hash ignores object key order but detects changed payload', () => {
  assert.equal(
    canonicalPayloadHash({ studentId: 's1', sessionId: '9a', status: 'present' }),
    canonicalPayloadHash({ status: 'present', sessionId: '9a', studentId: 's1' }),
  );
  assert.notEqual(
    canonicalPayloadHash({ studentId: 's1', sessionId: '9a', status: 'present' }),
    canonicalPayloadHash({ studentId: 's1', sessionId: '9a', status: 'late' }),
  );
});
