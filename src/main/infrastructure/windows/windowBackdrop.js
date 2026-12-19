function resolveWindowBackdrop({
    platform = process.platform,
    glassmorphismEnabled = false,
    themeMode = 'dark'
} = {}) {
    const glass = glassmorphismEnabled === true;
    const light = themeMode === 'light';
    const solidColor = light ? '#e7ebf0' : '#1c1c1c';
    const usesOsMaterial = glass && (platform === 'win32' || platform === 'darwin');

    return {
        transparent: platform !== 'win32' && platform !== 'darwin',
        backgroundColor: usesOsMaterial ? '#00000000' : solidColor,
        backgroundMaterial: platform === 'win32' ? (glass ? 'acrylic' : 'none') : undefined,
        vibrancy: platform === 'darwin' && glass ? 'under-window' : null,
        visualEffectState: platform === 'darwin' && glass ? 'active' : undefined,
        nudgeAcrylic: glass && platform === 'win32'
    };
}

module.exports = {
    resolveWindowBackdrop
};
