import { useState, useEffect } from "react";

export default function Dashboard({
  creator,
  subscriberCount,
  estimatedEarnings,
}) {
  const [step, setStep] = useState(creator ? "done" : "setup");
  const [profile, setProfile] = useState({
    username: "",
    bio: "",
    monthlyPrice: 99,
  });
  const [error, setError] = useState("");

  // Upload form state
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [locked, setLocked] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [posts, setPosts] = useState([]);
  const [dragOver, setDragOver] = useState(false);

  // Fetch posts on mount if creator exists
  useEffect(() => {
    if (creator) {
      fetchPosts();
    }
  }, [creator]);

  async function fetchPosts() {
    const res = await fetch("/api/content/upload");
    const data = await res.json();
    if (res.ok) {
      setPosts(data.posts);
    }
  }

  async function handleCreateProfile(e) {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/creators", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      return;
    }

    setStep("done");
    window.location.reload();
  }

  async function handleUpload(e) {
    e.preventDefault();
    if (!file) {
      setUploadError("Please select a file");
      return;
    }

    setUploading(true);
    setUploadError("");

    try {
      // Step 1: Get pre-signed URL
      const presignRes = await fetch("/api/content/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
        }),
      });
      const presignData = await presignRes.json();

      if (!presignRes.ok) {
        setUploadError(presignData.error || "Failed to get upload URL");
        setUploading(false);
        return;
      }

      // Step 2: Upload file directly to S3
      const uploadRes = await fetch(presignData.signedUrl, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type },
      });

      if (!uploadRes.ok) {
        setUploadError("Failed to upload file to storage");
        setUploading(false);
        return;
      }

      // Step 3: Save the Content document
      const type = file.type.startsWith("video") ? "video" : "image";
      const saveRes = await fetch("/api/content/upload", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: presignData.key,
          caption,
          locked,
          type,
        }),
      });
      const saveData = await saveRes.json();

      if (!saveRes.ok) {
        setUploadError(saveData.error || "Failed to save post");
        setUploading(false);
        return;
      }

      // Reset form and refresh posts
      setFile(null);
      setCaption("");
      setLocked(true);
      document.getElementById("fileInput").value = "";
      fetchPosts();
    } catch (err) {
      setUploadError("Something went wrong. Please try again.");
    }

    setUploading(false);
  }

  // Handle drag-and-drop file selection
  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
    }
  }

  function handleDragOver(e) {
    e.preventDefault();
    setDragOver(true);
  }

  function handleDragLeave() {
    setDragOver(false);
  }

  // If not logged in or not a creator with a profile yet
  if (step === "setup") {
    return (
      <main className="min-h-screen px-4 py-12 mx-auto max-w-lg bg-[#090A0F] text-white">
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#10B981]/[0.02] blur-3xl pointer-events-none" />

        <div className="relative">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/20">
              <svg
                className="w-5 h-5 text-[#10B981]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Creator dashboard
              </h1>
              <p className="text-sm text-zinc-400">
                Set up your page so fans can find and join it
              </p>
            </div>
          </div>

          <form onSubmit={handleCreateProfile} className="mt-10 space-y-5">
            <div>
              <label className="block mb-1.5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
                Your page URL
              </label>
              <div className="flex items-center overflow-hidden rounded-xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] focus-within:border-[#10B981]/40 transition-all duration-300 ease-out">
                <span className="px-3.5 py-2.5 text-sm text-zinc-500 bg-white/[0.02] border-r border-white/[0.06]">
                  yourapp.com/
                </span>
                <input
                  type="text"
                  required
                  placeholder="username"
                  className="flex-1 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 bg-transparent outline-none"
                  value={profile.username}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      username: e.target.value.toLowerCase(),
                    })
                  }
                />
              </div>
            </div>

            <div>
              <label className="block mb-1.5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
                Bio
              </label>
              <textarea
                maxLength={280}
                className="w-full px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 rounded-xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] focus:border-[#10B981]/40 transition-all duration-300 ease-out"
                rows={3}
                placeholder="Tell your fans about your content..."
                value={profile.bio}
                onChange={(e) =>
                  setProfile({ ...profile, bio: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block mb-1.5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
                Monthly price (₹)
              </label>
              <input
                type="number"
                min={9}
                className="w-full px-3.5 py-2.5 text-sm text-white rounded-xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] focus:border-[#10B981]/40 transition-all duration-300 ease-out"
                value={profile.monthlyPrice}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    monthlyPrice: Number(e.target.value),
                  })
                }
              />
            </div>

            {error && (
              <p className="px-3 py-2 text-sm text-red-400 border rounded-lg bg-red-900/30 border-red-900/50">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 text-[15px] font-semibold text-white transition-all duration-300 ease-out rounded-xl bg-[#10B981] hover:bg-[#059669] shadow-[0_0_20px_rgba(16,185,129,0.25)]"
            >
              Create my page
            </button>
          </form>
        </div>
      </main>
    );
  }

  // Full dashboard view (creator has a profile)
  return (
    <main className="min-h-screen px-4 py-10 mx-auto max-w-full bg-[#090A0F] text-white">
      {/* Ambient glow */}
      <div className="fixed top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#8B5CF6]/[0.02] blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative flex items-center justify-between mb-10">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/20">
              <svg
                className="w-5 h-5 text-[#10B981]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                Creator dashboard
              </h1>
              <p className="text-sm text-zinc-400">@{creator.username}</p>
            </div>
          </div>
        </div>
        <a
          href={`/${creator.username}`}
          className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-all duration-300 ease-out rounded-xl text-zinc-300 border border-white/[0.06] bg-[#12131A]/70 backdrop-blur-md hover:border-white/[0.12]"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
          View page
        </a>
      </div>

      {/* ===== ANALYTICS BLOCK ===== */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        {/* Subscribers Card */}
        <div className="relative p-6 overflow-hidden rounded-2xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06]">
          <div className="absolute top-0 right-0 w-32 h-32 translate-x-8 -translate-y-8 rounded-full bg-[#8B5CF6]/[0.05]" />
          <div className="relative">
            <p className="text-xs font-bold tracking-widest uppercase text-zinc-400">
              Active subscribers
            </p>
            <p className="mt-2 text-[32px] font-bold tracking-tight text-white">
              {subscriberCount}
            </p>
            <div className="flex items-center gap-1.5 mt-3 text-xs text-zinc-500">
              <svg
                className="w-3.5 h-3.5 text-[#10B981]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              Total community size
            </div>
          </div>
        </div>

        {/* MRR Card */}
        <div className="relative p-6 overflow-hidden rounded-2xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06]">
          <div className="absolute top-0 right-0 w-32 h-32 translate-x-8 -translate-y-8 rounded-full bg-[#10B981]/[0.05]" />
          <div className="relative">
            <p className="text-xs font-bold tracking-widest uppercase text-zinc-400">
              Monthly Recurring Revenue
            </p>
            <p className="mt-2 text-[32px] font-bold tracking-tight text-[#10B981]">
              ₹{estimatedEarnings}
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              After platform fee (10%)
            </p>
          </div>
        </div>
      </div>

      {/* ===== UPLOAD INTERFACE ===== */}
      <div className="p-6 mb-8 rounded-2xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06]">
        <h2 className="mb-5 text-[15px] font-bold tracking-tight text-white">
          Upload new post
        </h2>
        <form onSubmit={handleUpload}>
          {/* Drag-and-Drop Zone */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`relative flex flex-col items-center justify-center p-10 mb-5 border-2 border-dashed rounded-xl transition-all duration-300 ease-out cursor-pointer ${
              dragOver
                ? "border-[#10B981]/40 bg-[#10B981]/[0.03]"
                : "border-white/[0.1] bg-white/[0.01] hover:bg-white/[0.03]"
            }`}
            onClick={() => document.getElementById("fileInput").click()}
          >
            {file ? (
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-[#10B981]/10 border border-[#10B981]/20">
                  <svg
                    className="w-7 h-7 text-[#10B981]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium text-zinc-200">{file.name}</p>
                <p className="text-xs text-zinc-500">
                  {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center w-14 h-14 mb-4 rounded-full border border-white/[0.08] bg-white/[0.02]">
                  <svg
                    className="w-6 h-6 text-zinc-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                    />
                  </svg>
                </div>
                <p className="text-sm text-zinc-300">
                  <span className="font-semibold text-[#10B981]">
                    Click to upload
                  </span>{" "}
                  or drag and drop
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Image or video (max 100MB)
                </p>
              </>
            )}
            <input
              id="fileInput"
              type="file"
              accept="image/*,video/*"
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden"
            />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block mb-1.5 text-xs font-bold tracking-widest text-zinc-400 uppercase">
                Caption
              </label>
              <input
                type="text"
                className="w-full px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 rounded-xl bg-[#090A0F] border border-white/[0.06] focus:border-[#10B981]/40 transition-all duration-300 ease-out"
                placeholder="What's this post about?"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>

            {/* Locked Toggle - Modern Toggle Switch */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-[#090A0F] border border-white/[0.06] transition-all duration-300 ease-out hover:border-white/[0.1]">
              <div className="flex items-center gap-3">
                <div
                  className={`flex items-center justify-center w-9 h-9 rounded-lg transition-all duration-300 ease-out ${
                    locked ? "bg-[#10B981]/10" : "bg-white/[0.03]"
                  }`}
                >
                  {locked ? (
                    <svg
                      className="w-4.5 h-4.5 text-[#10B981]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-4.5 h-4.5 text-zinc-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"
                      />
                    </svg>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-zinc-200">
                    {locked ? "Lock for Subscribers Only" : "Free for Everyone"}
                  </p>
                  <p className="text-[11px] text-zinc-500">
                    {locked
                      ? "Only subscribers can view this post"
                      : "Visible to all visitors"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLocked(!locked)}
                className={`relative w-12 h-6 rounded-full transition-all duration-300 ease-out ${
                  locked ? "bg-[#10B981]" : "bg-zinc-700"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300 ease-out ${
                    locked ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </button>
            </div>

            {uploadError && (
              <p className="px-3 py-2 text-sm text-red-400 border rounded-lg bg-red-900/30 border-red-900/50">
                {uploadError}
              </p>
            )}

            <button
              type="submit"
              disabled={uploading || !file}
              className="w-full py-3.5 text-[15px] font-semibold text-white transition-all duration-300 ease-out rounded-xl bg-[#10B981] hover:bg-[#059669] disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              {uploading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Uploading...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                    />
                  </svg>
                  Upload
                </span>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* ===== POSTS LIST ===== */}
      <h2 className="mb-4 text-xs font-bold tracking-widest uppercase text-zinc-400">
        Your posts
      </h2>
      <div className="space-y-3">
        {posts.length === 0 && (
          <div className="p-10 text-center rounded-2xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06]">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
              <svg
                className="w-5 h-5 text-zinc-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                />
              </svg>
            </div>
            <p className="text-sm text-zinc-500">
              No posts yet. Upload your first one above!
            </p>
          </div>
        )}
        {posts.map((post) => (
          <div
            key={post._id}
            className="flex items-center justify-between p-4 rounded-2xl bg-[#12131A]/70 backdrop-blur-md border border-white/[0.06] transition-all duration-300 ease-out hover:border-white/[0.1]"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5 mb-1">
                <span className="text-xs text-zinc-500">
                  {new Date(post.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <span
                  className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold tracking-wider uppercase ${
                    post.locked
                      ? "bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20"
                      : "bg-white/[0.03] text-zinc-400 border border-white/[0.06]"
                  }`}
                >
                  {post.locked ? "Locked" : "Free"}
                </span>
              </div>
              {post.caption && (
                <p className="text-sm truncate text-zinc-200">{post.caption}</p>
              )}
              <p className="mt-1 text-xs text-zinc-500">
                {post.type}
                {post.mediaUrl ? " • Uploaded" : " • No media"}
              </p>
            </div>
            <div className="flex items-center justify-center flex-shrink-0 w-10 h-10 ml-4 rounded-lg border border-white/[0.06] bg-white/[0.02]">
              {post.type === "video" ? (
                <svg
                  className="w-5 h-5 text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                  />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5 text-zinc-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export async function getServerSideProps({ req }) {
  // Imported inside getServerSideProps so Mongoose stays out of the client
  // bundle — a top-level import makes mongoose.models undefined in the browser.
  const [{ default: dbConnect }, { default: Creator }, { getUserFromRequest }] =
    await Promise.all([
      import("../lib/dbConnect"),
      import("../models/Creator"),
      import("../lib/auth"),
    ]);

  const authUser = getUserFromRequest(req);
  if (!authUser) {
    return {
      redirect: { destination: "/login", permanent: false },
    };
  }
  if (authUser.role !== "creator") {
    return {
      redirect: { destination: "/", permanent: false },
    };
  }

  await dbConnect();

  const creator = await Creator.findOne({ user: authUser.userId }).lean();

  if (!creator) {
    return {
      props: { creator: null, subscriberCount: 0, estimatedEarnings: 0 },
    };
  }

  const subscriberCount = creator.subscriberCount || 0;
  const monthlyPrice = creator.monthlyPrice || 0;
  const estimatedEarnings = Math.round(subscriberCount * monthlyPrice * 0.9);

  return {
    props: {
      creator: JSON.parse(JSON.stringify(creator)),
      subscriberCount,
      estimatedEarnings,
    },
  };
}
