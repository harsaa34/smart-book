export default function BookmarkList({ bookmarks }: any) {

  return (
    <div>

      <h2 className="text-xl font-semibold mb-3">
        Your Bookmarks
      </h2>

      {bookmarks.map((bookmark: any) => (
        <div
          key={bookmark.id}
          className="bg-white p-4 mb-2 rounded shadow flex justify-between"
        >
          <a href={bookmark.url} target="_blank">
            {bookmark.title}
          </a>

          <button className="text-red-500">
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}
