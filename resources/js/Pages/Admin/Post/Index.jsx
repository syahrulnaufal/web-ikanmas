// resources/js/Pages/Admin/Post/Index.jsx

import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

// Component menerima props 'posts' yang dikirim dari Laravel Controller
export default function PostIndex({ auth, posts }) {
    
    // Fungsi untuk Delete Post
    const handleDelete = (id) => {
        if (confirm('Apakah Anda yakin ingin menghapus postingan ini?')) {
            // Menggunakan Inertia router.delete untuk request DELETE ke admin.posts.destroy
            router.delete(route('admin.posts.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Daftar Postingan</h2>}
        >
            <Head title="Daftar Post" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        
                        {/* Tombol Buat Baru */}
                        <div className="flex justify-end mb-4">
                            <Link 
                                href={route('admin.posts.create')} 
                                className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
                            >
                                + Post Baru
                            </Link>
                        </div>
                        
                        {/* Tabel Daftar Post */}
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Judul</th>
                                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penulis</th>
                                    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {posts.data.map((post) => (
                                    <tr key={post.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{post.title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{post.user.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <Link href={route('admin.posts.edit', post.id)} className="text-indigo-600 hover:text-indigo-900 mr-3">Edit</Link>
                                            <button onClick={() => handleDelete(post.id)} className="text-red-600 hover:text-red-900">Hapus</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        
                        {/* Pagination (Jika Anda menggunakan paginate di Controller) */}
                        {/* Anda bisa menambahkan component pagination di sini */}

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}