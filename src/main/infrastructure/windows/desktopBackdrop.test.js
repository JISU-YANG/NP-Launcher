const test = require('node:test');
const assert = require('node:assert/strict');
const {
    cropRectForWindow,
    pickScreenSource,
    backdropThumbnailSize,
    fitBackdropSize,
    jpegDataUrl,
    sameBackdropBytes
} = require('./desktopBackdrop');

test('maps a window on the primary display into capture pixels', () => {
    const crop = cropRectForWindow(
        { x: 370, y: 44, width: 1182, height: 1000 },
        { x: 0, y: 0, width: 1920, height: 1200 },
        { width: 1920, height: 1200 }
    );

    assert.deepEqual(crop, { x: 370, y: 44, width: 1182, height: 1000 });
});

test('scales the crop when the capture is denser than the display bounds', () => {
    const crop = cropRectForWindow(
        { x: 100, y: 50, width: 200, height: 100 },
        { x: 0, y: 0, width: 1000, height: 500 },
        { width: 2000, height: 1000 }
    );

    assert.deepEqual(crop, { x: 200, y: 100, width: 400, height: 200 });
});

test('clamps a window that hangs off the captured display', () => {
    const crop = cropRectForWindow(
        { x: 1800, y: 1100, width: 400, height: 300 },
        { x: 0, y: 0, width: 1920, height: 1200 },
        { width: 1920, height: 1200 }
    );

    assert.equal(crop.x, 1800);
    assert.equal(crop.y, 1100);
    assert.equal(crop.x + crop.width, 1920);
    assert.equal(crop.y + crop.height, 1200);
});

test('picks the screen source that matches the display id', () => {
    const sources = [
        { id: 'screen:1', display_id: '11' },
        { id: 'screen:2', display_id: '22' }
    ];

    assert.equal(pickScreenSource(sources, 22)?.id, 'screen:2');
    assert.equal(pickScreenSource(sources, 99)?.id, 'screen:1');
    assert.equal(pickScreenSource([], 11), null);
});

test('captures the display at a blur-sized thumbnail', () => {
    assert.deepEqual(
        backdropThumbnailSize({ width: 1920, height: 1200 }),
        { width: 320, height: 200 }
    );
});

test('keeps a small crop and shrinks a crop that is still too large', () => {
    assert.deepEqual(fitBackdropSize({ width: 197, height: 167 }), { width: 197, height: 167 });
    assert.deepEqual(fitBackdropSize({ width: 1182, height: 999 }), { width: 240, height: 203 });
});

test('encodes jpeg bytes as a data url and detects an unchanged frame', () => {
    const first = Buffer.from([0xff, 0xd8, 0xff, 0xd9]);
    const second = Buffer.from(first);
    const third = Buffer.from([0xff, 0xd8, 0x00, 0xd9]);

    assert.equal(jpegDataUrl(first), 'data:image/jpeg;base64,/9j/2Q==');
    assert.equal(sameBackdropBytes(first, second), true);
    assert.equal(sameBackdropBytes(first, third), false);
    assert.equal(sameBackdropBytes(null, first), false);
});
