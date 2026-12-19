const test = require('node:test');
const assert = require('node:assert/strict');
const { resolveWindowBackdrop } = require('./windowBackdrop');

test('keeps Windows acrylic off until glassmorphism is enabled', () => {
    const off = resolveWindowBackdrop({
        platform: 'win32',
        glassmorphismEnabled: false,
        themeMode: 'dark'
    });

    assert.equal(off.transparent, false);
    assert.equal(off.backgroundMaterial, 'none');
    assert.equal(off.backgroundColor, '#1c1c1c');
    assert.equal(off.nudgeAcrylic, false);
});

test('turns Windows acrylic on only for glassmorphism', () => {
    const on = resolveWindowBackdrop({
        platform: 'win32',
        glassmorphismEnabled: true,
        themeMode: 'light'
    });

    assert.equal(on.backgroundMaterial, 'acrylic');
    assert.equal(on.backgroundColor, '#00000000');
    assert.equal(on.nudgeAcrylic, true);
});

test('uses vibrancy on macOS only while glassmorphism is on', () => {
    assert.equal(resolveWindowBackdrop({
        platform: 'darwin',
        glassmorphismEnabled: false
    }).vibrancy, null);
    assert.equal(resolveWindowBackdrop({
        platform: 'darwin',
        glassmorphismEnabled: true
    }).vibrancy, 'under-window');
});
