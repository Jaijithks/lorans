import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-hot-toast';
import { createGalleryItem, deleteGalleryItem, getGalleryMedia } from '../api/galleryApi';

export default function Gallery() {
  const fileInputRef = useRef(null);
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    try {
      const result = await getGalleryMedia({ page: 1, limit: 50 });
      setItems(result.items || []);
    } catch (error) {
      toast.error('Unable to load media.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!file) {
      toast.error('Please choose an image or video.');
      return;
    }

    if (!name.trim()) {
      toast.error('Please enter a name.');
      return;
    }

    setUploading(true);
    try {
      await createGalleryItem({ title: name.trim(), file });
      setName('');
      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      await loadItems();
      toast.success('Media added');
    } catch (error) {
      toast.error('Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async (item) => {
    try {
      await deleteGalleryItem(item._id);
      setItems((current) => current.filter((entry) => entry._id !== item._id));
      toast.success('Media removed');
    } catch (error) {
      toast.error('Remove failed.');
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-[30px] border border-[#E8E2D9] bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-[#1F1F1F]">Media Gallery</h1>
        <p className="mt-2 text-sm text-[#6B6B6B]">Add one image or video with a name. Your media list appears below and can be removed anytime.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1F1F1F]">Choose file</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
              className="mt-2 block w-full rounded-[16px] border border-[#E8E2D9] bg-[#FAF8F5] px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1F1F1F]">Name</label>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter name"
              className="mt-2 w-full rounded-[16px] border border-[#E8E2D9] bg-[#FAF8F5] px-4 py-3 text-sm outline-none focus:border-[#1F1F1F]"
            />
          </div>

          <button type="submit" disabled={uploading} className="rounded-[16px] bg-[#1F1F1F] px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70">
            {uploading ? 'Uploading...' : 'Add Media'}
          </button>
        </form>
      </div>

      <div className="rounded-[30px] border border-[#E8E2D9] bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#1F1F1F]">All media</h2>
          <span className="text-sm text-[#6B6B6B]">{items.length} item{items.length === 1 ? '' : 's'}</span>
        </div>

        {loading ? (
          <p className="text-sm text-[#6B6B6B]">Loading...</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-[#6B6B6B]">No media yet.</p>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item._id} className="flex flex-col gap-3 rounded-[20px] border border-[#E8E2D9] p-4 md:flex-row md:items-center md:justify-between">
                <div className="flex gap-4">
                  {item.type === 'video' ? (
                    <video src={item.url} className="h-20 w-28 rounded-[14px] object-cover" controls />
                  ) : (
                    <img src={item.url} alt={item.title} className="h-20 w-28 rounded-[14px] object-cover" />
                  )}
                  <div>
                    <h3 className="font-semibold text-[#1F1F1F]">{item.title || 'Untitled'}</h3>
                    <p className="text-sm text-[#6B6B6B]">{item.type || 'media'}</p>
                  </div>
                </div>
                <button onClick={() => handleRemove(item)} className="rounded-[14px] border border-[#E8E2D9] px-4 py-2 text-sm font-medium text-[#1F1F1F]">
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
