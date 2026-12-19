const test = require('node:test');
const assert = require('node:assert/strict');
const { resolveWindowBackdrop } = require('./windowBackdrop');

test('keeps Windows acrylic off until glassmorphism is enabled', () => {
    const off = resolveWindowBackdrop({
        platform: 'win32',
        glassmorphismEnabled: false
    });

    assert.equal(off.transparent, true);
    assert.equal(off.backgroundMaterial, 'none');
    assert.equal(off.backgroundColor, '#00000000');
    assert.equal(off.nudgeAcrylic, false);
});

test('turns Windows acrylic on only for glassmorphism', () => {
    const on = resolveWindowBackdrop({
        platform: 'win32',
        glassmorphismEnabled: true
    });

    assert.equal(on.transparent, true);
    assert.equal(on.backgroundMaterial, 'acrylic');
    assert.equal(on.backgroundColor, '#00000000');
    assert.equal(on.nudgeAcrylic, true);
});

test('uses vibrancy on macOS only while glassmorphism is on', () => {
    const off = resolveWindowBackdrop({
        platform: 'darwin',
        glassmorphismEnabled: false
    });
    const on = resolveWindowBackdrop({
        platform: 'darwin',
        glassmorphismEnabled: true
    });

    assert.equal(off.transparent, true);
    assert.equal(off.vibrancy, null);
    assert.equal(on.transparent, true);
    assert.equal(on.vibrancy, 'under-window');
});
