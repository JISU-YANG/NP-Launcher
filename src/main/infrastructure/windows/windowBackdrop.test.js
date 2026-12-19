const test = require('node:test');
const assert = require('node:assert/strict');
const { resolveWindowBackdrop } = require('./windowBackdrop');

test('keeps Windows acrylic off for the transparent launcher window', () => {
    const off = resolveWindowBackdrop({
        platform: 'win32',
        glassmorphismEnabled: false
    });
    const on = resolveWindowBackdrop({
        platform: 'win32',
        glassmorphismEnabled: true
    });

    assert.equal(off.transparent, true);
    assert.equal(off.backgroundMaterial, 'none');
    assert.equal(off.backgroundColor, '#00000000');
    assert.equal(off.nudgeAcrylic, false);
    assert.equal(on.transparent, true);
    assert.equal(on.backgroundMaterial, 'none');
    assert.equal(on.backgroundColor, '#00000000');
    assert.equal(on.nudgeAcrylic, false);
});

test('keeps macOS vibrancy off so the rounded shell stays clipped', () => {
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
    assert.equal(on.vibrancy, null);
});
