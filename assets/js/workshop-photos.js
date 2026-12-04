(() => {
  const workshop = document.querySelector('#aaea-workshop');
  if (!workshop) return;

  const photos = workshop.querySelectorAll('img[data-fallback-src]');
  photos.forEach(photo => {
    const loadOriginal = () => {
      photo.removeEventListener('error', loadOriginal);
      photo.src = photo.dataset.fallbackSrc;
    };

    photo.addEventListener('error', loadOriginal);
    if (photo.complete && photo.naturalWidth === 0) loadOriginal();
  });

  const loadGallery = () => {
    if (!workshop.open) return;
    workshop.querySelectorAll('.aaea-workshop-gallery img').forEach(photo => {
      photo.loading = 'eager';
    });
  };

  workshop.addEventListener('toggle', loadGallery);
  loadGallery();
})();
