import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        content: '',
    });

    const submit = (e) => {
        e.preventDefault();
        // Post request akan dikirim ke route 'admin.posts.store'
        post(route('admin.posts.store'));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Buat Post Baru</h2>}
        >
            <Head title="Buat Post" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        
                        <form onSubmit={submit}>
                            {/* Input Title */}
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

                            {/* Import Word */}
                            <div className="mb-4 p-4 border border-dashed border-gray-300 rounded-lg bg-gray-50">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Import dari Word (.docx)</label>
                                <input
                                    type="file"
                                    accept=".docx"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (!file) return;

                                        const formData = new FormData();
                                        formData.append('file', file);

                                        axios.post(route('admin.posts.import-docx'), formData, {
                                            headers: { 'Content-Type': 'multipart/form-data' }
                                        })
                                        .then(response => {
                                            setData('content', response.data.content);
                                            alert('Konten berhasil diimport!');
                                        })
                                        .catch(error => {
                                            console.error(error);
                                            alert('Gagal mengimport file: ' + (error.response?.data?.message || error.message));
                                        });
                                    }}
                                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                                <p className="text-xs text-gray-500 mt-1">Upload file .docx untuk mengisi konten otomatis.</p>
                            </div>

                            {/* Input Content */}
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
                                {processing ? 'Menyimpan...' : 'Simpan Post'}
                            </button>
                        </form>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}