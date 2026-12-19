const ACRYLIC_CAPTURE_DIVISOR = 6;
const ACRYLIC_MAX_EDGE = 240;
const ACRYLIC_JPEG_QUALITY = 68;

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

function cropRectForWindow(windowBounds, displayBounds, imageSize) {
    const displayWidth = Math.max(1, Number(displayBounds?.width) || 1);
    const displayHeight = Math.max(1, Number(displayBounds?.height) || 1);
    const imageWidth = Math.max(1, Math.round(Number(imageSize?.width) || 1));
    const imageHeight = Math.max(1, Math.round(Number(imageSize?.height) || 1));
    const scaleX = imageWidth / displayWidth;
    const scaleY = imageHeight / displayHeight;

    let x = Math.round(((Number(windowBounds?.x) || 0) - (Number(displayBounds?.x) || 0)) * scaleX);
    let y = Math.round(((Number(windowBounds?.y) || 0) - (Number(displayBounds?.y) || 0)) * scaleY);
    let width = Math.round((Number(windowBounds?.width) || 0) * scaleX);
    let height = Math.round((Number(windowBounds?.height) || 0) * scaleY);

    x = clamp(x, 0, imageWidth - 1);
    y = clamp(y, 0, imageHeight - 1);
    width = clamp(width, 1, imageWidth - x);
    height = clamp(height, 1, imageHeight - y);

    return { x, y, width, height };
}

function pickScreenSource(sources, displayId) {
    if (!Array.isArray(sources) || sources.length === 0) {
        return null;
    }

    const matched = sources.find((source) => String(source?.display_id) === String(displayId));
    return matched || sources[0];
}

function backdropThumbnailSize(displayBounds, divisor = ACRYLIC_CAPTURE_DIVISOR) {
    const scale = Math.max(1, Number(divisor) || ACRYLIC_CAPTURE_DIVISOR);
    return {
        width: Math.max(1, Math.round((Number(displayBounds?.width) || 1) / scale)),
        height: Math.max(1, Math.round((Number(displayBounds?.height) || 1) / scale))
    };
}

function fitBackdropSize(size, maxEdge = ACRYLIC_MAX_EDGE) {
    const width = Math.max(1, Math.round(Number(size?.width) || 1));
    const height = Math.max(1, Math.round(Number(size?.height) || 1));
    const edge = Math.max(width, height);
    const limit = Math.max(1, Math.round(Number(maxEdge) || ACRYLIC_MAX_EDGE));
    if (edge <= limit) {
        return { width, height };
    }

    const scale = limit / edge;
    return {
        width: Math.max(1, Math.round(width * scale)),
        height: Math.max(1, Math.round(height * scale))
    };
}

function jpegDataUrl(buffer) {
    return `data:image/jpeg;base64,${Buffer.from(buffer).toString('base64')}`;
}

function sameBackdropBytes(previous, next) {
    return Buffer.isBuffer(previous) && Buffer.isBuffer(next) && previous.equals(next);
}

module.exports = {
    ACRYLIC_CAPTURE_DIVISOR,
    ACRYLIC_JPEG_QUALITY,
    ACRYLIC_MAX_EDGE,
    cropRectForWindow,
    pickScreenSource,
    backdropThumbnailSize,
    fitBackdropSize,
    jpegDataUrl,
    sameBackdropBytes
};
