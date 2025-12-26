// resources/js/Pages/Admin/Post/Edit.jsx

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

// Component menerima props 'post' yang dikirim dari Laravel Controller
export default function Edit({ auth, post }) { 
    
    // Menggunakan data yang dikirim dari controller sebagai nilai awal
    const { data, setData, put, processing, errors } = useForm({
        title: post.title,
        content: post.content,
    });

    const submit = (e) => {
        e.preventDefault();
        // Menggunakan metode PUT untuk update ke route admin.posts.update
        // Kita juga perlu menyertakan ID post yang akan di-update
        put(route('admin.posts.update', post.id)); 
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Edit Post: {post.title}</h2>}
        >
            <Head title={`Edit Post ${post.id}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        
                        <form onSubmit={submit}>
                            {/* Input Title (diisi otomatis oleh post.title) */}
                            <div className="mb-4">
                                <label htmlFor="title" className="block text-sm font-medium text-gray-700">Judul</label>
                                <input
                                    id="title"
                                    type="text"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                    required
                                />
                                {errors.title && <div className="text-red-500 mt-2">{errors.title}</div>}
                            </div>

                            {/* Input Content (diisi otomatis oleh post.content) */}
                            <div className="mb-4">
                                <label htmlFor="content" className="block text-sm font-medium text-gray-700">Konten</label>
                                <textarea
                                    id="content"
                                    value={data.content}
                                    onChange={(e) => setData('content', e.target.value)}
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                                    rows="5"
                                    required
                                />
                                {errors.content && <div className="text-red-500 mt-2">{errors.content}</div>}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                            >
                                {processing ? 'Memperbarui...' : 'Simpan Perubahan'}
                            </button>
                        </form>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}