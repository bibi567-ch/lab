class MediaManager {
  static generateAvatar(name, color = '#3B82F6') {
    const canvas = document.createElement('canvas');
    canvas.width = 100; canvas.height = 100;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 100, 100);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 50px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name.charAt(0).toUpperCase(), 50, 50);
    return canvas.toDataURL();
  }

  static async uploadImage(file) {
    return new Promise((resolve, reject) => {
      if (!file.type.match('image.*')) {
        reject(new Error('Solo imágenes permitidas'));
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }
}

document.getElementById('imageUpload').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (file) {
    try {
      const url = await MediaManager.uploadImage(file);
      document.getElementById('profileImage').src = url;
      // En una app real, guardarías en IndexedDB o backend
      localStorage.setItem('userAvatar', url);
    } catch (err) {
      Swal.fire('Error', err.message, 'error');
    }
  }
});