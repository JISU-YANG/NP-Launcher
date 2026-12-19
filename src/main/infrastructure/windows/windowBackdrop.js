function resolveWindowBackdrop({
    platform = process.platform
} = {}) {
    // Windows acrylic and macOS vibrancy paint the whole window rectangle.
    // They ignore CSS radius and, with a transparent window, the shaped region,
    // so the blur shows outside the rounded shell and behind the sheet edge.
    // Glass mode keeps a transparent window and a tinted shell instead.
    return {
        transparent: true,
        backgroundColor: '#00000000',
        backgroundMaterial: platform === 'win32' ? 'none' : undefined,
        vibrancy: null,
        visualEffectState: undefined,
        nudgeAcrylic: false
    };
}

module.exports = {
    resolveWindowBackdrop
};
