export default () => ({
  upload: {
    config: {
      sizeLimit: 250 * 1024 * 1024,
      breakpoints: {
        xlarge: 1920,
        large: 1280,
        medium: 768,
        small: 480,
        xsmall: 64
      }
    }
  }
});