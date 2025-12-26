<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Post; // Import Model Post
use Illuminate\Support\Str; // Import Str Helper untuk membuat Slug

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
}
