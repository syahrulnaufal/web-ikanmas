<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Str; // Import Model Post
use Inertia\Inertia; // Import Str Helper untuk membuat Slug

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::latest()->with('user')->paginate(10);

        return Inertia::render('Admin/Post/Index', [
            'posts' => $posts,
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Post/Create');
    }

    public function store(Request $request)
    {
        ini_set('memory_limit', '512M');

        // 1. Validasi Input
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        // 2. Buat Slug dan User ID
        $slug = Str::slug($request->title);
        $userId = auth()->id(); // ID user yang sedang login

        // 3. Simpan Post ke Database
        Post::create([
            'user_id' => $userId,
            'title' => $validated['title'],
            'content' => $validated['content'],
            'slug' => $slug,
        ]);

        // 4. Redirect kembali ke Index (daftar post)
        return redirect()->route('admin.posts.index')->with('success', 'Postingan berhasil disimpan!');
    }

    public function destroy(Post $post)
    {
        // Cek Otorisasi (Opsional tapi Disarankan): Pastikan hanya Admin yang boleh menghapus
        if (auth()->user()->role !== 'admin') {
            abort(403);
        }

        // 1. Hapus Post dari database
        $post->delete();

        // 2. Redirect kembali ke halaman Index dengan pesan sukses
        return redirect()->route('admin.dashboard')->with('success', 'Postingan berhasil dihapus!');
    }

    public function edit(Post $post)
    {
        // Mengirim data post ke komponen Edit React
        return Inertia::render('Admin/Post/Edit', [
            'post' => [
                'id' => $post->id,
                'title' => $post->title,
                'content' => $post->content,
            ],
        ]);
    }

    public function update(Request $request, Post $post)
    {
        ini_set('memory_limit', '512M');

        // 1. Validasi Input (Sama seperti store)
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        // 2. Update data
        $post->update([
            'title' => $validated['title'],
            'content' => $validated['content'],
            'slug' => Str::slug($validated['title']), // Update slug berdasarkan judul baru
        ]);

        // 3. Redirect kembali ke Index
        return redirect()->route('admin.posts.index')->with('success', 'Postingan berhasil diperbarui!');
    }
    // ... existing update method ...

    public function importDocx(Request $request)
    {
        // Increase memory limit for this process
        ini_set('memory_limit', '512M');
        ini_set('max_execution_time', 300); // 5 minutes

        $request->validate([
            'file' => 'required|mimes:docx|max:10240', // Max 10MB
        ]);

        $file = $request->file('file');

        try {
            $phpWord = \PhpOffice\PhpWord\IOFactory::load($file->getPathname());
            $htmlWriter = \PhpOffice\PhpWord\IOFactory::createWriter($phpWord, 'HTML');

            // Simpan HTML ke temporary file atau buffer
            $tempFile = tempnam(sys_get_temp_dir(), 'docx_html');
            $htmlWriter->save($tempFile);

            $htmlContent = file_get_contents($tempFile);
            unlink($tempFile); // Hapus file temp

            // Fix Image Aspect Ratio: Force height to auto
            $htmlContent = preg_replace('/(<img[^>]+style="[^"]*)height:[^;]+;/', '$1height: auto;', $htmlContent);
            $htmlContent = preg_replace('/(<img[^>]+)height="[^"]*"/', '$1', $htmlContent); // Remove height attribute if exists

            // Bersihkan HTML jika perlu (opsional, tergantung hasil konversi)
            // $htmlContent = strip_tags($htmlContent, '<p><b><i><u><h1><h2><h3><h4><h5><h6><ul><ol><li><br><img><table><tr><td><th>');

            return response()->json([
                'content' => $htmlContent,
                'message' => 'File berhasil dikonversi!',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Gagal mengonversi file: '.$e->getMessage(),
            ], 500);
        }
    }

    // --- Public Blog Methods ---

    public function blogIndex()
    {
        $posts = Post::latest()->with('user')->paginate(9); // 9 posts per page

        return Inertia::render('Blog/Index', [
            'posts' => $posts,
        ]);
    }

    public function blogShow($slug)
    {
        $post = Post::where('slug', $slug)->with('user')->firstOrFail();

        return Inertia::render('Blog/Show', [
            'post' => $post,
        ]);
    }
}
