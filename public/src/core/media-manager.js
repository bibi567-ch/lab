export const MediaManager = {
  async upload(file, ownerId=null) {
    try {
      const fd = new FormData();
      fd.append('file', file);
      if (ownerId) fd.append('owner_id', ownerId);
      const res = await fetch('/api/media/upload', { method: 'POST', body: fd });
      if (!res.ok) throw new Error('upload failed');
      const data = await res.json();
      return data;
    } catch (err) {
      const db = window.ccdb;
      const obj = { owner_id: ownerId, type: file.type, blob: await file.arrayBuffer(), filename: file.name, uploaded_at: new Date().toISOString() };
      const id = await db.add('media', obj);
      return { id, url: null, offline: true };
    }
  }
};